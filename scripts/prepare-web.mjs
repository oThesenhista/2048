import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, 'www');
const files = [
  'index.html',
  'style.css',
  'mobile.css',
  'game.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'img'
];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const entry of files) {
  const source = join(root, entry);
  if (!existsSync(source)) {
    console.warn(`[prepare-web] Ignorando recurso ausente: ${entry}`);
    continue;
  }
  await cp(source, join(out, entry), { recursive: true });
}

console.log('[prepare-web] Arquivos web preparados em ./www');
