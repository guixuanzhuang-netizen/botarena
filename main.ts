// BotArena entry program (Node 22, standard library only).
//
// Hands the entry in: copies the static app under game/ and the renders
// under screenshots/ into the output directory, then writes dossier.json
// with the vendored make.fun game library so the gate can rebuild the
// same dossier byte for byte from the same files.
//
// Locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the sandbox the output directory is /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const entryDir = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// The dossier caps this bounty is gated on: source text at most 160 KiB,
// at most 4 screenshots of at most 256 KiB each.
const caps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
};

function copyTree(name: string): void {
  const from = join(entryDir, name);
  const to = join(outputDir, name);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

if (!existsSync(join(entryDir, 'game', 'index.html'))) {
  throw new Error('BotArena: game/index.html is missing beside main.ts, nothing to hand in');
}

mkdirSync(outputDir, { recursive: true });
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(entryDir, caps);
writeFileSync(join(outputDir, 'dossier.json'), dossier);

console.log(`BotArena: wrote game/, screenshots/ and dossier.json (${dossier.length} bytes) to ${outputDir}`);
