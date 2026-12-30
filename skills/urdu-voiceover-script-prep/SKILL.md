---
name: urdu-voiceover-script-prep
description: "Prepares Urdu text for a voice-over artist or a text-to-speech engine so it is read correctly the first time: numbers and prices written as spoken words, fractions like dedh and dhai, diacritics on words that can be misread, English terms handled, pauses marked and a pronunciation sheet. Use when Urdu text to speech (TTS) mispronounces words, prices or numbers, when sending an Urdu voice-over script to a voice artist, or when someone asks to make Urdu text ready for audio, an IVR phone menu or an audiobook."
license: MIT
---

# Urdu Voice-over and Text-to-Speech Script Prep

A script that reads well on paper can still fail in audio. A speech engine sees "Rs 1,500" and may read every digit, picks the wrong word for کیا, and reads an English brand name with an Urdu accent or skips it. A human voice artist does better but still guesses at names and figures. This skill turns a finished script into a reading script that removes the guessing.

## Ask first

- Human voice artist or speech engine? If an engine, which one, and does it accept markup such as SSML? Support for Urdu, diacritics and markup differs between engines, so test with the real one.
- Who is the listener and where: an ad, a phone menu, a training video, an audiobook?
- How should numbers be said: "pandra sau" or "aik hazar paanch sau" for 1,500? Both are correct; regions and brands differ.
- Is any voice a real person's? A synthetic copy of someone's voice needs that person's written consent. Ask whether the platform or the law where it airs requires saying the voice is synthetic.

## Numbers, money and dates

Write them the way the listener should hear them. Urdu has a unique word for every number up to 100, and several of them (انچاس for 49, انسٹھ for 59, ننانوے for 99) are often misread by engines and by rushed readers, so spell them out.

| Written | Reading script | Note |
| --- | --- | --- |
| Rs 1,500 | پندرہ سو روپے | or ایک ہزار پانچ سو روپے, pick one style |
| Rs 2,500 | ڈھائی ہزار روپے | |
| 1.5 kg | ڈیڑھ کلو | |
| 3.5 | ساڑھے تین | ساڑھے is "and a half" from three upward |
| 2.25 | سوا دو | سوا adds a quarter; سوا alone is 1.25 |
| 2.75 | پونے تین | پونے is "a quarter less than" |
| 1,00,000 | ایک لاکھ | Pakistani grouping, 100,000 |
| 14/08 | چودہ اگست | day then month |
| 0300-1234567 (made up) | زیرو تین سو، بارہ چونتیس، پانچ چھ سات | phone numbers in groups; ask for the usual grouping |

Ask the user to confirm every figure in the reading script against the original. A wrong price spoken in an ad is worse than a typo.

## Words a reader can get wrong

- **Same letters, different words.** کیا is "kya" (what) or "kiya" (did); علم is "ilm" (knowledge) or "alam" (flag). Add the diacritic that settles it (کِیا, عِلم) or rewrite the sentence so the meaning is clear. Many engines ignore diacritics, so test, and rewrite if needed.
- **Names.** Write each person, place and brand name in Urdu script as it is said, and add it to the pronunciation sheet.
- **English words.** Decide per word: write it in Urdu script so it is read with an Urdu accent (آرڈر), or keep it in Latin if the engine switches to an English voice for Latin text. Test a line with both before choosing.
- **Abbreviations.** Spell out what should be heard: "COD" as کیش آن ڈیلیوری or "سی او ڈی", "Dr." as ڈاکٹر.
- **Symbols.** %, /, & and - are read inconsistently. Write فیصد, "یا", "اور" instead.

## Pauses and pace

- Use ۔ for a full stop and ، for a short pause. Line breaks between sentences help human readers find their place.
- For engines that support SSML, a break looks like `<break time="500ms"/>`. Only use markup the engine documents.
- Put the key information (price, number, deadline) at the end of its own short sentence, where the voice naturally slows.
- For phone menus, say the action before the key: "آرڈر کی معلومات کے لیے، ایک دبائیں۔"

## Pronunciation sheet for a voice artist

```text
| Word | Urdu | Say it like | Note |
| Bilal (client name) | بلال | Bi-laal | long second a |
| Gulshan-e-Iqbal | گلشنِ اقبال | Gul-shan-e-Iq-baal | izafat "e" is heard |
| qeemat | قیمت | qee-mat | q, not k, as the client asked |
```

Ask the client to decide on q and k, gh and g, and kh and k sounds. Many Pakistani speakers soften ق to ک in daily speech; some brands want the fuller sound.

## Order of work

1. Get the approved script. Do not change wording here, only how it is written for reading.
2. Mark every number, name, English word, abbreviation and symbol.
3. Rewrite them as spoken forms and build the pronunciation sheet.
4. Number the paragraphs so retakes can be requested by number.
5. For an engine, render a test of the hardest lines, listen to all of it, fix the text, and render again.
6. Listen to the final audio against the script, line by line, and list any errors.

## Before release

Spending money on a paid render or a voice artist, and publishing the audio, are the user's decisions. Share the reading script and the test audio first, and get a clear OK before ordering paid work or uploading anything.
