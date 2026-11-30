import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const katalogServera = path.dirname(fileURLToPath(import.meta.url));
const katalogProjektu = path.join(katalogServera, '..');
const plikKomunikatu = path.join(katalogProjektu, 'STAN_BAZY.txt');

function zapiszIWypisz(tekst) {
  fs.writeFileSync(plikKomunikatu, `${tekst}\n`);
  console.log(tekst);
}

const biblioteka = path.join(katalogServera, 'node_modules', 'better-sqlite3');
if (!fs.existsSync(biblioteka)) {
  zapiszIWypisz(`[SQLite] Biblioteki serwera nie są jeszcze zainstalowane.
W terminalu wpisz: npm run setup
Poczekaj, aż w tym samym terminalu pojawi się linia:
[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: 4`);
  process.exit(0);
}

const { default: db } = await import('./db.js');
const liczba = db.prepare('SELECT COUNT(*) AS ile FROM zadania').get().ile;
db.close();

if (liczba === 4) {
  zapiszIWypisz(`[SQLite Seed] Baza server/baza.db gotowa. Liczba zadań startowych: 4

Baza jest gotowa. Strona React jeszcze nie działa.
Otwórz terminal: menu Terminal, potem New Terminal.
Wpisz polecenie: npm run dev
Gdy pojawi się powiadomienie o porcie 5173, kliknij Open in Browser.`);
} else {
  zapiszIWypisz(`[SQLite] Plik server/baza.db jest otwarty. Liczba zadań w tabeli: ${liczba}.
Jeśli z powrotem mają być 4 zadania startowe, w drugim terminalu wpisz: npm run seed
Potem jeszcze raz wpisz: npm run status`);
}
