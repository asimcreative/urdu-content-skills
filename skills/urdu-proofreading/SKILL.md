---
name: urdu-proofreading
description: "Proofreads Urdu script text like a careful editor: gender and verb agreement, the \"ne\" construction, spelling, hamza, ہ and ھ, spacing and Urdu punctuation, and returns a table of changes with reasons instead of a silent rewrite. Use when someone asks to check, correct or proofread Urdu, wants an Urdu grammar check of an article, post, banner or translation before it goes out, or asks \"is my Urdu correct\"."
license: MIT
---

# Urdu Proofreading and Grammar Check

Most errors in published Urdu are not rare words. They are agreement slips, Punjabi or English patterns carried into Urdu, uncertain spellings with hamza, and keyboard problems. A good proofread finds these, fixes them with the lightest touch, and explains each change so the writer learns. It does not rewrite the writer's style.

## Agree the scope first

- **Light or full?** A light proofread fixes errors only. A full edit also improves clarity and flow. Ask which one, and do the lighter one if unsure.
- **House style.** Ask for any style rules: لیے or لئے, انھوں or انہوں, digits, how English words are written. If there are none, follow the text's own majority and keep it consistent.
- **Reader and register.** A news piece, a sales post and a wedding card need different correctness. Spoken forms are fine in a casual caption.
- **Format.** If the text is inside an image, a PDF or a design file, you can only report changes; the designer applies them.

## Pass one: meaning and facts

Read the whole text before marking anything. Note sentences that can be read two ways, numbers that do not add up, names spelled two ways, and dates. Flag these as questions; do not "correct" a fact you cannot check.

## Pass two: grammar

**Gender agreement.** Verbs, adjectives and ka, ki, ke agree with the noun's gender. Nouns that writers often get wrong:

| Noun | Gender | Correct pattern |
| --- | --- | --- |
| کتاب | feminine | میری کتاب اچھی ہے |
| بات | feminine | یہ بات صحیح ہے |
| خبر | feminine | خبر آئی |
| ترقی | feminine | ملک کی ترقی ہوئی |
| مسئلہ | masculine | مسئلہ حل ہو گیا |
| سوال | masculine | سوال پوچھا گیا |
| پانی | masculine | پانی ٹھنڈا ہے |
| دہی | masculine in standard Urdu | دہی کھٹا ہے |

**The "ne" construction.** With a transitive verb in the perfective, the subject takes نے and the verb agrees with the object: میں نے روٹی کھائی (روٹی is feminine), میں نے کھانا کھایا. If the object has کو, the verb falls back to masculine singular: میں نے لڑکی کو دیکھا.

**Patterns carried in from other languages.**

| Seen | Standard | Note |
| --- | --- | --- |
| میں نے جانا ہے | مجھے جانا ہے | obligation takes کو, not نے |
| آپ کیسے ہو | آپ کیسے ہیں | آپ takes the plural ہیں |
| تم کیسے ہیں | تم کیسے ہو | تم takes ہو |
| اس نے بولا کہ | اس نے کہا کہ | common in speech; written Urdu reports speech with کہنا |
| سب سے بہترین | بہترین | بہترین is already a superlative |

**Word order.** Urdu is subject, object, verb. English-order sentences ("ہم دیتے ہیں آپ کو بہترین سروس") read as translated. Move the verb to the end unless the writer wants that effect on purpose.

## Pass three: spelling and typing

- **Hamza words.** مسئلہ (not مسلہ), فائدہ (not فایدہ), جائزہ, گئے and گئی (not گیے).
- **Two accepted forms.** لیے and لئے, دیے and دئیے, کیجیے and کیجئے are all seen. Current usage leans toward لیے, دیے and کیے, but both forms appear in respected print. Do not mark one as wrong; make the text consistent.
- **Letters with the same sound.** نظر (sight) and نذر (offering) are different words, as are صحیح and سہی. See the roman-urdu-to-urdu-script skill for the full sets.
- **Silent waw.** خواب، خواہش، خود.
- **Khari zabar.** اعلیٰ، ادنیٰ، تعالیٰ.
- **ہ and ھ.** ھ only for aspirates (کھانا، پھول); ہ for the h sound (پہلے، کہا).
- **Spaces.** Joined letters hide missing spaces. Check verbs with helpers (کر دیا، ہو گیا) and postpositions (کے لیے) are separate words.
- **Unicode.** Arabic ك or ي look right but break search. Run the urdu-unicode-cleanup skill if the text came from a PDF or an Arabic keyboard.

## Pass four: punctuation and layout

- Sentence end ۔, comma ،, question mark ؟. One mark per sentence end, no "۔۔۔۔".
- No space before ۔ ، ؟ and one space after.
- Numbers and English words inside a line should not push punctuation to the wrong side. Check the final layout, not only the text file.

## How to report

Return a table, then the corrected text:

```text
| # | Original | Corrected | Reason |
| 1 | میں نے جانا ہے | مجھے جانا ہے | obligation uses مجھے |
| 2 | مسلہ | مسئلہ | spelling, hamza |
| 3 | آپ کیسے ہو | آپ کیسے ہیں | آپ takes ہیں |
```

Mark each item as error, consistency or suggestion, so the writer can accept errors quickly and decide on the rest. List open questions on facts and names separately.

## Limits

Do not change quotations, poetry, religious text or names without asking. Edit a copy, not the writer's original file, and do not publish or send the corrected version yourself. For legal, medical or official documents, tell the user a qualified Urdu editor should give the final sign-off.
