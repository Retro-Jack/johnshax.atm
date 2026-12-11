// Generate the on-screen README.TXT from README.src.txt.
//
// The Atari Portfolio's LCD is 40 columns wide, so lines are filled to 39 and
// fully justified (spaces distributed between words); flowing prose only, with
// a small curated hyphenation dictionary. Headers, the indented PIN examples
// and the numbered list are left untouched, and each paragraph's last line
// stays ragged, as is conventional. Output is CRLF (DOS) so TYPE doesn't
// stair-step.
//
//   node tools/justify-readme.mjs        # writes JOHNSHAX.ATM/README.TXT
//
// No dependencies; plain Node (>=14 for import.meta.url).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, 'README.src.txt');
const OUT = join(HERE, '..', 'JOHNSHAX.ATM', 'README.TXT');
const W = 39;                                  // safe fill width for the 40-col screen

// Syllable break points (char index into the letter core where a hyphen falls),
// 2-before / 3-after. Proper nouns and title words are deliberately absent, so
// Terminator / Judgment / Hollywood / Portfolio / Pascal never break.
const BREAKS = {
  keepsake: [4], 're-creation': [3, 6, 8], 'cash-machine': [5],
  palmtop: [4], computer: [3], genuine: [3, 4], program: [3],
  curious: [4], ordinary: [4], 'pseudo-random': [7], numbers: [3],
  ignored: [4], anything: [3],
};

function parts(token) {
  const m = token.match(/^([^A-Za-z]*)([A-Za-z][A-Za-z-]*)?(.*)$/s);
  return { lead: m[1] || '', core: m[2] || '', trail: m[3] || '' };
}

function hyphenations(token) {
  const { lead, core, trail } = parts(token);
  const idxs = BREAKS[core.toLowerCase()];
  if (!idxs) return [];
  return [...idxs].sort((a, b) => b - a).map((i) => {
    const h = core.slice(0, i);
    return { head: lead + h + (h.endsWith('-') ? '' : '-'), tail: core.slice(i) + trail };
  });
}

function wrap(words) {
  const rows = [];
  let cur = [], len = 0;
  const q = [...words];
  const push = () => { if (cur.length) { rows.push(cur); cur = []; len = 0; } };
  while (q.length) {
    const w = q.shift();
    const space = cur.length ? 1 : 0;
    if (len + space + w.length <= W) { cur.push(w); len += space + w.length; continue; }
    if (cur.length) {
      const room = W - len - 1;
      let placed = false;
      for (const { head, tail } of hyphenations(w)) {
        if (head.length <= room && tail.length <= W) {
          cur.push(head); push(); q.unshift(tail); placed = true; break;
        }
      }
      if (placed) continue;
      push();
    }
    cur.push(w); len = w.length;
  }
  push();
  return rows;
}

function justify(rows) {
  return rows.map((row, i) => {
    if (i === rows.length - 1 || row.length === 1) return row.join(' ');
    const natural = row.reduce((a, w) => a + w.length, 0) + (row.length - 1);
    const extra = W - natural, gaps = row.length - 1;
    let out = '';
    for (let g = 0; g < row.length; g++) {
      out += row[g];
      if (g < gaps) out += ' '.repeat(1 + Math.floor(extra / gaps) + (g < (extra % gaps) ? 1 : 0));
    }
    return out;
  });
}

const lines = readFileSync(SRC, 'latin1').replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
const isRule = (s) => /^[=-]+$/.test(s);
const flow = (s, next) => s.length && !isRule(s) && !/^\s/.test(s) && !(next !== undefined && isRule(next));

const out = [];
let para = [];
const flush = () => { if (para.length) { out.push(...justify(wrap(para.join(' ').split(/\s+/)))); para = []; } };
for (let i = 0; i < lines.length; i++) {
  if (flow(lines[i], lines[i + 1])) para.push(lines[i]);
  else { flush(); out.push(lines[i]); }
}
flush();

const over = out.filter((l) => l.length > W);
if (over.length) { console.error('Lines over width:', over); process.exit(1); }

writeFileSync(OUT, out.join('\r\n') + '\r\n', 'latin1');
console.log(`Wrote ${OUT} (${out.length} lines, max ${Math.max(...out.map((l) => l.length))} cols).`);
