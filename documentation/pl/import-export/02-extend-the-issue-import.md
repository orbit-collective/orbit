# Rozszerz import zgłoszeń

`IssueFileImportService` wczytuje plik CSV lub JSON do jednego projektu.

## Kontrakt

- Wiersz zawodzi tylko przy braku/zbyt długim tytule albo złej dacie (lub końcu
  przed początkiem). Wszystko, czego Orbit nie zna — typ, status, priorytet,
  etykieta, osoba przypisana — jest pomijane z **ostrzeżeniem**, a zgłoszenie
  dostaje domyślne wartości projektu.
- `preview()` i `import()` uruchamiają `analyse()`, więc to, co pokazał podgląd,
  jest dokładnie tym, co powstaje. Wiersze tworzy `IssueService::importIssue()`
  (bez powiadomień per zgłoszenie, z wpisem aktywności „Imported task").
- Limity: 1000 wierszy (`MAX_ROWS`, reszta oznaczona `truncated`), 5 MB
  (`ImportController`), pliki `csv`/`txt`/`json`.

## Zaakceptuj kolejną kolumnę

Plik: `app/Services/Import/IssueFileImportService.php`

1. Dodaj pole i aliasy nagłówków do `ALIASES`.
2. Rozwiąż je w `analyseRow()`: dodaj do `$data`, gdy poprawne, w przeciwnym razie
   dopisz tekst do `$warnings` (nieznana wartość) lub `$errors` (wiersz nie do
   użycia).
3. Pokaż je w podglądzie, jeśli ma znaczenie: dodaj do `preview` w wyniku wiersza
   i do `ImportPreviewRow` (`types/DataTransfer.ts`), potem kolumnę w
   `IssueImportPanel`.
4. Dodaj nagłówek do `ISSUE_IMPORT_TEMPLATE` (`utils/dataTransfer.ts`) i do
   `ExportService::ISSUE_COLUMNS`, jeśli eksport ma go też zapisywać.

Wyszukiwania względem danych projektu (typy, etykiety, priorytety, członkowie)
należą do `context()` — czytane raz na plik, nie na wiersz.

## Zaakceptuj inny kształt pliku

`read()` rozstrzyga CSV lub JSON; `readJson()` przyjmuje zwykłą listę,
`{data: [...]}` i `{datasets: {issues: [...]}}`. Inny format źródłowy (własny
eksport trackera) to nowe `readX()` zwracające tę samą listę rekordów, z kluczami
zmapowanymi na aliasy. Rodzice (`parent_number`) celowo nie są importowani:
reguły hierarchii wymagają dozwolonych dzieci typu.

## Testy

`tests/Feature/IssueFileImportTest.php` — po jednym przypadku na regułę (podgląd
nic nie zapisuje, ostrzeżenia vs błędy, aliasy, kształty JSON, uprawnienia,
limity).
