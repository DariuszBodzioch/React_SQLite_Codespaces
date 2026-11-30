# Praca domowa: React i SQLite

Najpierw dokończ zadanie 4 z pliku `karta_pracy_ucznia.md`, jeśli pole wyboru przy zadaniu nie zostaje zaznaczone po klawiszu **F5**.

Dopiero potem rób zadania poniżej. Zadania 1–4 z lekcji mają już działać. Uruchomienie środowiska jest takie samo jak na karcie pracy: Codespace, potem w terminalu `npm run dev`, potem strona na porcie 5173.

Zadanie A zmienia tylko plik `client/src/App.jsx`. Nic nie dopisuje do bazy. Zadanie B dopisuje kolumnę `priorytet` w bazie, w programie serwera i w formularzu.

---

## Zadanie A. Filtr kategorii na stronie

Lista na stronie ma pokazywać tylko wybraną kategorię. Wiersze w pliku `server/baza.db` zostają wszystkie. Pasek na dole strony nadal liczy wszystkie zadania, nie sam filtr.

### A1. Nowy stan

W `client/src/App.jsx` znajdź linię:

```javascript
  const [blad, setBlad] = useState('');
```

Bezpośrednio pod nią dopisz:

```javascript
  const [filtrKategorii, setFiltrKategorii] = useState('Wszystkie');
```

### A2. Lista po filtrze

Znajdź linię `return (` (tę, która zaczyna rysowanie strony). Bezpośrednio **nad** nią dopisz:

```javascript
  const widoczneZadania =
    filtrKategorii === 'Wszystkie'
      ? zadania
      : zadania.filter((z) => z.kategoria === filtrKategorii);
```

### A3. Lista rozwijana nad komunikatem błędu

Znajdź te dwie linie, które idą po sobie:

```jsx
      </form>

      {blad && <div className="blad">{blad}</div>}
```

Między `</form>` a `{blad && ...}` wklej:

```jsx
      <label className="filtr">
        Kategoria:
        <select value={filtrKategorii} onChange={(e) => setFiltrKategorii(e.target.value)}>
          <option value="Wszystkie">Wszystkie</option>
          <option value="React">React</option>
          <option value="SQLite">SQLite</option>
          <option value="API">API</option>
          <option value="Ogólne">Ogólne</option>
        </select>
      </label>
```

Napis `API` na tej liście jest kategorią zadania, taką samą jak `React`. Styl tej listy jest już w pliku `client/src/index.css`. Nie dopisujesz tam nic.

### A4. Rysowanie przefiltrowanej listy

Znajdź fragment, który zaczyna się od `{ladowanie ? (` i kończy się linią `{zadania.map((zadanie) => (`.

Zaznacz od `{ladowanie ? (` **włącznie** do `{zadania.map((zadanie) => (` **włącznie**. Następna linia w pliku to `<li`. Tej linii `<li` nie usuwaj.

W miejsce zaznaczenia wklej:

```jsx
      {ladowanie ? (
        <p className="info">Ładowanie danych z bazy SQLite...</p>
      ) : zadania.length === 0 ? (
        <p className="info">
          Brak zadań do wyświetlenia (lub nie wykonano jeszcze Zadania 1).
        </p>
      ) : widoczneZadania.length === 0 ? (
        <p className="info">Brak zadań w tej kategorii.</p>
      ) : (
        <ul className="lista">
          {widoczneZadania.map((zadanie) => (
```

Zamknięcie listy, czyli linie `</ul>` oraz nawiasy pod nimi, zostaw bez zmian.

Zapisz plik (**Ctrl + S**).

**Jest dobrze, gdy:**

1. Na stronie, nad listą zadań, jest lista rozwijana z napisem **Wszystkie**.
2. Wybór **API** zostawia na liście tylko zadanie o numerze 4.
3. Pasek na dole nadal pokazuje **Liczba zadań: 4** (albo 5, jeśli nie usunąłeś zadania z lekcji). Liczba na dole nie spada do 1.
4. Po klawiszu **F5** lista rozwijana z powrotem pokazuje **Wszystkie**. Wybrana kategoria nie jest kolumną w bazie. Jest tylko pamięcią strony (`useState`).
5. W pliku `baza.db`, po ponownym otwarciu, nadal są wszystkie wiersze.

---

## Zadanie B, dla chętnych. Kolumna `priorytet`

Priorytet to liczba **1**, **2** albo **3**. Gdy ktoś jej nie poda, zapisuje się **2**.

Plik `server/baza.db` już istnieje. Sama zmiana zdania `CREATE TABLE` nie doda kolumny do tego pliku. Dlatego są dwa kroki: nowa definicja tabeli oraz osobne polecenie `ALTER TABLE` dla pliku, który już masz.

Pliku `server/seed.js` nie zmieniaj. Wstawianie startowych zadań nie podaje priorytetu, więc baza wstawi wartość domyślną `2`.

### B1. Plik `server/db.js`

Znajdź zakończenie definicji tabeli. Ma wyglądać tak:

```sql
    wykonane INTEGER NOT NULL DEFAULT 0,
    utworzono TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
```

Zamień te dwie linie na trzy linie. Przecinek jest na końcu linii z `utworzono`. Na końcu linii z `priorytet` przecinka nie ma.

```sql
    wykonane INTEGER NOT NULL DEFAULT 0,
    utworzono TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    priorytet INTEGER NOT NULL DEFAULT 2
```

