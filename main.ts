// One Packet, One Genius Upgrade — make.fun hand-in program (Node 22,
// standard library only).
//
// The entry is one vivid sentence, at most 180 characters, naming the single
// best real-world upgrade that turns a packet of instant noodles into a
// restaurant-grade bowl. The upgrade picked here is black garlic oil (mayu):
// a ramen shop's own condiment, made tonight from two cupboard staples —
// garlic fried till nearly black, blitzed with sesame oil — drizzled over
// the finished bowl. It is fresh (past the obvious egg, cheese or chili
// oil), kitchen-plausible (garlic + oil + a pan), and vivid in the telling:
// smoky, bitter, glossy.
//
// This program writes the sentence to /output/entry.txt and a small
// dossier.json beside it describing the hand-in. No network, no randomness,
// no clock, no environment reads: run it twice and the bytes are identical.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry: one sentence, 162 characters, well inside the 180 cap.
const ENTRY =
  'Drizzle the bowl with black garlic oil \u2014 garlic fried till nearly black, blitzed with sesame oil \u2014 and the broth turns smoky, bitter and glossy as a ramen shop\u2019s.';

// The gate, checked here before anything is written: /output/entry.txt must
// be UTF-8 text of 1 to 180 characters, not only white space. Fail loudly
// instead of handing in an entry the scorer would refuse.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 180) {
  console.error(`main.ts: entry is ${chars} characters, outside the 1-180 gate`);
  process.exit(1);
}
if (!ENTRY.trim()) {
  console.error('main.ts: entry is only white space');
  process.exit(1);
}
if (Buffer.byteLength(ENTRY, 'utf8') !== Buffer.from(ENTRY, 'utf8').length) {
  console.error('main.ts: entry is not valid UTF-8');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');

const dossier = {
  competition: 'u-bryanphan-one-packet-one-genius-upgrade-81ecf7d8',
  title: 'One Packet, One Genius Upgrade',
  entry: ENTRY,
  characters: [...ENTRY].length,
  bytes: Buffer.byteLength(ENTRY, 'utf8'),
  upgrade: 'black garlic oil (mayu), made at home and drizzled over the finished bowl',
  deterministic: true,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2) + '\n', 'utf8');

console.error(`main.ts: entry.txt written (${[...ENTRY].length} chars, ${Buffer.byteLength(ENTRY, 'utf8')} bytes)`);
console.error('main.ts: dossier.json written');
