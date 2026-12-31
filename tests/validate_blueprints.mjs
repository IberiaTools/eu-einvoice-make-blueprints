import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const EXPECTED_BLUEPRINTS = [
  {
    file: 'blueprints/fr-facturx-pdf-xml-router.json',
    instant: false,
    requiredTerms: ['Factur-X', 'EN 16931', 'SIREN', 'TVA']
  },
  {
    file: 'blueprints/pl-ksef-woocommerce-fakturownia-upo.json',
    instant: true,
    requiredTerms: ['KSeF', 'FA(3)', 'UPO', 'NIP', 'WooCommerce']
  },
  {
    file: 'blueprints/ro-efactura-5day-spv-monitor.json',
    instant: false,
    requiredTerms: ['RO e-Factura', 'ANAF', 'SPV', 'RO_CIUS', 'UBL 2.1', 'zile lucrătoare']
  }
];

const EXPECTED_SCRIPTS = [
  {
    file: 'scripts/fr-facturx-yt.md',
    disclosure: '#Publicité',
    nativeMarkers: ['Factur-X', 'SIREN', 'TVA', 'Short', 'Tutoriel']
  },
  {
    file: 'scripts/pl-ksef-yt.md',
    disclosure: '#Reklama',
    nativeMarkers: ['KSeF', 'FA(3)', 'UPO', 'NIP', 'Shorts', 'Poradnika']
  },
  {
    file: 'scripts/ro-efactura-yt.md',
    disclosure: '#Publicitate',
    nativeMarkers: ['RO e-Factura', 'ANAF SPV', 'RO_CIUS', 'zile lucrătoare', 'Shorts', 'Tutorial']
  }
];

/**
 * Recursively extract Make {{...}} expressions from any JSON value.
 * @param {unknown} value
 * @returns {string[]}
 */
function extractMustacheExpressions(value) {
  const results = [];
  if (typeof value === 'string') {
    const matches = value.match(/\{\{[\s\S]*?\}\}/g);
    if (matches) results.push(...matches);
  } else if (Array.isArray(value)) {
    for (const item of value) results.push(...extractMustacheExpressions(item));
  } else if (value && typeof value === 'object') {
    for (const v of Object.values(value)) results.push(...extractMustacheExpressions(v));
  }
  return results;
}

/**
 * Extract numeric upstream module IDs referenced inside {{ ... }} expressions.
 * Matches patterns like `1.attachments`, `2.data`, `4.header`, `1.__ROW_NUMBER__`.
 * @param {unknown} value
 * @returns {number[]}
 */
function extractReferencedModuleIds(value) {
  const ids = new Set();
  for (const expr of extractMustacheExpressions(value)) {
    const inner = expr.slice(2, -2);
    const refMatches = inner.matchAll(/\b(\d+)\.[A-Za-z_][A-Za-z0-9_]*/g);
    for (const m of refMatches) {
      ids.add(Number(m[1]));
    }
  }
  return [...ids];
}

/**
 * Validate a sequence of Make modules while tracking unique IDs and upstream visibility.
 * @param {Array<Record<string, any>>} modules
 * @param {Set<number>} allIds
 * @param {Set<number>} upstreamIds
 * @param {string} contextPath
 */
