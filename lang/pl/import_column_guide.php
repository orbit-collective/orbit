<?php

declare(strict_types=1);

return [
    'title' => 'Jak powinien wyglądać plik',
    'required' => 'Wymagana',
    'optional' => 'Opcjonalna',
    'hint' => 'Najedź na kolumnę, aby zobaczyć, do czego służy. Pierwszy wiersz pliku musi zawierać te nazwy; kolejność nie ma znaczenia, a nieznane kolumny są pomijane.',
    'col_title' => 'Nazwa zgłoszenia, do 255 znaków. Wiersza bez niej nie da się zaimportować.',
    'col_description' => 'Dłuższy opis zgłoszenia. Dozwolony Markdown.',
    'col_type' => 'Typ zgłoszenia, np. Task lub Bug. Typ, którego projekt nie ma, zamienia się w typ domyślny.',
    'col_status' => 'Status z workflow tego typu albo jeden z: todo, in_progress, done. Inna wartość daje pierwszy status.',
    'col_priority' => 'Priorytet projektu, np. High. Nieznany zamienia się w domyślny priorytet projektu.',
    'col_labels' => 'Nazwy etykiet, które projekt już ma, oddzielone ; lub przecinkiem. Nieznane etykiety są pomijane.',
    'col_assignee' => 'Imię i nazwisko albo e-mail członka projektu. Ktokolwiek inny zostawia zgłoszenie nieprzypisane.',
    'col_start_date' => 'Kiedy zaczyna się praca, np. 2026-01-05.',
    'col_end_date' => 'Termin, np. 2026-01-12. Nie może być wcześniejszy niż data startu.',
    'scroll_left' => 'Przewiń kolumny w lewo',
    'scroll_right' => 'Przewiń kolumny w prawo',
];
