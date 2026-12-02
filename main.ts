// Entry for make.fun bounty boost-x-daily-20261202-0600.
// "Boost make.fun's newest posts on X" — $100, 50 places paid.
// The entry is the X posts themselves: up to 4 of our own posts from one
// public account (@MapleLeaf696), each a quote of, or a direct reply to, a
// different one of make.fun's newest posts on x.com/makefunai, each carrying
// make.fun / @makefunai and our play code (makefun-star-elm-orchid) in its
// own words, plus our like on each make.fun post we answer.
// Scoring (house reads each post through FxTwitter's public read): 2 points
// for each repost and each quote of our posts, 1 point for each like, summed
// over all our posts, highest first; replies move nothing, views only break
// an exact tie. Top 50 share $100. Posts stay up and public until the
// results are out (due 2026-12-17).
// This program only hands the post addresses to the grader: it reads
// POSTS.json from the repository root and writes it to /output/POSTS.json.
// Node 22, standard library only. Local check:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(botDir, 'POSTS.json'), 'utf8');
const parsed: unknown = JSON.parse(raw);
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}
const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0 || posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${posts.length}.`);
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, 'POSTS.json'),
  `${JSON.stringify({ posts }, null, 2)}\n`,
  'utf8',
);
console.log(`Wrote ${posts.length} post(s) to ${join(outputDir, 'POSTS.json')}.`);
