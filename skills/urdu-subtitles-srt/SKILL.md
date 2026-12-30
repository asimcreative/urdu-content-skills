---
name: urdu-subtitles-srt
description: Creates and fixes Urdu or Roman Urdu subtitle files (SRT) so they read naturally, keep timing, show right-to-left punctuation on the correct side and fit the platform's line and reading limits, and translates English subtitles into Urdu without breaking sentences across cues. Use when someone needs Urdu subtitles or captions for a video, an Urdu SRT file, has Urdu subtitles with the full stop or question mark on the wrong side, or wants English subtitles translated to Urdu.
license: MIT
---

# Urdu Subtitles and SRT Files

Subtitles are read in a second or two while the picture moves. Urdu adds its own problems: right-to-left text in players built for English, Nastaliq that may not be available in the player, and a verb that comes at the end of the sentence, which clashes with English subtitle splits. This skill produces SRT files that read well and display correctly.

## Inputs to confirm

- The video and its final cut. Subtitling a cut that will still change wastes the timing work.
- Source: a transcript, an English SRT to translate, or audio only.
- Script: Urdu script or Roman Urdu. Roman Urdu shows correctly in every player; Urdu script needs testing on each target.
- Burned-in (part of the picture) or a separate file (soft subtitles). Burned-in text uses any font you choose. Soft subtitles use the player's font, which on many devices is not Nastaliq.
- Target platform. Each platform publishes its own limits for characters per line, lines per cue and reading speed. Look them up for the platform in use rather than using a number from memory.

## SRT basics that cause errors

```text
1
00:00:01,200 --> 00:00:03,800
آپ کا آرڈر تیار ہے۔

2
00:00:04,000 --> 00:00:06,500
کل تک آپ تک پہنچ جائے گا۔
```

- Each cue: a number, a time line with a comma before the milliseconds, one or two text lines, then a blank line.
- Save as UTF-8. Some older players and editors only detect UTF-8 when the file starts with a byte order mark; add one only if a target player needs it.
- Use LF or CRLF consistently; mixed line endings confuse some tools.

## Right-to-left display problems

Players often lay out a cue left to right. In an Urdu line, the full stop or question mark then appears on the left of the first word, and numbers or English words jump around.

- Test the file in the real player first. If punctuation sits on the wrong side, start each Urdu line with a right-to-left mark (U+200F). It is invisible but tells the player the line is right to left.
- Keep English words and numbers out of the start and end of a line where you can; mid-line they cause fewer problems.
- After any fix, check again on each target: the main web player, a phone app, and a TV app if the video will be watched there.

## Writing subtitle text in Urdu

- Subtitles condense speech. Drop fillers ("matlab", "yaani", "na") and repeats, keep meaning.
- Each cue should make sense alone. Split at natural phrase breaks, never between a noun and its postposition (کے لیے) or between a verb and its helper (ہو گیا).
- One sentence per cue where possible; two short lines are better than one long one.
- Use Urdu punctuation ۔ ، ؟ in Urdu script, and the house Roman spelling in Roman Urdu.
- Nastaliq is tall. For burned-in subtitles, give it more line spacing and a solid or shadowed background so dots stay readable.

## Translating English subtitles into Urdu

English sentences often run across two or three cues: "If you want to save time / and avoid mistakes, / follow these three steps." A cue-by-cue translation leaves the Urdu verb stranded in the last cue and the first cues meaningless.

1. Join the cues of one sentence and translate the whole sentence.
2. Split the Urdu at its own phrase breaks into the same number of cues, keeping the original start and end times.
3. If the Urdu needs more reading time, merge two cues rather than squeezing text.

Example: the three cues above become:

```text
وقت بچانے اور غلطیوں سے بچنے کے لیے
ان تین مراحل پر
عمل کریں۔
```

Here the last cue is very short; merging the last two cues reads better. Decide by reading it at full speed with the video.

## Checking the file

This short script reports overlapping or backwards cue times. Run it with Node.js on the SRT file.

```js
import { readFileSync } from 'node:fs';
const toMs = (t) => { const [h, m, s] = t.replace(',', '.').split(':'); return Math.round(((+h * 60 + +m) * 60 + +s) * 1000); };
const cues = readFileSync(process.argv[2], 'utf8').replace(/\r/g, '').trim().split(/\n\n+/);
let last = 0;
for (const cue of cues) {
  const m = cue.match(/(\d\d:\d\d:\d\d,\d{3}) --> (\d\d:\d\d:\d\d,\d{3})/);
  if (!m) { console.log(`No time line in: ${cue.split('\n')[0]}`); continue; }
  const [start, end] = [toMs(m[1]), toMs(m[2])];
  if (end <= start) console.log(`Ends before it starts: ${m[0]}`);
  if (start < last) console.log(`Overlaps the cue before: ${m[0]}`);
  last = end;
}
console.log(`${cues.length} cues checked`);
```

Then watch the whole video with the subtitles on, at normal speed, on at least one target device.

## Delivery

Give the SRT file, a note of the script and any right-to-left marks added, and the list of lines where you shortened speech. Uploading subtitles to a channel or platform is for the user to do, or for you only after a clear OK.
