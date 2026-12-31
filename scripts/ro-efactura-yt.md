# Pachet Scripturi YouTube & Shorts — România (`RO e-Factura` ANAF SPV + Make.com)

> **Status:** Pregătit pentru voce neurală (`ro-RO`) și editare faceless.  
> **Mențiune obligatorie:** `#Publicitate` (Transparență link afiliat conform legislației RO / UE).

---

## Metadate SEO (YouTube)

- **Titlu principal (RO) :** RO e-Factura ANAF SPV: Monitor automat pentru termenul de 5 zile lucrătoare în Make.com (Blueprint Gratuit)
- **Titlu alternativ :** Nu mai risca amenzi ANAF! Verifică automat `RO_CIUS` UBL 2.1 și arhivează ZIP-ul SPV
- **Text miniatură :** `ANAF SPV 5 ZILE` | `OK / NOK / ALERTĂ`
- **Cuvinte cheie :** `RO e-Factura`, `ANAF SPV`, `RO_CIUS`, `UBL 2.1`, `5 zile lucrătoare`, `Make.com`, `automatizare contabilitate`, `CUI`

### Linkuri și Mențiune Comercială (Descriere + Comentariu fixat)

```text
#Publicitate — Unele dintre linkurile de mai jos sunt linkuri de afiliere. Dacă îți creezi cont prin ele, pot primi un comision fără niciun cost suplimentar pentru tine.

▶ Creează cont Make.com (server UE): https://www.make.com/en/register?pc=iberiatools
▶ Formular rapid raportare erori CUI / facturi (Tally — link opțional viitor)
▶ Descarcă Blueprint-ul JSON gratuit (GitHub): https://github.com/IberiaTools/eu-einvoice-make-blueprints
```

### Capitole (Timestamps)

- `00:00` — Riscul termenului legal de 5 zile lucrătoare în RO e-Factura (`RO_CIUS` UBL 2.1)
- `00:35` — Scanarea zilnică a facturilor neconfirmate și calculul zilelor lucrătoare
- `01:20` — Interogarea API-ului ANAF SPV `stareMesaj` și parsarea XML
- `01:55` — Router cu 3 ramuri: Alertă Ziua 4+, Arhivare ZIP `ok`, Raport eroare `nok`
- `02:40` — Import rapid în Make.com în 30 de secunde

---

## Script YouTube Shorts / Reels (60 secunde — ~145 cuvinte)

**[00:00 - 00:08 | Hook: Ceas 5 zile lucrătoare -> iconiță ANAF SPV]**  
« În România, dacă o factură rămâne blocată sau respinsă în **ANAF SPV** și depășești termenul legal de **5 zile lucrătoare**, riști amenzi inutile pentru o simplă eroare de XML `RO_CIUS`. »

**[00:08 - 00:25 | Vizual: Google Sheets -> calcul zile -> HTTP ANAF stareMesaj]**  
« Iată cum automatizezi monitorizarea în **Make.com**. În fiecare dimineață, scenariul citește facturile încă neconfirmate, calculează câte zile lucrătoare au trecut de la emitere și interoghează automat API-ul oficial ANAF `stareMesaj`. »

**[00:25 - 00:45 | Vizual: Router cu 3 căi — Galben >=4 zile, Verde ok, Roșu nok]**  
« Apoi, routerul ia trei decizii automate: dacă au trecut 4 sau mai multe zile fără răspuns, trimite alarmă urgentă pe Slack și e-mail; dacă starea e `ok`, descarcă arhiva ZIP semnată și o salvează în Google Drive; dacă e `nok`, trimite eroarea exactă UBL 2.1 către contabilitate. »

**[00:45 - 01:00 | CTA + Mențiune]**  
« Blueprint-ul JSON complet este gratuit pe GitHub, iar linkul Make.com îl găsești în descriere (`#Publicitate`). Abonează-te pentru automatizări fiscale reale în UE! »

---

## Script Tutorial YouTube Faceless (3 minute — ~430 cuvinte)

### [00:00 - 00:35] Introducere — De ce verificarea manuală în SPV nu scalează
« Salut! Odată cu obligativitatea **RO e-Factura**, simpla trimitere a fișierului XML `RO_CIUS` UBL 2.1 nu îți garantează că factura a fost validată de ANAF. Uneori o factură rămâne în prelucrare sau este respinsă cu `nok`, iar termenul de **5 zile lucrătoare** trece foarte repede. Astăzi configurăm un monitor automat în **Make.com** care verifică zilnic statusul în **Spațiul Privat Virtual** și te avertizează înainte să fie prea târziu. Linkul către Make.com din descriere este un link de afiliere (`#Publicitate`). »

### [00:35 - 01:25] Pasul 1: Verificarea zilnică și interogarea ANAF `stareMesaj`
« Să analizăm blueprint-ul `ro-efactura-5day-spv-monitor.json`.  
Modulul 1 (`Google Sheets > Search Rows`) rulează zilnic pe program și preia doar facturile emise al căror `anaf_status` nu este încă `accepted`.  
Modulul 2 (`Set Variables`) calculează automat vechimea în zile lucrătoare de la `data_emitere` până astăzi și câte zile au rămas din termenul de 5 zile.  
Modulul 3 face un apel HTTP GET către endpoint-ul oficial ANAF SPV `stareMesaj` folosind `index_incarcare_spv` și token-ul OAuth2 stocat securizat în conexiunea ta Make.  
Modulul 4 (`Parse XML`) extrage structura `<header>` returnată de ANAF: `stare`, `id_descarcare` și eventualele mesaje din `Errors`. »

### [01:25 - 02:20] Pasul 2: Router-ul cu 3 ramuri (`>=4 zile`, `ok`, `nok`)
« Modulul 5 este un **Router** cu trei căi clare:  
1. **Ramura de urgență (`>= 4 zile lucrătoare` în așteptare):** Dacă factura nu este nici `ok`, nici `nok` și a atins ziua 4 din 5, Make trimite imediat o alertă pe Slack și un e-mail urgent către contabilitate ca să verificați manual în SPV înainte de expirarea termenului.  
2. **Ramura `ok` (Acceptată):** Make apelează endpoint-ul `descarcare?id=...`, salvează arhiva ZIP cu XML-ul și semnătura electronică ANAF direct în Google Drive și actualizează rândul din Google Sheets ca `accepted`.  
3. **Ramura `nok` (Respinsă):** Make trimite imediat pe e-mail mesajul exact de eroare `RO_CIUS` UBL 2.1 și marchează factura ca `rejected` în registru, ca să o corectați în aceeași zi. »

### [02:20 - 03:00] Pasul 3: Cum imporți scenariul în Make.com
« Pentru a-l folosi: creează un cont Make.com folosind linkul din descriere (`#Publicitate`), deschide un scenariu nou, apasă **Import Blueprint** și încarcă `ro-efactura-5day-spv-monitor.json`. Conectează Google Sheets, Google Drive, Slack și token-ul tău OAuth ANAF — fișierul nu conține nicio parolă sau cheie reală. Găsești toate cele 3 blueprint-uri (Franța, Polonia și România) pe GitHub în comentariul fixat. Ne revedem în tutorialul următor! »
