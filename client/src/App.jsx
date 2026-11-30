import { useEffect, useState } from 'react';

function App() {
  const [zadania, setZadania] = useState([]);
  const [tytul, setTytul] = useState('');
  const [kategoria, setKategoria] = useState('React');
  const [ladowanie, setLadowanie] = useState(false);
  const [blad, setBlad] = useState('');

  // =========================================================================
  // ZADANIE 1 (GET): Pobranie zadań z bazy SQLite po zamontowaniu komponentu
  // =========================================================================
  useEffect(() => {
    async function pobierzZadania() {
      setLadowanie(true);
      setBlad('');
      try {
        // TODO (Zadanie 1) — usuń ten komentarz i wklej kod z karta_pracy_ucznia.md:
        // 1. const res = await fetch('/api/zadania')
        // 2. Jeśli !res.ok, rzuć Error('Błąd serwera podczas pobierania danych')
        // 3. const dane = await res.json(); setZadania(dane)
      } catch (err) {
        setBlad(err.message || 'Nie udało się pobrać zadań.');
      } finally {
        setLadowanie(false);
      }
    }

    pobierzZadania();
  }, []);

  // =========================================================================
  // ZADANIE 2 (POST): Dodanie nowego zadania z formularza do bazy SQLite
  // =========================================================================
  async function obsluzDodawanie(e) {
    e.preventDefault();
    if (tytul.trim().length < 2) {
      setBlad('Wpisz treść zadania (minimum 2 znaki).');
      return;
    }

    setBlad('');
    try {
      // TODO (Zadanie 2) — usuń ten komentarz i wklej kod z karta_pracy_ucznia.md:
      // 1. POST '/api/zadania', nagłówek 'Content-Type': 'application/json',
      //    body: JSON.stringify({ tytul, kategoria })
      // 2. Jeśli !res.ok, rzuć Error(info.blad || 'Nie udało się dodać zadania')
      // 3. setZadania((poprzednie) => [noweZadanie, ...poprzednie])
      // 4. setTytul('')
    } catch (err) {
      setBlad(err.message || 'Błąd podczas zapisywania zadania.');
    }
  }

  // =========================================================================
  // ZADANIE 3 (DELETE): Usunięcie zadania z bazy SQLite po ID
  // =========================================================================
  async function usunZadanie(id) {
    setBlad('');
    try {
      // TODO (Zadanie 3) — usuń ten komentarz i wklej kod z karta_pracy_ucznia.md:
      // 1. DELETE `/api/zadania/${id}`
      // 2. Jeśli !res.ok, rzuć Error('Nie udało się usunąć zadania')
      // 3. setZadania((poprzednie) => poprzednie.filter((z) => z.id !== id))
    } catch (err) {
      setBlad(err.message || 'Błąd podczas usuwania zadania.');
    }
  }

  // =========================================================================
  // ZADANIE 4 (PATCH): Przełączenie statusu wykonania
  // =========================================================================
  async function przelaczStatus(id) {
    setBlad('');
    try {
      // TODO (Zadanie 4) — usuń ten komentarz i wklej kod z karta_pracy_ucznia.md:
      // 1. PATCH `/api/zadania/${id}`
      // 2. Jeśli !res.ok, rzuć Error('Nie udało się zaktualizować statusu')
      // 3. const zaktualizowane = await res.json()
      // 4. setZadania((poprzednie) => poprzednie.map((z) => (z.id === id ? zaktualizowane : z)))
    } catch (err) {
      setBlad(err.message || 'Błąd podczas aktualizacji statusu.');
    }
  }

  return (
    <div className="kontener">
      <header>
        <h1>Lista zadań — React + SQLite</h1>
        <p className="podtytul">
          Dane są zapisywane na stałe w pliku <code>server/baza.db</code>. Strona prosi o nie program serwera.
        </p>
      </header>

      <form className="formularz" onSubmit={obsluzDodawanie}>
        <input
          type="text"
          placeholder="Nowe zadanie do wykonania..."
          value={tytul}
          onChange={(e) => setTytul(e.target.value)}
        />
        <select value={kategoria} onChange={(e) => setKategoria(e.target.value)}>
          <option value="React">React</option>
          <option value="SQLite">SQLite</option>
          <option value="API">API</option>
          <option value="Ogólne">Ogólne</option>
        </select>
        <button type="submit">Dodaj</button>
      </form>

      {blad && <div className="blad">{blad}</div>}

      {ladowanie ? (
        <p className="info">Ładowanie danych z bazy SQLite...</p>
      ) : zadania.length === 0 ? (
        <p className="info">
          Brak zadań do wyświetlenia (lub nie wykonano jeszcze Zadania 1).
        </p>
      ) : (
        <ul className="lista">
          {zadania.map((zadanie) => (
            <li
              key={zadanie.id}
              className={`element ${zadanie.wykonane === 1 ? 'wykonane' : ''}`}
            >
              <div className="lewa">
                <input
                  type="checkbox"
                  checked={zadanie.wykonane === 1}
                  onChange={() => przelaczStatus(zadanie.id)}
                  title="Zmień status wykonania"
                />
                <div className="tekst-zadania">
                  <span className="tytul">{zadanie.tytul}</span>
                  <div className="meta">
                    <span className="znacznik">{zadanie.kategoria}</span>
                    <span>ID: {zadanie.id}</span>
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn-usun"
                onClick={() => usunZadanie(zadanie.id)}
              >
                Usuń
              </button>
            </li>
          ))}
        </ul>
      )}

      <footer>
        <span>Liczba zadań: {zadania.length}</span>
        <span>Ukończone: {zadania.filter((z) => z.wykonane === 1).length}</span>
      </footer>
    </div>
  );
}

export default App;