Zdanie `CREATE TABLE IF NOT EXISTS` nie przebudowuje tabeli, która już jest w pliku. Dlatego znajdź na końcu pliku linię `export default db;`. Kursor ustaw w pustej linii bezpośrednio nad nią i wklej:

```javascript
const kolumny = db.prepare('PRAGMA table_info(zadania)').all();
const jestPriorytet = kolumny.some((kolumna) => kolumna.name === 'priorytet');
if (!jestPriorytet) {
  db.exec('ALTER TABLE zadania ADD COLUMN priorytet INTEGER NOT NULL DEFAULT 2');
}
```

Zapisz plik. W terminalu z `npm run dev` naciśnij **Ctrl + C**, potem wpisz `npm run dev` jeszcze raz. Program serwera czyta `db.js` przy starcie. Sam zapis pliku nie uruchamia tego kodu.

Zamknij kartę `baza.db` i otwórz plik jeszcze raz. W tabeli `zadania` ostatnia kolumna nazywa się `priorytet`. Stare wiersze mają w niej liczbę `2`.

### B2. Plik `server/server.js`

W pliku są trzy odczyty kolumn z tabeli `zadania`. Każdy ma dostać słowo `priorytet`.

Kliknij w środek kodu w tym pliku, żeby migał kursor, i naciśnij **Ctrl + H**. Otworzą się dwa pola: górne to szukany tekst, dolne to tekst, którym go zastępujesz.

Pierwsza zamiana, jedno wystąpienie. Szukaj:

```text
SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania ORDER BY id DESC
```

Zamień na:

```text
SELECT id, tytul, kategoria, wykonane, utworzono, priorytet FROM zadania ORDER BY id DESC
```

Druga zamiana, **dwa** wystąpienia (odczyt po dopisaniu oraz odczyt po zmianie statusu). Szukaj:

```text
SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania WHERE id = ?
```

Zamień na:

```text
SELECT id, tytul, kategoria, wykonane, utworzono, priorytet FROM zadania WHERE id = ?
```

Po obu zamianach w pliku nie może zostać linia `utworzono FROM zadania` bez słowa `priorytet`.

Potem znajdź linię:

```javascript
  const { tytul, kategoria } = req.body;
```

Zamień ją na:

```javascript
  const { tytul, kategoria, priorytet } = req.body;
```

Znajdź linie, które tworzą `czystaKategoria` (są nad `try {` w funkcji dopisywania). Bezpośrednio pod nimi, a nad `try {`, wklej:

```javascript
  const liczbaPriorytetu = Number(priorytet);
  const priorytetZapisu = [1, 2, 3].includes(liczbaPriorytetu) ? liczbaPriorytetu : 2;
```

Znajdź dopisywanie:

```javascript
    const wynik = db
      .prepare('INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, 0)')
      .run(tytul.trim(), czystaKategoria);
```

Zamień na:

```javascript
    const wynik = db
      .prepare('INSERT INTO zadania (tytul, kategoria, wykonane, priorytet) VALUES (?, ?, 0, ?)')
      .run(tytul.trim(), czystaKategoria, priorytetZapisu);
```

Linii z `czystaKategoria` wyżej w tej funkcji nie ruszaj. Zapisz `server.js` i uruchom ponownie `npm run dev` (najpierw **Ctrl + C**).

### B3. Plik `client/src/App.jsx`

Pod linią `const [kategoria, setKategoria] = useState('React');` dopisz:

```javascript
  const [priorytet, setPriorytet] = useState(2);
```

W kodzie z zadania 2 znajdź:

```javascript
        body: JSON.stringify({ tytul, kategoria })
```

Zamień na:

```javascript
        body: JSON.stringify({ tytul, kategoria, priorytet: Number(priorytet) })
```

Znajdź linię `setTytul('');` w tej samej funkcji. Bezpośrednio pod nią dopisz:

```javascript
      setPriorytet(2);
```

W formularzu znajdź listę kategorii. Kończy się linią `</select>`, a następny element to przycisk **Dodaj**. Między tym `</select>` a przyciskiem wklej:

```jsx
        <select value={priorytet} onChange={(e) => setPriorytet(Number(e.target.value))}>
          <option value={1}>Priorytet 1</option>
          <option value={2}>Priorytet 2</option>
          <option value={3}>Priorytet 3</option>
        </select>
```

W rysowaniu jednego zadania znajdź:

```jsx
                    <span className="znacznik">{zadanie.kategoria}</span>
```

Bezpośrednio pod tą linią dopisz:

```jsx
                    <span>Priorytet: {zadanie.priorytet}</span>
```

Zapisz plik i odśwież stronę klawiszem **F5**.

**Jest dobrze, gdy:**

1. W formularzu są dwie listy: kategoria oraz priorytet. Priorytet na starcie pokazuje **Priorytet 2**.
2. Stare zadania pokazują napis **Priorytet: 2**.
3. Dodajesz zadanie z priorytetem **1**. Po **F5** to zadanie nadal pokazuje **Priorytet: 1**.
4. Po zamknięciu i ponownym otwarciu `baza.db` ten nowy wiersz ma w kolumnie `priorytet` liczbę `1`.
5. Kliknięcie pola wyboru (zadanie 4 z lekcji) nie kasuje priorytetu. Po **F5** priorytet zostaje, bo odczyt po zmianie statusu też zwraca kolumnę `priorytet`.
