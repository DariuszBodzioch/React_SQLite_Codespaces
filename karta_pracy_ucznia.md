# Karta pracy: React i SQLite (120 minut)

**Cel.** Jedno nowe zadanie ma przejść całą drogę: pole formularza, funkcja `fetch`, program serwera, nowy wiersz w pliku `server/baza.db`. Po odświeżeniu strony (klawisz **F5**) to zadanie nadal jest na liście.

Kod wklejasz tylko w pliku `client/src/App.jsx`, w miejsce komentarza zaczynającego się od `TODO`. Programu w folderze `server` nie zmieniasz. Objaśnienie różnic wobec MariaDB jest w pliku `sciaga_mariadb_sqlite.md`.

## Dane, które mają być w bazie na początku

Są **4 wiersze**. Na stronie kolejność jest od największego numeru: 4, potem 3, potem 2, potem 1. W podglądzie pliku `baza.db` często zobaczysz je od numeru 1. Porównuj tytuł i numer, nie miejsce na ekranie.

| Numer `id` | Tytuł | Kategoria | `wykonane` |
|---|---|---|---|
| 1 | Sprawdzić zawartość pliku server/baza.db w SQLite Viewer | SQLite | 1 |
| 2 | Pobrać listę zadań w React za pomocą useEffect i fetch | React | 0 |
| 3 | Dodać obsługę formularza (żądanie POST) | React | 0 |
| 4 | Zaimplementować usuwanie rekordu (żądanie DELETE) | API | 0 |

Kolumna `utworzono` też jest w tabeli. Trzyma datę i godzinę jako tekst. Nie musisz porównywać tej daty z kolegą: u każdej osoby jest inna.

`wykonane` równe `1` znaczy „zrobione”. `wykonane` równe `0` znaczy „niezrobione”. To liczba, nie typ logiczny z MariaDB.

Napis `API` w kolumnie kategorii zadania 4 jest etykietą. Nie klikasz go i nie wpisujesz go jako adresu.

Gdy wierszy jest inna liczba niż 4: w panelu Terminal kliknij **+** (drugi terminal). Nie zatrzymuj terminala, w którym działa `npm run dev`. W nowym terminalu wpisz `npm run seed` i naciśnij **Enter**. Ma pojawić się linia `Liczba zadań startowych: 4`. Zamknij kartę `baza.db` i otwórz plik jeszcze raz.

---

## 0–10 minut. Uruchomienie

