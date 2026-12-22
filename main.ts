// Hand-in program for THE ELEVENTH HOUR, a one-room clock-room escape game.
// It mirrors the repository's playable files into the output folder and then
// asks the kit library to describe them as a dossier.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputRoot = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTreeIntoOutput(folderName: string): void {
  const source = join(repoRoot, folderName);
  if (!existsSync(source)) return;
  mkdirSync(join(outputRoot, folderName), { recursive: true });
  cpSync(source, join(outputRoot, folderName), { recursive: true });
}

mkdirSync(outputRoot, { recursive: true });
copyTreeIntoOutput('game');
copyTreeIntoOutput('screenshots');

/* Caps mirror the gate's limits for this bounty: four screenshots of at
   most 256 KiB each, a bounded game tree, and a 160 KiB dossier text. */
const gateCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierBytes = buildDossier(outputRoot, gateCaps);
  writeFileSync(join(outputRoot, 'dossier.json'), dossierBytes);
  console.log('dossier.json written (' + dossierBytes.length + ' bytes) to ' + outputRoot);
} catch (error) {
  console.error('Could not build the dossier: ' + (error as Error).message);
  process.exit(1);
}
