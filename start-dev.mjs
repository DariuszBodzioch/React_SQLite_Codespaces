import { spawn } from 'node:child_process';

const procesy = [];

function uruchom(nazwa, komenda, argumenty, cwd) {
  const proc = spawn(komenda, argumenty, {
    cwd,
    stdio: 'inherit',
    shell: process.platform === 'win32'
  });

  proc.on('exit', (kod) => {
    if (kod !== null && kod !== 0) {
      console.error(`[${nazwa}] zatrzymany z kodem ${kod}`);
    }
  });

  procesy.push(proc);
  return proc;
}

console.log('Uruchamianie backendu (Express + SQLite) oraz frontendu (React Vite)...');
uruchom('API', 'node', ['server.js'], 'server');
uruchom('REACT', 'npm', ['run', 'dev'], 'client');

function zamknijWszystko() {
  for (const proc of procesy) {
    if (!proc.killed) {
      proc.kill('SIGTERM');
    }
  }
  process.exit(0);
}

process.on('SIGINT', zamknijWszystko);
process.on('SIGTERM', zamknijWszystko);