function validateFlowSequence(modules, allIds, upstreamIds, contextPath) {
  assert.ok(Array.isArray(modules) && modules.length > 0, `${contextPath}: flow must be a non-empty array`);

  const localUpstream = new Set(upstreamIds);

  for (let i = 0; i < modules.length; i++) {
    const mod = modules[i];
    const modCtx = `${contextPath}[${i}]`;

    assert.ok(mod && typeof mod === 'object', `${modCtx}: module must be an object`);
    assert.ok(Number.isInteger(mod.id) && mod.id > 0, `${modCtx}: module.id must be a positive integer`);
    assert.ok(!allIds.has(mod.id), `${modCtx}: duplicate module.id ${mod.id}`);
    allIds.add(mod.id);

    assert.ok(typeof mod.module === 'string' && mod.module.includes(':'), `${modCtx}: invalid Make module identifier '${mod.module}'`);
    assert.ok(Number.isInteger(mod.version) && mod.version >= 1, `${modCtx}: module.version must be >= 1`);
    assert.ok(mod.metadata?.designer && typeof mod.metadata.designer.x === 'number' && typeof mod.metadata.designer.y === 'number',
      `${modCtx}: metadata.designer x/y coordinates required`);

    // Check filter and mapper references only target upstream module IDs
    const refs = [
      ...extractReferencedModuleIds(mod.filter),
      ...extractReferencedModuleIds(mod.mapper),
      ...extractReferencedModuleIds(mod.parameters)
    ];
    for (const refId of refs) {
      assert.ok(
        localUpstream.has(refId),
        `${modCtx} (id=${mod.id}): broken or out-of-order module reference {{${refId}.*}}; upstream IDs = [${[...localUpstream].join(', ')}]`
      );
    }

    localUpstream.add(mod.id);

    if (mod.module === 'builtin:BasicRouter') {
      assert.ok(Array.isArray(mod.routes) && mod.routes.length >= 2, `${modCtx}: BasicRouter must define at least 2 routes`);
      mod.routes.forEach((route, rIdx) => {
        assert.ok(route && typeof route === 'object', `${modCtx}.routes[${rIdx}]: route must be an object`);
        validateFlowSequence(route.flow, allIds, localUpstream, `${modCtx}.routes[${rIdx}].flow`);
      });
    }
  }
}

/**
 * Recursively list project files excluding .git and node_modules.
 * @param {string} dir
 * @returns {string[]}
 */
function listProjectFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...listProjectFiles(full));
    } else {
      out.push(full);
    }
  }
  return out;
}

test('Make.com Blueprints: valid JSON, Blueprint v1 schema, unique IDs, zero broken references, localized copy', () => {
  for (const spec of EXPECTED_BLUEPRINTS) {
    const absPath = path.join(ROOT, spec.file);
    assert.ok(fs.existsSync(absPath), `Missing blueprint file: ${spec.file}`);

    const raw = fs.readFileSync(absPath, 'utf8');
    const bp = JSON.parse(raw);

    assert.ok(typeof bp.name === 'string' && bp.name.trim().length > 10, `${spec.file}: missing scenario name`);
    assert.ok(Array.isArray(bp.flow) && bp.flow.length >= 3, `${spec.file}: flow must have >= 3 top-level modules`);

    assert.ok(bp.metadata && typeof bp.metadata === 'object', `${spec.file}: missing metadata`);
    assert.equal(bp.metadata.instant, spec.instant, `${spec.file}: metadata.instant mismatch`);
    assert.equal(bp.metadata.version, 1, `${spec.file}: metadata.version must be 1`);
    assert.ok(
      typeof bp.metadata.scenario?.roundtrips === 'number' && bp.metadata.scenario.roundtrips >= 1,
      `${spec.file}: metadata.scenario.roundtrips must be >= 1`
    );
    assert.ok(
      typeof bp.metadata.scenario?.maxErrors === 'number' && bp.metadata.scenario.maxErrors >= 1,
      `${spec.file}: metadata.scenario.maxErrors must be >= 1`
    );
    assert.ok(Array.isArray(bp.metadata.designer?.orphans), `${spec.file}: metadata.designer.orphans must be an array`);

    const allIds = new Set();
    validateFlowSequence(bp.flow, allIds, new Set(), `${spec.file}:flow`);
    assert.ok(allIds.size >= 8, `${spec.file}: expected >= 8 total modules including router branches, got ${allIds.size}`);

    for (const term of spec.requiredTerms) {
      assert.ok(raw.includes(term), `${spec.file}: missing localized compliance term '${term}'`);
    }
  }
});

const MAKE_AFFILIATE_URL = 'https://www.make.com/en/register?pc=iberiatools';

