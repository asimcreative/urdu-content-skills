---
name: roman-urdu-to-urdu-script
description: Converts Roman Urdu to Urdu script by knowing the word, not by mapping letters, so it picks the right letter where several share one sound (س ص ث, ز ذ ض ظ, ت ط, ہ ح) and flags names and words it cannot be sure of. Use when someone needs a Roman Urdu to Urdu converter, asks to write Roman Urdu in Urdu, convert a caption or transcript into Urdu script, turn "aap ka order confirm ho gaya" into Urdu, or fix Urdu typed by sound with wrong letters.
license: MIT
---

# Roman Urdu to Urdu Script Conversion

Roman Urdu records sound. Urdu script records spelling, and many Urdu words come from Arabic and Persian with letters that sound the same but are not interchangeable. "zaroor" must become ضرور, never زرور. A converter that writes by sound produces text a Pakistani reader sees as wrong at once. This skill converts by knowing the word, not by mapping letters.

## Before converting

- Get the full text and its purpose: social caption, image text, subtitle, formal letter. Formal text may need fuller spelling and diacritics; a caption does not.
- Ask how names should be spelled. "Sana" can be ثنا or ثناء, "Sadia" is usually سعدیہ but the person decides, "Saima" is usually صائمہ. Never guess a person's name; list it as a question.
- Ask which digits to use: 0-9 or Urdu digits (۰-۹). Both are common in Pakistan.
- Ask whether English words stay in Latin letters or get written in Urdu ("order" or آرڈر). Mixing both in one line creates direction problems on screen.

## Letters that share a sound

The writer must know the word. These sets cause most errors:

| Sound | Letters | Examples |
| --- | --- | --- |
| s | س ص ث | saal سال, sabr صبر, sabit ثابت |
| z | ز ذ ض ظ | zameen زمین, zikr ذکر, zaroor ضرور, zahir ظاہر |
| t | ت ط | taza تازہ, talib طالب, tareeqa طریقہ |
| h | ہ ح | hamesha ہمیشہ, haal حال, hal (solution) حل |
| a or i at the start | ا ع آ | aur اور, aurat عورت, ilm علم, aam (mango) آم, aam (common) عام |
| k or q | ک ق | kaam کام, qalam قلم, waqt وقت, qeemat قیمت |
| g or gh | گ گھ غ | gaana گانا, ghar گھر, gham غم, ghalat (often typed "galat") غلط |
| kh | کھ خ | khana (food) کھانا, khabar خبر, khush خوش |

Roman writers often type "k" for ق and "g" for غ, so "kabool" is قبول and "galat" is غلط. Read the meaning, not the letters.

## Spelling rules that a sound map gets wrong

- **Two kinds of h.** Use ھ only to make an aspirated consonant: کھ، گھ، پھ، بھ، تھ، ٹھ، جھ، چھ، دھ، ڈھ. Use ہ for a real h sound: ہم، کہاں، پہلے. "pehle" (before) is پہلے, while "phal" (fruit) is پھل. Writing ھم for "hum" is a common error.
- **Final vowels.** A final "e" sound takes ے: ہے، سے، کے. A final "i" takes ی: کی، بھی، ہی.
- **Final -a.** Many native words end in ا: اچھا، کھانا. Many Persian words end in a silent ہ: تازہ، زندہ، پردہ، بندہ. Arabic words ending "-at" keep ت: قیمت، محبت، عزت.
- **Nasal n.** At the end of a word use ں: ہیں، کہاں، میں. Inside a word use the normal ن: سانپ، ہنسنا.
- **Hamza.** گئے، گئی، آئیے، جائیے، فائدہ، مسئلہ. "masla" is مسئلہ, not مسلہ.
- **Silent waw.** خواب، خواہش، خود keep the و even though "khaab" has no w sound.
- **Izafat.** "Wazir-e-Azam" is وزیرِ اعظم. The "-e-" is usually a zer under the last letter. After a word ending in ا or و it is written ئے (دریائے سندھ), and after a silent ہ it is written ۂ (خانۂ کعبہ).
- **Space between words.** Urdu letters join, so a missing space can merge two words visually. Keep "کر دیا" as two words, not کردیا, unless the house style says otherwise.

## Words that need context

Some Roman words map to two Urdu words. Decide from the sentence and flag any you cannot settle:

| Roman | Options |
| --- | --- |
| sahi | صحیح (correct), سہی (in "chalo sahi", all right then) |
| khana | کھانا (food, to eat), خانہ (box, compartment) |
| aam | عام (common), آم (mango) |
| hal | حل (solution), ہل (plough) |
| bal | بال (hair), بل (twist; also the English "bill") |
| kal | کل, same letters for yesterday and tomorrow; no choice needed in script |

## Order of work

1. Split the text into sentences. Fix obvious Roman typos first ("gya" is "gaya").
2. Convert word by word, using meaning for every letter in the sets above.
3. Add Urdu punctuation: ۔ for a full stop, ، for a comma, ؟ for a question mark.
4. Add diacritics (zer, zabar, pesh, tashdeed) only where a reader could misread, such as عِلم (knowledge) against عَلَم (flag). Fully marked text is slow to read.
5. Make a doubts list of names, rare words and any word where you chose between options.
6. Check the result in a real Urdu font. If letters look wrong, see the urdu-unicode-cleanup skill.

## Worked example

Input:

```text
Aap ka order confirm ho gaya hai. Zaroori maloomat ke liye hamein call karein. Shukriya!
```

Output:

```text
آپ کا آرڈر کنفرم ہو گیا ہے۔ ضروری معلومات کے لیے ہمیں کال کریں۔ شکریہ!
```

Notes for the user: English words "order", "confirm" and "call" written in Urdu script as is common in customer text; switch to Latin letters if your style prefers. "ke liye" written کے لیے; some writers use کے لئے, so follow your house style.

## Hand back

Give the converted text, the doubts list, and the choices you made on English words, digits and spellings with two accepted forms. The user, or a native reader they trust, confirms names and doubts before anything is printed or published.
