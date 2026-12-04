import { cp, mkdir, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const out = join(root, 'www');

// These files are required by the game entry point or its visual assets.
// Fail early instead of producing an incomplete Android package.
const requiredFiles = [
  'index.html',
  'style.css',
  'mobile.css',
  'game.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'img/block.svg',
  'img/fire.svg',
  'img/snow.svg'
];

for (const relativePath of requiredFiles) {
  try {
    const info = await stat(join(root, relativePath));
    if (!info.isFile()) throw new Error('não é um arquivo');
  } catch {
    throw new Error(`[prepare-web] Recurso obrigatório ausente ou inválido: ${relativePath}`);
  }
}

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

for (const entry of [
  'index.html',
  'style.css',
  'mobile.css',
  'game.js',
  'manifest.json',
  'icon-192.png',
  'icon-512.png',
  'img'
]) {
  await cp(join(root, entry), join(out, entry), { recursive: true });
}

console.log('[prepare-web] Arquivos web preparados em ./www');
