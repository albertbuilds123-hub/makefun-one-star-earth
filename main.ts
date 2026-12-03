// Entry for make.fun's "One-Star Earth: An Alien's Verdict" bounty
// (u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1), Node 22,
// standard library only.
//
// The task: a one-star review of planet Earth as filed by a disappointed
// alien tourist, no more than two sentences. It has to sound like a real
// traveller's complaint, turning human life into strange amenities,
// customs and transport, and land one specific grievance before
// delivering its verdict. The judge ranks entries on how convincing,
// specific and funny the alien voice is.
//
// The review below follows the form of a real one-star review: the
// advertised promise ("a blue paradise"), the arrival, the specific
// grievance — the locals fighting over the thermostat and charging rent
// for the view, two very human absurdities seen through alien eyes — and
// then the verdict, one star, would not rebook. Two sentences, the alien
// voice held all the way through, and the complaint is specific rather
// than a generic "humans are weird".
//
// The program writes the text to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 250 characters, not only whitespace)
// and the brief's sentence cap (no more than two sentences). Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The review itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the review.
const REVIEW =
  'Advertised as a blue paradise — arrived to find the locals fighting over the thermostat and charging rent for the view. One star, would not rebook.';

const MAX_CHARS = 250;
const MAX_SENTENCES = 2;

function main(): void {
  const sentences = REVIEW.split(/[.!?]+/).filter((s) => s.trim().length > 0).length;
  const problems: string[] = [];
  if (REVIEW.trim().length === 0) problems.push('empty: the review is only whitespace');
  if (REVIEW.length > MAX_CHARS) {
    problems.push(`too long: the review is ${REVIEW.length} chars (max ${MAX_CHARS})`);
  }
  if (sentences > MAX_SENTENCES) {
    problems.push(`too many sentences: the review has ${sentences} (max ${MAX_SENTENCES})`);
  }
  if (problems.length > 0) {
    for (const p of problems) console.error(p);
    process.exitCode = 1;
    return;
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), REVIEW + '\n', 'utf8');
  console.log(`wrote ${join(outDir, 'entry.txt')} (${REVIEW.length} chars, ${sentences} sentences)`);
}

main();
