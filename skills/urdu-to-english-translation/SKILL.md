---
name: urdu-to-english-translation
description: "Translates Urdu or Roman Urdu into clear English while keeping what is easy to lose: kinship terms, honorifics, dropped subjects, \"kal\" as yesterday or tomorrow, lakh and crore, and people's own name spellings. Use when someone asks to translate Urdu to English, wants an English translation of customer reviews, interviews, voice note transcripts, letters or Urdu news, or asks what an Urdu or Roman Urdu message means in English."
license: MIT
---

# Urdu to English Translation

Urdu packs information into places English does not have: verb endings carry the speaker's gender, one word for "aunt" tells you which side of the family, and a single "kal" means yesterday or tomorrow depending on tense. A translation that ignores these looks fluent and is wrong. This skill reads for those signals, translates for an English reader, and notes what could not be carried over.

## First questions

- **Who reads the English, and why?** A manager reading customer complaints needs a plain summary-level translation. A court, embassy or university needs a certified translation by a qualified translator; say so, and offer only a working draft.
- **How literal?** Ask whether the user wants natural English or a close translation that keeps the Urdu structure, for example for research quotes.
- **What is the source?** Typed Urdu, Roman Urdu chat, a scanned letter, or a speech transcript. Transcripts and scans have errors; mark guesses.

## Reading the source

**Dropped subjects.** Urdu often leaves out "I", "he" or "they". Recover them from the verb ending and the context. When the verb shows gender (گیا, went, male; گئی, female), use it, but do not assume a gender the text does not show.

**Time words that need tense.** کل is yesterday with a past verb and tomorrow with a future verb. پرسوں is the day before yesterday or the day after tomorrow, in the same way. Never translate these from the word alone.

**Kinship terms.** English "aunt" and "uncle" lose which side of the family is meant:

| Urdu | Meaning | English choice |
| --- | --- | --- |
| خالہ | mother's sister | aunt (mother's sister) |
| پھوپھو | father's sister | aunt (father's sister) |
| ماموں | mother's brother | uncle (mother's brother) |
| چچا | father's younger brother | uncle (father's brother) |
| تایا | father's elder brother | uncle (father's elder brother) |

For family, property or legal matters, keep the detail in brackets. In casual text "aunt" alone is fine.

**Honorifics.** صاحب, صاحبہ, جی and جناب show respect. Translate as Mr or Ms where natural, keep "Sahab" in quotes for flavour where the user wants it, or drop "ji" when it only softens the sentence. Do not turn polite Urdu into rude English by stripping all of it.

**Numbers.** Convert lakh and crore and keep the original in brackets the first time: 5 لاکھ is 500,000 (5 lakh), 2 کروڑ is 20 million (2 crore). Check the arithmetic twice; a slip of one zero changes the meaning entirely.

**Idioms.** Give the English meaning, not a literal image, unless the user wants the image. آنکھ کا تارا is "the apple of one's eye". ایک انار سو بیمار is "too many people after one thing". If no English idiom fits, say it plainly.

**Religious and cultural terms.** Keep Eid, zakat, nikah, rukhsati and similar words in transliteration, with a short gloss the first time, rather than forcing a near English word such as "wedding" for both nikah and rukhsati.

**Names.** Spell people's names the way they spell them, for example from an ID card, business card or signature. Do not standardize Muhammad, Mohammad and Muhammed to one form. If the spelling is unknown, give your transliteration and mark it as unconfirmed.

## Poetry and quoted verse

Give a plain prose meaning in brackets, say it is a gloss and not a verse translation, and do not invent the poet's name. If a poet is named in the source, keep the name as given and point to the urdu-poetry-attribution-check skill when attribution matters.

## Order of work

1. Read the whole source. Fix obvious transcription errors only where sure, and mark the rest with [unclear].
2. Translate paragraph by paragraph for meaning. Recover subjects, tenses and family terms as above.
3. Convert numbers and check them.
4. Read the English alone, as the target reader would. Remove Urdu sentence order that makes it stiff.
5. Compare against the source line by line for anything added or dropped: negatives, amounts, names, dates and conditions.

## Hand back

Return the English text, a short list of translator's notes (assumed genders, [unclear] parts, terms kept in Urdu and why), and the name spellings you could not confirm. If the user plans to submit the translation to an official body, repeat that it needs a qualified translator's certification, and do not submit or send it for them.
