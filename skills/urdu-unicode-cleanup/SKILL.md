---
name: urdu-unicode-cleanup
description: Finds and fixes Urdu text that looks right but uses the wrong Unicode letters, such as Arabic ك and ي in place of Urdu ک and ی, PDF presentation forms, stray tatweel and mixed digits, with a small Node.js script, so search, sorting and fonts work. Use when Urdu search finds nothing though the word is on the page, a site shows odd letter shapes, text copied from a PDF or an old Urdu page will not match, or someone asks to normalize Urdu text or fix Urdu typed on an Arabic keyboard.
license: MIT
---

# Urdu Unicode Cleanup: Fix Arabic Kaf, Yeh and PDF Text

Urdu and Arabic share most letters in Unicode, but a few look almost the same and have different code points. Text typed on an Arabic keyboard, copied from a PDF, or converted from an old desktop publishing file often mixes them. The page looks fine to the eye, yet search for پاکستان does not find پاكستان, sorting breaks, and some fonts draw the wrong shapes. This skill finds those problems, fixes the safe ones automatically and lists the rest for a person to check.

## The code points that matter

| Urdu letter | Correct | Look-alike that causes trouble |
| --- | --- | --- |
| kaf ک | U+06A9 | Arabic kaf ك U+0643 |
| choti ye ی | U+06CC | Arabic yeh ي U+064A, alef maksura ى U+0649 |
| choti he (gol he) ہ | U+06C1 | Arabic heh ه U+0647 |
| do-chashmi he ھ | U+06BE | Arabic heh ه U+0647, used by some keyboards for aspirates |
| bari ye ے | U+06D2 | none common, but check it is not ی at word end |
| full stop ۔ | U+06D4 | Latin "." |
| comma ، | U+060C | Latin "," |
| question mark ؟ | U+061F | Latin "?" |
| digits ۰ to ۹ | U+06F0 to U+06F9 | Arabic digits ٠ to ٩, U+0660 to U+0669 |

Urdu, Persian and other languages share the U+06F0 digits. The font and the language tag (lang="ur") decide whether 4, 6 and 7 get their Urdu shapes, so check the result on screen.

## Other problems to look for

- **Presentation forms.** PDF copies often contain shaped letters from U+FB50 to U+FDFF and U+FE70 to U+FEFF instead of normal letters. They break search and line breaking. Convert them to normal letters.
- **Word ligatures.** Signs such as ﷺ (U+FDFA) and the Allah ligature ﷲ (U+FDF2) are whole words in one character. A blind NFKC normalization expands them into long Arabic phrases. Leave them unless the user asks.
- **Tatweel (U+0640).** The stretching stroke used for display. It breaks search. Remove it from body text.
- **Decomposed hamza.** ۂ and ۓ can be stored as one character or as a letter plus U+0654. Normalize to NFC so both forms match.
- **Zero-width characters.** The zero-width non-joiner (U+200C) is sometimes used on purpose in Urdu to stop letters joining. Do not strip it. Report stray right-to-left marks (U+200F) and byte order marks inside the text.
- **Non-Unicode sources.** Files from older Urdu desktop publishing software, such as InPage, are not Unicode at all. They need that program's export or a dedicated converter first; this cleanup runs after that step.
- **Arabic quotations.** Quranic verses and other Arabic passages inside Urdu text must keep Arabic letters. Changing ي to ی there alters the Arabic. Find such passages before running anything and exclude them.

## The helper script

[normalize-urdu.mjs](normalize-urdu.mjs) needs Node.js 20 or newer and no packages. It writes the cleaned text to the `--out` file, or to the screen without it, and prints a count for every kind of change, plus a count of invisible direction marks and stray byte order marks for you to check by hand.

```bash
node normalize-urdu.mjs input.txt --out=clean.txt
node normalize-urdu.mjs input.txt --out=clean.txt --digits=urdu --punct
```

What it does by default: removes a byte order mark, sets LF line endings, turns presentation forms into letters (not word ligatures), applies NFC, maps Arabic kaf and yeh to Urdu, removes tatweel, collapses repeated spaces, removes spaces at line ends and before Urdu punctuation. It never removes the zero-width non-joiner.

Options:

- `--digits=urdu` turns Arabic digits into Urdu digits. `--digits=latin` turns both into 0-9. The default keeps digits as they are, because Western digits inside Urdu text are normal in Pakistan.
- `--punct` turns ? , ; and a sentence-ending . into Urdu marks, but only straight after an Urdu letter, so prices such as 1,500 and links stay intact.
- `--heh` maps every Arabic heh to ہ. Use it only after checking the list of words the script prints. In some sources ه stands for ھ, and mapping "ٹهیک" this way gives ٹہیک instead of ٹھیک.

## Order of work

1. Keep a copy of the original. Never clean the only copy.
2. Run the script without options and read the report. A high count of Arabic kaf or yeh tells you which keyboard or source produced the text.
3. Read the list of words with Arabic heh. For each, decide ہ or ھ from the word (ٹھیک, پھر, کہاں, پہلے). Fix them by hand or, if all are ہ, rerun with `--heh`.
4. Decide digits and punctuation with the user, then rerun with those options.
5. Show the user a sample before and after, in an Urdu font, and confirm.

## For databases and websites

- Clean the stored text once, and also normalize every new input and every search query the same way. Cleaning only the stored data still leaves searches typed on Arabic keyboards failing.
- Back up the table before an update, run the change on a copy first, and get the user's OK before changing live data.
- Compare counts before and after: number of rows, and number of rows containing U+0643 or U+064A, which should reach zero outside Arabic quotations.
- After the fix, test a search with a word typed both ways, and test sorting of a short list of names.

## Done means

The report shows the expected changes, no Arabic kaf or yeh remains outside Arabic passages, every heh word was checked by a person, word ligatures are intact, and the user has approved the sample.
