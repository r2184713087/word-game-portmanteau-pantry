// Hand-in program for the Portmanteau Pantry entry.
//
// What the grader runs. It copies this repository's game/ and screenshots/
// into the output directory and writes dossier.json there, built by the
// kit's own library (vendor/makefun-game.ts, copied unchanged) from the
// copied files, under the same caps the bounty's gate scorer uses — so the
// dossier on disk is byte for byte the one the scorer rebuilds.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output, which is
// how the entry is rehearsed locally. Node 22, standard library only.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's own caps (the dossier house's gate.json): only text_max_bytes
// shapes the dossier's bytes; the rest only refuse, exactly as the scorer
// would refuse, so a bad entry fails here first instead of at grading.
const GATE_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function handIn() {
  mkdirSync(outputDir, { recursive: true });
  for (const part of ['game', 'screenshots']) {
    cpSync(join(repoRoot, part), join(outputDir, part), { recursive: true });
  }
  const dossier = buildDossier(outputDir, GATE_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(`main.ts: handed in game/ and screenshots/ with dossier.json (${dossier.length} bytes) in ${outputDir}`);
}

try {
  handIn();
} catch (err) {
  // buildDossier refuses an entry it cannot score; say why and fail loudly.
  console.error(`main.ts: no dossier.json written: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
}
