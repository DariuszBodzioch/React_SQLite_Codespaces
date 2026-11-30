# Zajęcia: React i baza SQLite w GitHub Codespaces (120 minut)

Aplikacja w React pokazuje listę zadań. Zadania leżą w pliku bazy `server/baza.db`. Między stroną a tym plikiem działa gotowy program serwera (plik `server/server.js`). Na lekcji dopisujesz wysyłanie próśb do serwera w pliku `client/src/App.jsx`. Programu serwera nie przepisujesz.

Język zapytań SQL znasz z MariaDB (kwalifikacja INF.03). Różnice, które dziś mają znaczenie, są w pliku `sciaga_mariadb_sqlite.md`.

Nazwy, które zostają w kodzie, bo tak nazywają się przyciski i funkcje:

| Napis w programie | Co oznacza na tych zajęciach |
|---|---|
| `npm run dev` | Jedno polecenie, które uruchamia program serwera i stronę React. |
| `npm run seed` | Kasuje zadania i wstawia ponownie 4 zadania startowe. |
| `fetch` | Funkcja przeglądarki, która prosi serwer o dane. |
| `GET` | Odczyt listy. Nic nie zmienia w bazie. |
| `POST` | Dopisanie nowego wiersza. |
| `PATCH` | Zmiana istniejącego wiersza. U nas: przełączenie „zrobione”. |
| `DELETE` | Usunięcie jednego wiersza. |
| `/api/zadania` | Adres listy zadań na serwerze. Wpisujesz go w `fetch`. |
| port `5173` | Strona React. |
| port `3000` | Program serwera. Z poziomu React na ten port nie wchodzisz bezpośrednio. |

---

## 1. Uruchomienie

React i serwer **nie startują same**. Samo tworzy się środowisko i plik bazy.

1. Otwórz w przeglądarce stronę repozytorium, którą poda nauczyciel.
2. Kliknij zielony przycisk **Code**.
3. Kliknij zakładkę **Codespaces**. Nie klikaj zakładki Local ani zakładki, która pokazuje adres do skopiowania.
4. Kliknij **Create codespace on main**.
5. Gdy edytor się otworzy, pierwszą kartą jest plik `STAN_BAZY.txt`. Na górze tego pliku ma być linia:

```text
[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: 4
```

Ta sama linia pojawia się na dole, w terminalu o nazwie **Stan bazy**. Zwykły pusty terminal jej nie pokazuje: przygotowanie bazy kończy się, zanim ten pusty terminal powstanie.

Jeśli pliku `STAN_BAZY.txt` nie ma: menu **Terminal** → **New Terminal**, wpisz `npm run status` i naciśnij **Enter**. Jeśli komunikat mówi, że biblioteki nie są zainstalowane, wpisz `npm run setup` i poczekaj na tę samą linię w tym terminalu.

6. Otwórz nowy terminal: menu **Terminal** → **New Terminal**. Skrót: klawisz **Ctrl** i klawisz z lewym apostrofem (pod klawiszem Escape).
7. Wpisz dokładnie to polecenie i naciśnij **Enter**:

```bash
npm run dev
```

8. Zostaw ten terminal włączony. Masz zobaczyć obie linie:

```text
[API] Serwer Express + SQLite działa na http://localhost:3000
```

oraz adres strony:

```text
http://localhost:5173
```

9. W prawym dolnym rogu pojawi się powiadomienie o porcie **5173** z opisem **React (Vite)**. Kliknij **Open in Browser**.
10. Jeśli powiadomienia nie ma: na dole okna, obok napisu Terminal, kliknij **Ports**. W wierszu **5173** kliknij ikonę kuli ziemskiej (**Open in Browser**).
11. Adres strony zawiera `-5173`. Adres z `-3000` otwiera sam program serwera. Napis **Cannot GET /** na tej stronie znaczy właśnie to: kliknięty został port 3000. W adresie zamień `-3000` na `-5173`.

Dalsza praca jest w pliku `karta_pracy_ucznia.md`. Otwórz go z lewego panelu plików.

---

## 2. Dwa adresy do tej samej listy zadań

| Skąd wysyłasz prośbę | Jaki adres wpisujesz | Dlaczego |
|---|---|---|
| Plik `test_api.http`, przycisk **Send Request** | `http://localhost:3000/api/zadania` | Ta prośba idzie z wnętrza Codespace prosto do programu serwera. |
| Funkcja `fetch` w pliku `client/src/App.jsx` | `'/api/zadania'` | Strona działa na porcie 5173. Program Vite przekazuje każdą prośbę zaczynającą się od `/api` do serwera na porcie 3000. |

W `App.jsx` nie wpisuj `http://localhost:3000`. Przeglądarka na Twoim komputerze nie widzi tego portu i pokaże błąd połączenia. Adres z portem `3000` zostaw tylko w pliku `test_api.http`.

---

## 3. Podgląd bazy i powrót do danych startowych

**Podgląd.** W lewym panelu plików otwórz folder `server` i kliknij plik `baza.db`. Wtyczka SQLite Viewer pokaże tabelę. Jeśli plik otworzy się jako nieczytelne znaki: kliknij plik prawym przyciskiem, wybierz **Open With…**, potem **SQLite Viewer**. Na górze podglądu wybierz tabelę `zadania`.

**Po każdym zapisie ze strony** zamknij kartę pliku `baza.db` (krzyżyk na karcie) i kliknij ten plik jeszcze raz. Sam podgląd nie dociąga nowych wierszy.

**Powrót do 4 zadań startowych.** Nie zatrzymuj terminala, w którym działa `npm run dev`. W panelu Terminal kliknij ikonę **+** (nowy terminal). W tym nowym terminalu wpisz:

```bash
npm run seed
```

Ostatnia linia ma brzmieć: `Liczba zadań startowych: 4`. Potem zamknij i otwórz ponownie `baza.db`.

Na stronie zadania są ułożone od największego numeru `id`. Podgląd pliku często pokazuje je od numeru 1. To te same cztery wiersze.

---

## 4. Który plik otwierać

| Plik | Po co |
|---|---|
| `karta_pracy_ucznia.md` | Kolejne kroki na 120 minut. Kod do wklejenia jest tylko tutaj. |
| `karta_pracy_domowej.md` | Po lekcji: filtr kategorii i, dla chętnych, kolumna `priorytet`. |
| `sciaga_mariadb_sqlite.md` | MariaDB obok SQLite oraz które polecenie SQL wykonuje serwer. |
| `teoria.md` | Dlaczego strona nie otwiera pliku bazy sama. |
| `server/server.js` | Gotowy serwer. Na lekcji tylko go czytasz. |
| `server/baza.db` | Plik bazy. Otwierasz go podglądem tabeli. |
| `client/src/App.jsx` | Tu wklejasz kod z karty pracy. |
| `test_api.http` | Jedna próbna prośba o listę zadań. Na lekcji tylko punkt 1. |

Folder `_dla_nauczyciela` nie jest w repozytorium dla klasy.

---

## 5. Koniec pracy

1. Kliknij terminal, w którym działa `npm run dev`.
2. Naciśnij **Ctrl + C**. Ma wrócić znak zachęty (linia kończąca się na `$`).
3. Lewy dolny róg okna: przycisk **Codespaces**.
4. Kliknij **Stop Current Codespace**.

Środowisko wyłączone nie zużywa darmowych godzin konta GitHub.
