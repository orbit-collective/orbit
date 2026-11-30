# Import i eksport

Zakładka ustawień **Import i eksport** (`/settings/export`, sekcja Konto)
pozwala pobrać własne dane i zaimportować zgłoszenia z pliku. Eksport jest też
dostępny jako przycisk **Eksport** przy dwóch feedach aktywności (panel
„Recent Work Activity" na dashboardzie i widok Activity projektu).

## Przewodniki

1. **[Dodaj zestaw danych do eksportu](./01-add-an-export-dataset.md)** — jedna
   metoda w `ExportService`, lista kolumn, wiersz w zakładce.
2. **[Rozszerz import zgłoszeń](./02-extend-the-issue-import.md)** — nowa
   kolumna, nowy akceptowany kształt pliku, kontrakt podgląd/import.

## Architektura w jednym akapicie

Eksporty to zwykłe pobrania `GET /export/{dataset}?format=csv|json&project=&from=&to=`
(`ExportController` → `ExportService` → `ExportRepository`). Zestaw danych to
nazwa plus leniwy strumień płaskich wierszy (`lazyById`, więc długa historia nie
leży w pamięci); `CsvWriter` i zapis JSON widzą tylko wiersze, a CSV jest w
UTF-8 z BOM, z komórkami zaczynającymi się jak formuła poprzedzonymi
apostrofem. `account` to wszystkie zestawy w jednym dokumencie JSON. Wszystko
jest ograniczone do tego, co osoba już widzi: zakres projektu sprawdza
`Project::hasPermission()` (`issues.view` dla zgłoszeń, `projects.view` dla
aktywności), domyślny zakres to „moje", a komentarze to wyłącznie własne, do
zgłoszeń projektów, które osoba może czytać. Import to
`POST /import/issues/preview` (nic nie zapisuje) i `POST /import/issues`, oba
multipart z `file` (csv, txt lub json, 5 MB) i `project_id`;
`IssueFileImportService` analizuje plik tak samo w obu, więc podgląd i wynik
nie mogą się rozjechać. Obie rodziny tras zwracają błędy jako JSON
(`shouldRenderJsonWhen` w `bootstrap/app.php`), bo zakładka woła je przez axios.
Frontend to `AccountSettingsExportTab` (wiersze: `DataExportRow`,
`ChoiceChips`), `IssueImportPanel` (stan w `useIssueImport`),
`ActivityExportButton` i `useExportDownload` (axios blob → `saveBlob`, z toastem
przy odmowie).
