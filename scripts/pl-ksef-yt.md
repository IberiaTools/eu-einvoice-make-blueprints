# Pakiet Scenariuszy YouTube i Shorts — Polska (`KSeF FA(3)` + WooCommerce + Make.com)

> **Status:** Gotowy pod lektora AI (`pl-PL`) i montaż faceless.  
> **Obowiązkowe oznaczenie:** `#Reklama` (Zgodność z wytycznymi UOKiK dotyczącymi linków afiliacyjnych).

---

## Metadane SEO (YouTube)

- **Tytuł główny (PL):** KSeF i WooCommerce bez ręcznego klikania! Automatyczna faktura FA(3) i numer UPO w Make.com
- **Tytuł alternatywny:** Jak połączyć WooCommerce z KSeF (Fakturownia / inFakt) i pobierać UPO w 100% automatycznie
- **Tekst na miniaturę:** `WooCommerce ➔ KSeF` | `FA(3) + UPO AUTO`
- **Słowa kluczowe:** `KSeF`, `FA(3)`, `UPO`, `WooCommerce KSeF`, `Make.com`, `Fakturownia API`, `inFakt`, `NIP`, `e-faktura Polska`

### Linki i Oznaczenie Reklamowe (Opis + Przypięty komentarz)

```text
#Reklama — Poniższe linki do narzędzi to linki partnerskie (afiliacyjne). Korzystając z nich, wspierasz kanał bez żadnych dodatkowych kosztów.

▶ Załóż konto Make.com (serwer UE): https://www.make.com/en/register?pc=iberiatools
▶ Formularz zgłoszeń / korekt NIP dla klientów (Tally — opcjonalny link w przyszłości)
▶ Pobierz darmowy Blueprint JSON (GitHub): https://github.com/IberiaTools/eu-einvoice-make-blueprints
```

### Rozdziały (Timestamps)

- `00:00` — Problem sklepów WooCommerce przed obowiązkowym KSeF (NIP + schemat FA(3))
- `00:35` — Webhook `Order Completed` i mapowanie danych w Make.com
- `01:15` — Wysyłka do API Fakturowni/inFaktu i czekanie na numer referencyjny UPO
- `02:00` — Router: zapis UPO do Google Sheets vs natychmiastowy alert odrzucenia KSeF
- `02:40` — Import gotowego pliku `.json` i konfiguracja kluczy

---

## Scenariusz YouTube Shorts (60 sekund — ~140 słów)

**[00:00 - 00:08 | Hook: Ekran zamówienia WooCommerce -> błąd KSeF]**  
« Prowadzisz sklep na WooCommerce? Ręczne przepisywanie numeru NIP i sprawdzanie, czy faktura przeszła przez **KSeF**, szybko zamienia się w koszmar. »

**[00:08 - 00:25 | Wizualizacja: Webhook -> SetVariables -> Fakturownia API]**  
« Zobacz gotowy scenariusz w **Make.com**. Gdy zamówienie zmienia status na zrealizowane, webhook natychmiast pobiera NIP nabywcy, czyści myślniki i wysyła fakturę w schemacie **FA(3)** przez API Fakturowni lub inFaktu z automatyczną wysyłką do KSeF. »

**[00:25 - 00:45 | Wizualizacja: Sleep 10s -> GET UPO -> Router]**  
« Po 10 sekundach Make odpytuje API o status i numer referencyjny **UPO**. Jeśli KSeF zaakceptuje fakturę, UPO trafia do rejestru w Google Sheets, a klient dostaje potwierdzenie. Jeśli KSeF odrzuci dokument — od razu dostajesz alarm na Slacku i e-mail do księgowości. »

**[00:45 - 01:00 | CTA + Oznaczenie]**  
« Darmowy plik Blueprint JSON znajdziesz na GitHubie w przypiętym komentarzu, a link do Make.com w opisie (`#Reklama`). Subskrybuj po kolejne automatyzacje B2B w UE! »

---

## Scenariusz Poradnika YouTube Faceless (3 minuty — ~420 słów)

### [00:00 - 00:35] Wstęp — Dlaczego sam webhook wystawienia faktury nie wystarcza w KSeF
« Cześć! Wdrożenie Krajowego Systemu e-Faktur oznacza, że samo wygenerowanie PDF-a w sklepie internetowym to za mało. Liczy się poprawny schemat **FA(3)**, bezbłędny **NIP** oraz uzyskanie **UPO**, czyli Urzędowego Poświadczenia Odbioru z bramki Ministerstwa Finansów. Dziś pokazuję gotowy, darmowy blueprint w **Make.com**, który obsługuje cały proces od zamówienia w WooCommerce aż po archiwizację numeru UPO i obsługę błędów. Link do Make.com w opisie filmu jest linkiem partnerskim (`#Reklama`). »

### [00:35 - 01:25] Krok 1: Webhook WooCommerce i normalizacja danych pod FA(3)
« Otwórzmy blueprint `pl-ksef-woocommerce-fakturownia-upo.json`.  
Moduł 1 to natychmiastowy **Custom Webhook** (`instant: true`), podpięty pod zdarzenie `Order Completed` w WooCommerce.  
W module 2 (`Set Variables`) wyodrębniamy numer zamówienia, nazwę firmy lub imię i nazwisko, kwotę brutto, walutę oraz oczyszczamy numer **NIP** z kresek i spacji za pomocą wyrażenia regularnego. Ustawiamy też jawnie schemat `ksef_schema = FA(3)`.  
Moduł 3 wysyła żądanie HTTP POST do API Twojego programu księgowego — w tym szablonie do Fakturowni (lub analogicznie inFaktu) z flagą `ksef_auto_send: true`. »

### [01:25 - 02:15] Krok 2: Odpytanie bramki o UPO i Router błędów
« Ponieważ bramka KSeF przetwarza dokument asynchronicznie, moduł 4 wstrzymuje scenariusz na 10 sekund (`Sleep`), a moduł 5 pobiera aktualny status faktury oraz pole `ksef_reference_number`.  
Następnie wchodzi **Router** w module 6:  
- **Ścieżka pierwsza (Sukces):** Jeśli `ksef_status` wynosi `accepted` i istnieje numer referencyjny UPO, Make dopisuje wiersz do Google Sheets (`Rejestr_KSeF_UPO`) oraz wysyła e-mail z potwierdzeniem numeru UPO.  
- **Ścieżka druga (Odrzucenie):** Jeśli status jest inny niż `accepted` lub brakuje UPO, Make natychmiast wysyła komunikat błędu na kanał Slack oraz pilny e-mail do księgowości z opisem przyczyny odrzucenia z API. Dzięki temu żadna faktura nie utknie niezauważona. »

### [02:15 - 03:00] Krok 3: Jak zaimportować Blueprint i podpiąć własny sklep
« Aby uruchomić ten proces u siebie: załóż konto Make.com z linku w opisie (`#Reklama`), utwórz nowy scenariusz i wybierz **Import Blueprint** z pliku `pl-ksef-woocommerce-fakturownia-upo.json`. Podmień własną subdomenę, token API w ustawieniach Make oraz adres webhooka w WooCommerce — w pliku z GitHuba nie ma żadnych zapisanych haseł ani kluczy. Jeśli chcesz zbierać brakujące numery NIP od klientów przed korektą, w opisie zostawiam też szablon formularza Tally (`#Reklama`). Do zobaczenia w kolejnym materiale! »