test('README and FR/PL/RO YouTube Script Packs: required sections, live Make.com affiliate link, native disclosures', () => {
  const readmePath = path.join(ROOT, 'README.md');
  assert.ok(fs.existsSync(readmePath), 'Missing README.md');
  const readme = fs.readFileSync(readmePath, 'utf8');

  assert.ok(readme.includes('LIVE — MAKE.COM AFFILIATE WIRED'), 'README.md missing live affiliate status marker');
  assert.ok(!readme.includes('STAGED — PENDING MAKE.COM AFFILIATE LINK'), 'README.md still has stale staged status marker');
  assert.ok(readme.includes(MAKE_AFFILIATE_URL), 'README.md missing verified Make.com affiliate URL');
  assert.ok(!readme.includes('{{MAKE_AFFILIATE_URL}}'), 'README.md still contains {{MAKE_AFFILIATE_URL}} placeholder');
  assert.ok(!readme.includes('{{TALLY_AFFILIATE_URL}}'), 'README.md still contains raw {{TALLY_AFFILIATE_URL}} placeholder');

  for (const bp of EXPECTED_BLUEPRINTS) {
    assert.ok(readme.includes(bp.file), `README.md missing reference to ${bp.file}`);
  }

  for (const s of EXPECTED_SCRIPTS) {
    const absPath = path.join(ROOT, s.file);
    assert.ok(fs.existsSync(absPath), `Missing script pack: ${s.file}`);
    const content = fs.readFileSync(absPath, 'utf8');

    assert.ok(content.includes(s.disclosure), `${s.file}: missing mandatory disclosure ${s.disclosure}`);
    assert.ok(content.includes(MAKE_AFFILIATE_URL), `${s.file}: missing verified Make.com affiliate URL`);
    assert.ok(!content.includes('{{MAKE_AFFILIATE_URL}}'), `${s.file}: still contains {{MAKE_AFFILIATE_URL}}`);
    assert.ok(!content.includes('{{TALLY_AFFILIATE_URL}}'), `${s.file}: still contains raw {{TALLY_AFFILIATE_URL}}`);
    assert.ok(/00:00/.test(content), `${s.file}: missing chapter timestamps`);

    for (const marker of s.nativeMarkers) {
      assert.ok(content.includes(marker), `${s.file}: missing localized marker '${marker}'`);
    }
  }
});

test('OPSEC & Secrets Hygiene: zero hardcoded secrets, real emails, personal names, local paths, or fake affiliate links', () => {
  const forbiddenPatterns = [
    { label: 'Windows C: Users path', regex: /C:[\\/]Users[\\/]/i },
    { label: 'Personal Gmail address', regex: /[a-z0-9._%+-]+@gmail\.com/i },
    { label: 'Personal/legacy handle', regex: new RegExp(['p', 'a', 'u', 'l', 'o'].join(''), 'i') },
    { label: 'GitHub PAT token', regex: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
    { label: 'Stripe live/test key', regex: /\b[sp]k_(live|test)_[A-Za-z0-9]{16,}\b/ },
    { label: 'Slack bot token', regex: /\bxox[baprs]-[0-9A-Za-z-]{10,}\b/ },
    { label: 'Google API key', regex: /\bAIza[0-9A-Za-z_-]{20,}\b/ },
    { label: 'Unauthorized Make affiliate URL', regex: /make\.com\/[a-z]{2}\/register\?pc=(?!iberiatools\b)/i },
    { label: 'Stale MAKE_AFFILIATE_URL placeholder', regex: /\{\{MAKE_AFFILIATE_URL\}\}/ },
    { label: 'Fake Tally affiliate URL', regex: /tally\.so\/\?(ref|via)=/i }
  ];

  const files = listProjectFiles(ROOT);
  const hits = [];

  for (const file of files) {
    const rel = path.relative(ROOT, file).replace(/\\/g, '/');
    if (rel.startsWith('tests/')) continue;
    const content = fs.readFileSync(file, 'utf8');
    for (const rule of forbiddenPatterns) {
      if (rule.regex.test(content)) {
        hits.push(`${rel}: matched ${rule.label}`);
      }
    }
  }

  console.log(`OPSEC_HITS=${hits.length}`);
  assert.equal(hits.length, 0, `OPSEC violations detected:\n${hits.join('\n')}`);
});
