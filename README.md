# EU E-Invoicing Make.com Blueprints (`Factur-X` · `KSeF FA(3)` · `RO e-Factura`)

> **STATUS: `LIVE — MAKE.COM AFFILIATE WIRED`**
> All 3 Make.com Blueprint v1 JSON scenarios, automated validation tests, and localized FR/PL/RO YouTube script packs are live with the verified Make.com affiliate link (`https://www.make.com/en/register?pc=iberiatools`). Optional Tally intake form link remains noted as an optional future link.

Importable, zero-code **Make.com** automation blueprints for mandatory European B2B e-invoicing workflows in **France**, **Poland**, and **Romania** — designed for accountants, SMEs, and WooCommerce merchants.

👉 **[Open the Live EU E-Invoicing Deadline & Blueprint Readiness Helper (100% Client-Side) →](https://iberiatools-hub.iberiatools.workers.dev/eu-einvoicing-make-blueprints)**

![EU E-Invoicing Deadline and Blueprint Readiness Helper Preview](assets/preview-eu-einvoice-hub.png)

---

## Included Blueprints (Make Blueprint v1)

| Country | Mandate / Standard | Blueprint File | Pipeline Summary |
| :--- | :--- | :--- | :--- |
| 🇫🇷 **France** | **Factur-X** (EN 16931 / PDF/A-3 + CII XML) | [`blueprints/fr-facturx-pdf-xml-router.json`](blueprints/fr-facturx-pdf-xml-router.json) | Watch incoming PDF/A-3 invoice email → Extract embedded `factur-x.xml` → Parse EN 16931 XML → Validate 9-digit **SIREN** & **TVA FR** → Route valid invoices to Google Sheets + Google Drive archive, or alert accounting via Slack + Email. |
| 🇵🇱 **Poland** | **KSeF** (`FA(3)` / `UPO` / `NIP`) | [`blueprints/pl-ksef-woocommerce-fakturownia-upo.json`](blueprints/pl-ksef-woocommerce-fakturownia-upo.json) | WooCommerce `Order Completed` webhook → Normalize **NIP** & `FA(3)` fields → POST to Fakturownia/inFakt API (`ksef_auto_send: true`) → Sleep 10s & poll KSeF status → Log **UPO** reference number to Sheets + Email, or escalate rejection on Slack + Email. |
| 🇷🇴 **Romania** | **RO e-Factura** (`RO_CIUS` UBL 2.1 / ANAF SPV) | [`blueprints/ro-efactura-5day-spv-monitor.json`](blueprints/ro-efactura-5day-spv-monitor.json) | Daily scheduled scan of unconfirmed invoices → Compute working-day age vs the **5-working-day ANAF SPV** deadline → Poll `stareMesaj` → 3-way Router: urgent `>=4 days` Slack/Email warning, `ok` signed ZIP archive to Drive, or `nok` XML error report. |

---

## Quick Import into Make.com

1. Create or open your Make.com EU workspace (`eu1.make.com`): **https://www.make.com/en/register?pc=iberiatools** *(Affiliate link — `#Affiliate` / `#Publicité` / `#Reklama` / `#Publicitate`)*
2. Optional client intake / error triage form template: Tally *(optional future link — unlinked)*
3. In Make.com, click **Scenarios → Create a new scenario → More (`...`) → Import Blueprint**.
4. Upload one of the `.json` files from `blueprints/`.
5. Replace all `{{...}}` connection & endpoint placeholders (Email/Google Sheets/Drive/Slack connections, Fakturownia subdomain/token, ANAF SPV OAuth token, Factur-X extractor URL) inside the Make UI before turning the scenario **ON**.

> **Affiliate Disclosure:** The Make.com registration link above (`https://www.make.com/en/register?pc=iberiatools`) is an affiliate/partner link (`#Affiliate` / `#Publicité` / `#Reklama` / `#Publicitate` / `#Publicidad`). Using it supports this open-source blueprint pack at no extra cost to you.

---

## Localized Quick-Start Guides (FR · PL · RO)

### 🇫🇷 France — Factur-X (`EN 16931`)
- **Objectif :** Contrôler automatiquement les factures PDF/A-3 entrantes contenant un fichier `factur-x.xml` embarqué avant dépôt ou rapprochement comptable.
- **Contrôles effectués :** Extraction XML CII (`CrossIndustryInvoice`), vérification par expression régulière du **SIREN (9 chiffres)** et du numéro de **TVA intracommunautaire (`FR...`)**, archivage Google Drive et journal Google Sheets, ou alerte Slack + e-mail en cas d'anomalie.
- **Script vidéo YouTube / Shorts :** [`scripts/fr-facturx-yt.md`](scripts/fr-facturx-yt.md)

### 🇵🇱 Polska — KSeF (`FA(3)` + `UPO`)
- **Cel :** Automatyczne wystawianie faktur ustrukturyzowanych **FA(3)** dla zamówień WooCommerce oraz pobieranie urzędowego poświadczenia odbioru (**UPO**) z Krajowego Systemu e-Faktur.
- **Przepływ :** Webhook `Order Completed` → walidacja/normalizacja **NIP** → wysyłka przez API Fakturownia / inFakt (`ksef_auto_send`) → odczyt numeru referencyjnego **UPO** → zapis w Google Sheets lub natychmiastowy alert Slack + e-mail przy odrzuceniu.
- **Scenariusz wideo YouTube / Shorts :** [`scripts/pl-ksef-yt.md`](scripts/pl-ksef-yt.md)

### 🇷🇴 România — RO e-Factura (`RO_CIUS` UBL 2.1 / ANAF SPV)
- **Obiectiv :** Monitorizarea zilnică a facturilor emise pentru respectarea termenului legal de **5 zile lucrătoare** de transmitere și validare în **ANAF SPV**.
- **Flux automat :** Interogare `stareMesaj` ANAF SPV → Router cu 3 ramuri: alertă urgentă Slack + e-mail la `>= 4 zile lucrătoare` în așteptare, descărcare și arhivare ZIP semnat (`stare = ok`), sau raport de eroare `RO_CIUS` UBL 2.1 (`stare = nok`).
- **Script video YouTube / Shorts :** [`scripts/ro-efactura-yt.md`](scripts/ro-efactura-yt.md)

---

## Automated Validation (`node --test`)

Run the zero-dependency validation suite (Node.js 20+):

```bash
node --test tests/validate_blueprints.mjs
```

The test suite verifies:
- Valid JSON syntax and Make Blueprint v1 schema (`name`, `flow`, `metadata.instant`, `metadata.scenario.roundtrips`, `metadata.scenario.maxErrors`, `metadata.designer.orphans`)
- Globally unique module IDs across top-level and router-nested branches
- Zero broken `{{moduleId.field}}` references (every referenced module ID exists upstream)
- Localized FR, PL, and RO copy in blueprints and YouTube script packs
- Verified Make.com affiliate link hygiene (`https://www.make.com/en/register?pc=iberiatools`, zero unresolved template placeholders) and zero hardcoded secrets/PII (`OPSEC_HITS=0`)

---

## License

[MIT](LICENSE) — Maintained by **IberiaTools**.
