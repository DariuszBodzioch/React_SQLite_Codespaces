import db from './db.js';

const przykladoweZadania = [
  { tytul: 'Sprawdzić zawartość pliku server/baza.db w SQLite Viewer', kategoria: 'SQLite', wykonane: 1 },
  { tytul: 'Pobrać listę zadań w React za pomocą useEffect i fetch', kategoria: 'React', wykonane: 0 },
  { tytul: 'Dodać obsługę formularza (żądanie POST)', kategoria: 'React', wykonane: 0 },
  { tytul: 'Zaimplementować usuwanie rekordu (żądanie DELETE)', kategoria: 'API', wykonane: 0 }
];

// Wyczyszczenie tabeli i zresetowanie licznika AUTOINCREMENT
const resetujIZasil = db.transaction(() => {
  db.prepare('DELETE FROM zadania').run();
  db.prepare("DELETE FROM sqlite_sequence WHERE name = 'zadania'").run();

  const insert = db.prepare(
    'INSERT INTO zadania (tytul, kategoria, wykonane) VALUES (?, ?, ?)'
  );

  for (const zadanie of przykladoweZadania) {
    insert.run(zadanie.tytul, zadanie.kategoria, zadanie.wykonane);
  }
});

resetujIZasil();

const liczba = db.prepare('SELECT COUNT(*) AS ile FROM zadania').get().ile;
console.log(`[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: ${liczba}`);
