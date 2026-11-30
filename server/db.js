import Database from 'better-sqlite3';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Plik bazy danych SQLite zapisywany jest obok plików serwera jako server/baza.db
const sciezkaBazy = path.join(__dirname, 'baza.db');
const db = new Database(sciezkaBazy);

// To ustawienie pozwala oglądać plik bazy, gdy serwer jest uruchomiony.
// Po zapisie z aplikacji zamknij kartę pliku baza.db i otwórz ją ponownie.
db.pragma('journal_mode = WAL');

// Utworzenie tabeli 'zadania', jeśli jeszcze nie istnieje
db.exec(`
  CREATE TABLE IF NOT EXISTS zadania (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tytul TEXT NOT NULL,
    kategoria TEXT NOT NULL DEFAULT 'Ogólne',
    wykonane INTEGER NOT NULL DEFAULT 0,
    utworzono TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
  );
`);

export default db;
