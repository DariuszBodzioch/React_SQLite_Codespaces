import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Adres główny portu 3000 nie jest stroną React. Uczeń, który kliknie ten port, ma dostać polecenie, nie „Cannot GET /”.
app.get('/', (req, res) => {
  res.type('html').send(`<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="utf-8">
  <title>To jest serwer, nie strona z listą zadań</title>
</head>
<body style="font-family: system-ui, sans-serif; max-width: 40rem; margin: 2rem auto; line-height: 1.5">
  <h1>To jest program serwera (port 3000)</h1>
  <p>Ten adres nie pokazuje listy zadań. Strona React jest na porcie <strong>5173</strong>.</p>
  <p>W adresie z Codespaces zamień <strong>-3000</strong> na <strong>-5173</strong>. Albo w panelu <strong>Ports</strong> kliknij ikonę kuli ziemskiej w wierszu 5173.</p>
  <p>Sam serwer możesz sprawdzić tutaj: <a href="/api/zadania">/api/zadania</a>. To tekst z zadaniami z pliku bazy.</p>
</body>
</html>`);
});

// 1. GET /api/zadania - pobranie wszystkich zadań z bazy SQLite (od najnowszych)
app.get('/api/zadania', (req, res) => {
  try {
    const zadania = db
      .prepare('SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania ORDER BY id DESC')
      .all();

    res.json(zadania);
  } catch (err) {
    console.error('Błąd GET /api/zadania:', err);
    res.status(500).json({ blad: 'Nie udało się pobrać danych z SQLite.' });
  }
});

// 2. POST /api/zadania - dodanie nowego zadania do bazy SQLite
app.post('/api/zadania', (req, res) => {
  const { tytul, kategoria } = req.body;

  if (!tytul || typeof tytul !== 'string' || tytul.trim().length < 2) {
    return res.status(400).json({
      blad: 'Pole "tytul" jest wymagane i musi mieć minimum 2 znaki.'
    });
  }

  const czystaKategoria =
    typeof kategoria === 'string' && kategoria.trim() !== '' ? kategoria.trim() : 'Ogólne';

  try {
    // Znak zapytania wstawia wartość obok polecenia. Tekst z formularza nie jest doklejany do treści SQL.
    const wynik = db
      .prepare('INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, 0)')
      .run(tytul.trim(), czystaKategoria);

    const noweZadanie = db
      .prepare('SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania WHERE id = ?')
      .get(wynik.lastInsertRowid);

    res.status(201).json(noweZadanie);
  } catch (err) {
    console.error('Błąd POST /api/zadania:', err);
    res.status(500).json({ blad: 'Nie udało się zapisać zadania w SQLite.' });
  }
});

// 3. PATCH /api/zadania/:id - przełączenie statusu wykonania (0 <-> 1)
app.patch('/api/zadania/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ blad: 'Nieprawidłowe ID zadania.' });
  }

  try {
    const wynik = db
      .prepare('UPDATE zadania SET wykonane = CASE WHEN wykonane = 1 THEN 0 ELSE 1 END WHERE id = ?')
      .run(id);

    if (wynik.changes === 0) {
      return res.status(404).json({ blad: 'Nie znaleziono zadania o podanym ID.' });
    }

    const zaktualizowane = db
      .prepare('SELECT id, tytul, kategoria, wykonane, utworzono FROM zadania WHERE id = ?')
      .get(id);

    res.json(zaktualizowane);
  } catch (err) {
    console.error('Błąd PATCH /api/zadania/:id:', err);
    res.status(500).json({ blad: 'Nie udało się zaktualizować zadania.' });
  }
});

// 4. DELETE /api/zadania/:id - usunięcie zadania z bazy SQLite
app.delete('/api/zadania/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ blad: 'Nieprawidłowe ID zadania.' });
  }

  try {
    const wynik = db.prepare('DELETE FROM zadania WHERE id = ?').run(id);

    if (wynik.changes === 0) {
      return res.status(404).json({ blad: 'Nie znaleziono zadania o podanym ID.' });
    }

    res.json({ komunikat: 'Zadanie zostało usunięte.', usunieteId: id });
  } catch (err) {
    console.error('Błąd DELETE /api/zadania/:id:', err);
    res.status(500).json({ blad: 'Nie udało się usunąć zadania.' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[API] Serwer Express + SQLite działa na http://localhost:${PORT}`);
});
