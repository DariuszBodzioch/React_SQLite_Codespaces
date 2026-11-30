import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
const komunikat = `[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: ${liczba}

Baza jest gotowa. Strona React jeszcze nie działa.
Otwórz terminal: menu Terminal, potem New Terminal.
Wpisz polecenie: npm run dev
Gdy pojawi się powiadomienie o porcie 5173, kliknij Open in Browser.
`;

const katalogProjektu = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.writeFileSync(path.join(katalogProjektu, 'STAN_BAZY.txt'), komunikat);
console.log(komunikat.trimEnd());
