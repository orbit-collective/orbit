# Dodaj zestaw danych do eksportu

Przykład: zestaw `notifications`.

## Krok 1 — Zapytanie

Plik: `app/Repositories/ExportRepository.php`

```php
public function notifications(User $user): LazyCollection
{
    return Notification::query()->where('user_id', $user->id)->lazyById(self::CHUNK);
}
```

Zapytania zostają w repozytorium i zwracają `LazyCollection`, żeby strumień był
czytany porcjami. Eager-loaduj to, co czytają wiersze.

## Krok 2 — Mapowanie na wiersze

Plik: `app/Services/Export/ExportService.php`

1. Dodaj nazwę do `DATASETS` (kolejność to kolejność w pełnym eksporcie konta)
   i stałą `NOTIFICATION_COLUMNS` (nagłówek CSV i kolejność kolumn).
2. Dodaj metodę `notificationRows(User $user)` mapującą każdy model na płaską
   tablicę o tych kluczach. Listy (jak `labels`) są dozwolone: JSON je zachowuje,
   CSV łączy przez `; `.
3. Dodaj gałąź `'notifications' => [self::NOTIFICATION_COLUMNS, $this->notificationRows($user)]`
   do `table()`.

Nigdy nie eksportuj niczego, czego osoba nie widziałaby w aplikacji, ani
sekretów (hasło, tokeny): mapuj kolumny jawnie zamiast `toArray()`.

Jeśli zestaw można zawęzić do projektu, dodaj jego nazwę do listy w
`scopedProject()` oraz sprawdzane tam uprawnienie.

## Krok 3 — Pokaż w zakładce

Plik: `resources/js/Components/Organisms/AccountSettingsContent/AccountSettingsExportTab.tsx`

Dodaj `const notifications = useDataset('notifications')` i `DataExportRow` w
na liście (skopiuj wiersz Comments). Dodaj `'notifications'` do `ExportDataset` w
`resources/js/types/DataTransfer.ts`, licznik do `ExportService::counts()` i
`ExportCounts`, gdy wiersz go pokazuje, oraz teksty wiersza do
`lang/en/account_settings.php` i `lang/pl/account_settings.php` (`export.*`).

## Testy

- `tests/Feature/ExportTest.php` — zawartość CSV/JSON, brak cudzych wierszy i
  odmowa dla zakresu projektu.
- `AccountSettingsExportTab.test.tsx` — nowy wiersz pobiera właściwy URL.
