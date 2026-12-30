#!/usr/bin/env node
// Cleans Urdu text to the standard Urdu Unicode letters and reports each kind of change on stderr.
// Usage: node normalize-urdu.mjs <input.txt> [--out=<file>] [--heh] [--digits=keep|urdu|latin] [--punct]
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2);
const input = args.find((a) => !a.startsWith('--'));
const flag = (name) => args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
const value = (name, fallback) => flag(name)?.slice(name.length + 3) || fallback;

if (!input) {
  console.error('Usage: node normalize-urdu.mjs <input.txt> [--out=<file>] [--heh] [--digits=keep|urdu|latin] [--punct]');
  process.exit(1);
}

const counts = {};
function swap(text, rule, pattern, replace) {
  let n = 0;
  const out = text.replace(pattern, (...m) => {
    n++;
    return replace(...m);
  });
  if (n) counts[rule] = (counts[rule] ?? 0) + n;
  return out;
}

// Urdu letters and marks, without digits and punctuation.
const LETTER = 'ء-غف-ْٰ-ۓ';

let text = readFileSync(input, 'utf8');
text = swap(text, 'byte order mark removed', /^﻿/, () => '');
text = swap(text, 'line endings set to LF', /\r\n?/g, () => '\n');

// Presentation forms come from PDF copies and old converters. Word ligatures (U+FDF0 to U+FDFD) are left alone:
// NFKC would expand a sign such as U+FDFA into a whole Arabic phrase. The isolated harakat forms (U+FE70 and up)
// expand to a space plus the mark, so the space is trimmed.
text = swap(text, 'presentation forms turned into normal letters', /[ﭐ-﷏ﹰ-ﻼ]/g, (c) => c.normalize('NFKC').trim());
text = text.normalize('NFC');

text = swap(text, 'Arabic kaf (U+0643) to Urdu kaf (U+06A9)', /ك/g, () => 'ک');
text = swap(text, 'Arabic yeh (U+064A, U+0649) to Urdu yeh (U+06CC)', /[يى]/g, () => 'ی');
if (flag('heh')) text = swap(text, 'Arabic heh (U+0647) to Urdu heh (U+06C1)', /ه/g, () => 'ہ');
text = swap(text, 'tatweel (U+0640) removed', /ـ/g, () => '');

const digits = value('digits', 'keep');
if (digits === 'urdu') {
  text = swap(text, 'Arabic digits to Urdu digits', /[٠-٩]/g, (d) => String.fromCharCode(d.charCodeAt(0) + 0x90));
} else if (digits === 'latin') {
  text = swap(text, 'Urdu and Arabic digits to 0-9', /[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));
}

if (flag('punct')) {
  text = swap(text, 'question mark to ؟', new RegExp(`([${LETTER}]) *\\?`, 'g'), (m, a) => `${a}؟`);
  text = swap(text, 'semicolon to ؛', new RegExp(`([${LETTER}]) *;`, 'g'), (m, a) => `${a}؛`);
  text = swap(text, 'comma to ،', new RegExp(`([${LETTER}]) *,`, 'g'), (m, a) => `${a}،`);
  text = swap(text, 'full stop to ۔', new RegExp(`([${LETTER}]) *\\.(?=\\s|$)`, 'gm'), (m, a) => `${a}۔`);
}

text = swap(text, 'repeated spaces collapsed', / {2,}/g, () => ' ');
text = swap(text, 'spaces at line ends removed', / +$/gm, () => '');
text = swap(text, 'space before Urdu punctuation removed', / +([۔،؟؛])/g, (m, p) => p);
text = text.normalize('NFC');

const out = value('out');
if (out) writeFileSync(out, text);
else process.stdout.write(text);

for (const [rule, n] of Object.entries(counts)) console.error(`${rule}: ${n}`);
const heh = [...new Set(text.match(/\S*ه\S*/g) ?? [])];
if (heh.length) console.error(`Words still using Arabic heh (U+0647), check each by hand: ${heh.slice(0, 40).join(' ')}`);
const ligatures = text.match(/[ﷰ-﷽]/g) ?? [];
const marks = text.match(/[\u200E\u200F\u202A-\u202E\u2066-\u2069]/g) ?? [];
if (marks.length) console.error(`Invisible direction marks left as they are, check whether each is wanted: ${marks.length}`);
const boms = text.match(/\uFEFF/g) ?? [];
if (boms.length) console.error(`Byte order marks inside the text, usually from joined files: ${boms.length}`);
if (ligatures.length) console.error(`Word ligatures left as they are: ${ligatures.length}`);
if (!Object.keys(counts).length) console.error('No changes needed.');
