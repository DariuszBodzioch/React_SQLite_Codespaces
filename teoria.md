# Teoria: dlaczego React nie otwiera pliku bazy

## 1. Trzy programy

Kod React działa w przeglądarce osoby, która ogląda stronę. Przeglądarka nie otwiera plików z dysku serwera. Nie wykonuje też poleceń SQL. Dlatego między stroną a plikiem `server/baza.db` stoi osobny program.

```text
Przeglądarka (React, port 5173)
        |
        |  prośba funkcji fetch, odpowiedź jako tekst JSON
        v
Program serwera (plik server/server.js, port 3000)
        |
        |  polecenie SQL: SELECT, INSERT, UPDATE albo DELETE
        v
Plik bazy server/baza.db
```

1. **React** pokazuje formularz i listę. Gdy potrzebuje danych, wywołuje funkcję `fetch`.
2. **Program serwera** (biblioteka Express, plik `server/server.js`) odbiera prośbę, sprawdza dane i wykonuje jedno polecenie SQL.
3. **SQLite** trzyma całą bazę w jednym pliku. Nie uruchamiasz serwera MariaDB i nie podajesz użytkownika ani hasła.

Tekst JSON to zapis obiektu, który da się wysłać jako zwykły tekst. Lista zadań wraca w takiej postaci:

```json
[
  {
    "id": 4,
    "tytul": "Zaimplementować usuwanie rekordu (żądanie DELETE)",
    "kategoria": "API",
    "wykonane": 0,
    "utworzono": "2026-11-30 12:00:00"
  }
]
```

Data w `utworzono` będzie inna. Reszta pól przy danych startowych jest taka, jak w tabeli na karcie pracy. Napis `API` w polu `kategoria` jest etykietą zadania.

Która metoda (`GET`, `POST`, `PATCH`, `DELETE`) uruchamia które polecenie SQL, jest w pliku `sciaga_mariadb_sqlite.md`.

## 2. Znak `?` w poleceniu SQL

To fragment prawdziwego pliku `server/server.js`, nie przykład z innej składni.

Odczyt listy:

```javascript
const zadania = db
  .prepare('SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania ORDER BY id DESC')
  .all();
```

`.all()` zwraca wszystkie pasujące wiersze jako tablicę.

Dopisanie wiersza:

```javascript
const wynik = db
  .prepare('INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, 0)')
  .run(tytul.trim(), czystaKategoria);
```

Pierwszy znak `?` dostaje `tytul.trim()` (tytuł bez spacji na brzegach). Drugi znak `?` dostaje `czystaKategoria`. Kolumna `wykonane` dostaje liczbę `0` wpisaną w treści polecenia. Tekst z pola formularza nie jest sklejany z treścią SQL.

## 3. Co wysyła React

W `client/src/App.jsx` jest już `useEffect` z pustą tablicą `[]` na końcu. Ta pusta tablica znaczy: wykonaj pobranie jeden raz, gdy komponent pojawi się na stronie. Tej tablicy nie usuwaj i nie wpisuj do niej `zadania`.

Wnętrze pobrania, które wklejasz w zadaniu 1, robi po kolei:

```javascript
const res = await fetch('/api/zadania');
if (!res.ok) throw new Error('Błąd serwera podczas pobierania danych');
const dane = await res.json();
setZadania(dane);
```

`res` to odpowiedź serwera. `res.ok` jest prawdziwe, gdy serwer nie zgłosił błędu. `await res.json()` zamienia tekst JSON na tablicę, którą React potrafi wyświetlić. Bez słowa `await` w stanie ląduje obietnica wyniku, a nie tablica, i lista się nie narysuje.

Dopisanie z formularza potrzebuje trzech rzeczy naraz:

1. `method: 'POST'` — informacja, że to dopisanie, a nie odczyt.
2. `headers: { 'Content-Type': 'application/json' }` — informacja, że w treści jest tekst JSON. Bez tego nagłówka program serwera widzi puste `req.body` i odpowiada błędem: `Pole "tytul" jest wymagane i musi mieć minimum 2 znaki.`
3. `body: JSON.stringify({ tytul, kategoria })` — zamiana obiektu JavaScript na tekst JSON.

Usunięcie i zmiana statusu podają numer wiersza w adresie, nie w osobnym obiekcie:

```javascript
fetch(`/api/zadania/${id}`, { method: 'DELETE' })
```

Zmiana statusu używa tej samej ścieżki z `method: 'PATCH'`. W tym projekcie metoda `PATCH` nie wysyła tytułu ani kategorii. Serwer sam zamienia `wykonane` z `0` na `1` albo z `1` na `0`.

Całe bloki, które masz wkleić, są w `karta_pracy_ucznia.md`. Ten plik tylko tłumaczy, co ten kod robi.

## 4. Dlaczego w React nie ma portu 3000

W pliku `client/vite.config.js` jest przekaźnik: każda prośba o adres zaczynający się od `/api` jest wysyłana dalej na `http://127.0.0.1:3000`. Adres `127.0.0.1` to ten sam komputer, na którym działa Codespace.

Dlatego w React piszesz:

```javascript
fetch('/api/zadania')
```

Prośba z pliku `test_api.http` idzie inną drogą, pełnym adresem `http://localhost:3000/api/zadania`, bo przycisk **Send Request** działa wewnątrz Codespace, a nie w Twojej przeglądarce na komputerze szkolnym.

Gdyby w `fetch` wpisać `http://localhost:3000/api/zadania`, przeglądarka szukałaby portu 3000 na komputerze szkolnym. Tego portu tam nie ma. Pojawi się błąd połączenia (`ERR_CONNECTION_REFUSED`).
