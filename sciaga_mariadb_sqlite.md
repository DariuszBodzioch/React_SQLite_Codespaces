# Ściąga: MariaDB z INF.03 i SQLite na tych zajęciach

Polecenia SQL, które znasz, zostają. Dziś baza nie jest osobnym serwerem MariaDB. Jest plikiem `server/baza.db`. Strona React nie wykonuje tych poleceń. Wykonuje je program z pliku `server/server.js`.

## Co jest inaczej niż w MariaDB

| W MariaDB (INF.03) | W tym projekcie |
|---|---|
| Osobny serwer bazy, użytkownik i hasło | Jeden plik `server/baza.db`. Nie logujesz się do bazy. |
| `AUTO_INCREMENT` | `INTEGER PRIMARY KEY AUTOINCREMENT` w pliku `server/db.js` |
| Typ `BOOLEAN` albo `TINYINT(1)` | Kolumna `wykonane` jest liczbą całkowitą. `0` znaczy „niezrobione”, `1` znaczy „zrobione”. |
| Funkcja `NOW()` | W kolumnie `utworzono` jest `datetime('now', 'localtime')`. To data i godzina zapisane jako tekst. |
| Zapytanie przygotowane w PHP | W `server/server.js`: `db.prepare('... ?').run(wartosc)` |
| `SHOW TABLES` i klient MariaDB | Kliknięcie pliku `server/baza.db`. Wtyczka pokazuje tabelę. |

Definicja tabeli jest w `server/db.js` i wygląda tak:

```sql
CREATE TABLE IF NOT EXISTS zadania (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tytul TEXT NOT NULL,
  kategoria TEXT NOT NULL DEFAULT 'Ogólne',
  wykonane INTEGER NOT NULL DEFAULT 0,
  utworzono TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);
```

`id` to numer wiersza. Baza nadaje go sama. Pierwszy wiersz dostaje 1, następny 2, i tak dalej. Po usunięciu wiersza ten numer nie jest używany ponownie.

Kategorie, które wolno wybrać w formularzu, to dokładnie te napisy: `React`, `SQLite`, `API`, `Ogólne`. Napis `API` w kolumnie `kategoria` jest zwykłą etykietą zadania. To nie jest adres serwera.

W danych startowych są kategorie `SQLite`, `React` i `API`. Kategorii `Ogólne` w danych startowych nie ma. Pojawi się, gdy ktoś ją wybierze w formularzu.

## Które polecenie SQL wykonuje serwer

Szukaj tych linii w `server/server.js` skrótem **Ctrl + F**.

| Co robi strona | Linia, której szukasz w `server/server.js` | Polecenie SQL | Skutek w tabeli |
|---|---|---|---|
| Odczyt listy. W kodzie metoda `GET`, adres `/api/zadania`. | `app.get('/api/zadania'` | `SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania ORDER BY id DESC` | Zwraca wszystkie wiersze, od największego `id`. |
| Dopisanie. W kodzie metoda `POST`, adres `/api/zadania`. | `app.post('/api/zadania'` | `INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, 0)` | Nowy wiersz. `wykonane` jest od razu równe `0`. |
| Zmiana statusu. W kodzie metoda `PATCH`, adres `/api/zadania/` i numer. | `app.patch('/api/zadania/:id'` | `UPDATE zadania SET wykonane = CASE WHEN wykonane = 1 THEN 0 ELSE 1 END WHERE id = ?` | Dla tego numeru `1` zmienia się w `0`, a `0` w `1`. |
| Usunięcie. W kodzie metoda `DELETE`, adres `/api/zadania/` i numer. | `app.delete('/api/zadania/:id'` | `DELETE FROM zadania WHERE id = ?` | Znika jeden wiersz. |

Zapis `:id` w adresie oznacza „tu będzie numer wiersza”. W React ten numer wstawia się tak: `` `/api/zadania/${id}` ``.

Znak `?` w poleceniu SQL to miejsce na wartość. Wartość podajesz w `.run(...)`, w tej samej kolejności. Tekstu z formularza nie doklejasz do treści polecenia.

Przykład z dopisywania. Pierwszy `?` dostaje tytuł po obcięciu spacji, drugi `?` dostaje kategorię, a `0` jest wpisane w poleceniu na stałe:

```javascript
.prepare('INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, 0)')
.run(tytul.trim(), czystaKategoria);
```

## Dwa adresy, ta sama lista

* W pliku `test_api.http` jest pełny adres: `http://localhost:3000/api/zadania`.
* W React jest sama ścieżka: `fetch('/api/zadania')`.