1. Na stronie repozytorium kliknij zielony przycisk **Code**, potem zakładkę **Codespaces**, potem **Create codespace on main**.
2. Gdy edytor się otworzy, przeczytaj plik `STAN_BAZY.txt` (otwiera się sam). Pierwsza linia ma brzmieć: `[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: 4`. Ta linia jest też w terminalu **Stan bazy** na dole okna. Pusty nowy terminal jej nie zawiera. Jeśli pliku nie ma, w terminalu wpisz `npm run status`. React sam się nie uruchamia.
3. Menu **Terminal** → **New Terminal**. Wpisz `npm run dev` i naciśnij **Enter**. Zostaw ten terminal włączony.
4. Masz zobaczyć linię `[API] Serwer Express + SQLite działa na http://localhost:3000` oraz adres `http://localhost:5173`.
5. W powiadomieniu portu **5173** (opis **React (Vite)**) kliknij **Open in Browser**. Gdy powiadomienia nie ma: na dole okna kliknij **Ports**, potem w wierszu **5173** ikonę kuli ziemskiej. Adres strony ma w sobie `-5173`. Adres z `-3000` to sam serwer: napis **Cannot GET /** znaczy, że otwarty został port 3000, a nie strona.
6. Na stronie jest tytuł **Lista zadań — React + SQLite** oraz zdanie: „Dane są zapisywane na stałe w pliku server/baza.db. Strona prosi o nie program serwera.”
7. Pod formularzem jest tekst: **Brak zadań do wyświetlenia (lub nie wykonano jeszcze Zadania 1).** Na dole: **Liczba zadań: 0** i **Ukończone: 0**. Tak ma być do czasu zadania 1.

---

## 10–25 minut. Plik bazy

1. Otwórz plik `sciaga_mariadb_sqlite.md`. Przeczytaj tabelę „Co jest inaczej niż w MariaDB”.
2. W lewym panelu plików otwórz `server`, potem kliknij `baza.db`.
3. Jeśli widzisz tabelę, na górze podglądu wybierz `zadania`. Jeśli widzisz nieczytelne znaki: prawy przycisk na pliku → **Open With…** → **SQLite Viewer**.
4. Sprawdź kolumny: `id`, `tytul`, `kategoria`, `wykonane`, `utworzono`.
5. Sprawdź, że wiersze są takie jak w tabeli na górze tej karty. Zadanie o numerze 1 ma `wykonane` równe `1`. Pozostałe trzy mają `0`.

---

## 25–40 minut. Gotowy program serwera i jedna próbna prośba

1. Otwórz `server/server.js`.
2. Naciśnij **Ctrl + F** i po kolei znajdź cztery linie. Przy każdej sprawdź na ściądze, jakie polecenie SQL jest pod tą linią:
   * `app.get('/api/zadania'` — odczyt, polecenie `SELECT`
   * `app.post('/api/zadania'` — dopisanie, polecenie `INSERT`
   * `app.patch('/api/zadania/:id'` — zmiana statusu, polecenie `UPDATE`
   * `app.delete('/api/zadania/:id'` — usunięcie, polecenie `DELETE`
3. Otwórz plik `test_api.http`.
4. Nad linią `GET http://localhost:3000/api/zadania` (to punkt 1 w tym pliku) kliknij napis **Send Request**.
5. Otworzy się panel z odpowiedzią. Ma w nim być tablica czterech obiektów. Każdy obiekt ma pola `id`, `tytul`, `kategoria`, `wykonane`, `utworzono`.

Na lekcji w tym pliku klikasz **Send Request** tylko przy punkcie 1. Punkty 2, 3 i 4 dopisują, zmieniają albo kasują wiersze, zanim zrobisz to ze strony React.

Gdy odpowiedź nie przychodzi: sprawdź, czy w pierwszym terminalu nadal działa `npm run dev` i czy widać linię o porcie 3000. Adres z portem 3000 jest poprawny tylko w pliku `test_api.http`.

---

## 40–60 minut. Zadanie 1: odczyt listy przy starcie strony

1. Otwórz `client/src/App.jsx`.
2. Naciśnij **Ctrl + F** i znajdź `TODO (Zadanie 1)`.
3. Usuń linie komentarza tego zadania (każda zaczyna się od `//`). Zostaw linię `try {` nad tym miejscem oraz linię `} catch (err) {` pod tym miejscem.
4. W zwolnione miejsce wklej:

```javascript
        const res = await fetch('/api/zadania');
        if (!res.ok) {
          throw new Error('Błąd serwera podczas pobierania danych');
        }
        const dane = await res.json();
        setZadania(dane);
```

5. Zapisz plik skrótem **Ctrl + S**.
6. Przejdź do karty przeglądarki ze stroną i naciśnij **F5** (albo kliknij przycisk odświeżania obok paska adresu).

**Jest dobrze, gdy:**

* na liście są 4 zadania, pierwsze ma numer 4, ostatnie numer 1;
* na dole strony jest **Liczba zadań: 4** oraz **Ukończone: 1**;
* w przeglądarce naciśnij **F12**, kliknij zakładkę **Network** (w polskim Chrome: **Sieć**), odśwież stronę jeszcze raz klawiszem **F5**. Na liście żądań jest jeden wiersz o nazwie `zadania`, metoda `GET`, status `200`.

Pusta tablica `[]` na końcu `useEffect` zostaje. Nie dopisuj do niej słowa `zadania`.

---

## 60–80 minut. Zadanie 2: dopisanie zadania z formularza

1. W `client/src/App.jsx` znajdź `TODO (Zadanie 2)` skrótem **Ctrl + F**.
2. Usuń linie komentarza tego zadania. Zostaw `try {` oraz `} catch`.
3. Wklej:

```javascript
      const res = await fetch('/api/zadania', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ tytul, kategoria })
      });

      if (!res.ok) {
        const info = await res.json();
        throw new Error(info.blad || 'Nie udało się dodać zadania');
      }

      const noweZadanie = await res.json();
      setZadania((poprzednie) => [noweZadanie, ...poprzednie]);
      setTytul('');
```

4. Zapisz plik (**Ctrl + S**).

**Sprawdzenie na stronie:**

1. Na liście rozwijanej kategorii zostaw **React**. Nie zmieniaj jej.
2. W pole tekstowe wpisz dokładnie: `Moje pierwsze zadanie w SQLite`
3. Kliknij przycisk **Dodaj**.
4. Nowe zadanie jest na górze listy. Ma numer `id` równy 5 i kategorię React. Pole tekstowe jest puste. Na dole: **Liczba zadań: 5**.
5. Naciśnij **F5**. Zadanie o numerze 5 zostaje. Odświeżenie czyta plik bazy od nowa.
6. Wróć do edytora. Zamknij kartę `server/baza.db` i otwórz ten plik jeszcze raz. Jest wiersz o numerze 5, tytule `Moje pierwsze zadanie w SQLite`, kategorii `React` i `wykonane` równym `0`.

Gdy pod formularzem pojawi się czerwony napis `Pole "tytul" jest wymagane i musi mieć minimum 2 znaki.`, w wklejonym kodzie brakuje nagłówka `'Content-Type': 'application/json'` albo brakuje `JSON.stringify`.

---

## 80–100 minut. Zadanie 3: usunięcie zadania

1. W `client/src/App.jsx` znajdź `TODO (Zadanie 3)`.
2. Usuń linie komentarza tego zadania. Zostaw `try {` oraz `} catch`.
3. Wklej:

```javascript
      const res = await fetch(`/api/zadania/${id}`, {
        method: 'DELETE'
      });

      if (!res.ok) {
        throw new Error('Nie udało się usunąć zadania');
      }

      setZadania((poprzednie) => poprzednie.filter((z) => z.id !== id));
```

4. Zapisz plik (**Ctrl + S**).

**Sprawdzenie:**

1. Przy zadaniu o numerze **5** (to dodane w zadaniu 2) kliknij przycisk **Usuń**. Nie usuwaj zadań 1, 2, 3 ani 4.
2. Zostają 4 zadania startowe. Na dole: **Liczba zadań: 4**.
3. Naciśnij **F5**. Numer 5 nie wraca.
4. Zamknij kartę `baza.db` i otwórz plik jeszcze raz. Wiersza o numerze 5 nie ma.

---

## 100–115 minut. Zadanie 4: pole wyboru zapisuje status w bazie

1. W `client/src/App.jsx` znajdź `TODO (Zadanie 4)`.
2. Usuń linie komentarza tego zadania. Zostaw `try {` oraz `} catch`.
3. Wklej:

```javascript
      const res = await fetch(`/api/zadania/${id}`, {
        method: 'PATCH'
      });

      if (!res.ok) {
        throw new Error('Nie udało się zaktualizować statusu');
      }

      const zaktualizowane = await res.json();
      setZadania((poprzednie) =>
        poprzednie.map((z) => (z.id === id ? zaktualizowane : z))
      );
```

4. Zapisz plik (**Ctrl + S**).

**Sprawdzenie:**

1. Na liście znajdź zadanie o numerze **2** (tytuł zaczyna się od słów „Pobrać listę zadań”).
2. Kliknij puste pole wyboru po lewej stronie tego zadania. Ma zostać zaznaczone.
3. Na dole strony **Ukończone** pokazuje **2** (zadanie 1 było już zrobione, teraz doszło zadanie 2).
4. Naciśnij **F5**. Pole przy numerze 2 nadal jest zaznaczone.
5. Zamknij kartę `baza.db` i otwórz plik jeszcze raz. Wiersz o numerze 2 ma `wykonane` równe `1`.

Ta prośba nie wysyła tytułu ani kategorii. Serwer sam zamienia `0` na `1` albo `1` na `0`. Drugie kliknięcie tego samego pola wraca do `0`.

---

## 115–120 minut. Koniec

1. Odpowiedz na 4 pytania, które przeczyta nauczyciel.
2. Kliknij terminal z `npm run dev` i naciśnij **Ctrl + C**. Ma wrócić znak zachęty `$`.
3. Lewy dolny róg: przycisk **Codespaces** → **Stop Current Codespace**.

Dalsza praca jest w pliku `karta_pracy_domowej.md`.
