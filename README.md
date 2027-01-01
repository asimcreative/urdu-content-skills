# Urdu Content Skills: 16 agent skills for writing Urdu content, English to Urdu translation, Roman Urdu spelling and Urdu proofreading

**Urdu Content Skills is a free, open-source collection of 16 agent skills for Urdu content writing and translation: English to Urdu and Urdu to English translation, Roman Urdu to Urdu script, Roman Urdu spelling, Urdu proofreading, social media posts, video and voice-over scripts, product descriptions, customer messages, Urdu subtitles and Urdu website localization. Each skill is a SKILL.md file that tells an agent what to ask first, how to get Urdu spelling, grammar and Unicode right, and what to check before anything goes out. They use the open Agent Skills format, so they work in Claude Code, Codex, Cursor and other agents.**

[![CI](https://github.com/asimcreative/urdu-content-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/asimcreative/urdu-content-skills/actions/workflows/ci.yml) [![Skills: 16](https://img.shields.io/badge/skills-16-0c6b4e.svg)](#all-16-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](https://asimcreative.github.io/urdu-content-skills/)**

If these skills save you time, a ⭐ star on GitHub helps other people find them.

## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

```bash
npx skills add asimcreative/urdu-content-skills
```

Install one skill by name:

```bash
npx skills add asimcreative/urdu-content-skills --skill roman-urdu-style-guide
```

In Claude Code, add the marketplace once, then install the plugin:

```text
/plugin marketplace add asimcreative/urdu-content-skills
/plugin install urdu-content-skills@urdu-content-skills
```

To install by hand, copy a folder from `skills/` into your agent's skills folder, for example `.claude/skills/`.

## All 16 skills

| Skill | What it does |
| --- | --- |
| [english-to-urdu-translation](skills/english-to-urdu-translation/SKILL.md) | Translates English into natural Urdu or Roman Urdu by meaning, not word for word, with a term list, rules on which English words to keep, careful numbers and dates, and a back-translation check of key lines. |
| [roman-urdu-style-guide](skills/roman-urdu-style-guide/SKILL.md) | Builds a Roman Urdu spelling style guide for a brand or project and applies it, so each word is spelled one way everywhere instead of "hai, hy, he" in the same post. |
| [roman-urdu-to-urdu-script](skills/roman-urdu-to-urdu-script/SKILL.md) | Converts Roman Urdu to Urdu script by knowing the word, not by mapping letters, so it picks the right letter where several share one sound (س ص ث, ز ذ ض ظ, ت ط, ہ ح) and flags names and words it cannot be sure of. |
| [urdu-blog-article](skills/urdu-blog-article/SKILL.md) | Plans and writes an original Urdu blog post or article in Urdu script: the questions Pakistani readers really search in English, Roman Urdu and Urdu, an answer-first outline, readable everyday Urdu, sourced facts, an Urdu meta title and description, and a short Latin URL slug. |
| [urdu-customer-message-templates](skills/urdu-customer-message-templates/SKILL.md) | Writes polite, clear customer service message templates in Roman Urdu and Urdu for order confirmation, cash on delivery checks, dispatch, delays, out-of-stock, complaints, returns and payment reminders, with fill-in fields, wording that does not guess the customer's gender, and rules for consent and opt-out. |
| [urdu-poetry-attribution-check](skills/urdu-poetry-attribution-check/SKILL.md) | Checks whether an Urdu sher, ghazal line or poetry quote is really by the poet it is credited to, and whether the wording is correct, using the poet's published collections and reliable poetry archives, then reports confirmed, misquoted, wrongly credited or unverified with the source actually seen. |
| [urdu-product-description](skills/urdu-product-description/SKILL.md) | Writes honest product titles and descriptions in Urdu or Roman Urdu for an online store, marketplace listing or social media shop, built from a fact sheet so size, fabric, care, delivery and return terms are correct and every claim can be proved. |
| [urdu-proofreading](skills/urdu-proofreading/SKILL.md) | Proofreads Urdu script text like a careful editor: gender and verb agreement, the "ne" construction, spelling, hamza, ہ and ھ, spacing and Urdu punctuation, and returns a table of changes with reasons instead of a silent rewrite. |
| [urdu-social-media-posts](skills/urdu-social-media-posts/SKILL.md) | Writes social media posts, captions and status updates in Urdu or Roman Urdu for Pakistani audiences, with a strong first line, one clear action, the right script for the platform, and care around religious and national days. |
| [urdu-subtitles-srt](skills/urdu-subtitles-srt/SKILL.md) | Creates and fixes Urdu or Roman Urdu subtitle files (SRT) so they read naturally, keep timing, show right-to-left punctuation on the correct side and fit the platform's line and reading limits, and translates English subtitles into Urdu without breaking sentences across cues. |
| [urdu-to-english-translation](skills/urdu-to-english-translation/SKILL.md) | Translates Urdu or Roman Urdu into clear English while keeping what is easy to lose: kinship terms, honorifics, dropped subjects, "kal" as yesterday or tomorrow, lakh and crore, and people's own name spellings. |
| [urdu-tone-and-register](skills/urdu-tone-and-register/SKILL.md) | Sets the right Urdu tone and formality for a brand or message: aap, tum or tu, how formal the words are, how much English to mix in, and how to write without guessing the reader's gender. |
| [urdu-unicode-cleanup](skills/urdu-unicode-cleanup/SKILL.md) | Finds and fixes Urdu text that looks right but uses the wrong Unicode letters, such as Arabic ك and ي in place of Urdu ک and ی, PDF presentation forms, stray tatweel and mixed digits, with a small Node.js script, so search, sorting and fonts work. |
| [urdu-video-script](skills/urdu-video-script/SKILL.md) | Writes video scripts in spoken Urdu or Roman Urdu for short reels and long videos, as a two-column script with what is seen and what is said, a hook in the opening seconds, timed sections and short on-screen text. |
| [urdu-voiceover-script-prep](skills/urdu-voiceover-script-prep/SKILL.md) | Prepares Urdu text for a voice-over artist or a text-to-speech engine so it is read correctly the first time: numbers and prices written as spoken words, fractions like dedh and dhai, diacritics on words that can be misread, English terms handled, pauses marked and a pronunciation sheet. |
| [urdu-website-localization](skills/urdu-website-localization/SKILL.md) | Localizes a website or app into Urdu: right-to-left (RTL) layout with lang and dir set, a licensed Urdu web font, translatable strings without word-order and gender bugs, Urdu plural rules, number and date formats, search normalization and a test plan on real phones. |

## Good skills to try first

| Your problem | Skill |
| --- | --- |
| Our Roman Urdu captions spell the same word three different ways | [roman-urdu-style-guide](skills/roman-urdu-style-guide/SKILL.md) |
| Searching our Urdu site finds nothing, though the word is right there on the page | [urdu-unicode-cleanup](skills/urdu-unicode-cleanup/SKILL.md) |
| Our English text was machine translated and sounds wrong in Urdu | [english-to-urdu-translation](skills/english-to-urdu-translation/SKILL.md) |
| Text to speech reads our Urdu prices and phone numbers wrongly | [urdu-voiceover-script-prep](skills/urdu-voiceover-script-prep/SKILL.md) |
| Is this sher really by Iqbal? We want to print it on a banner | [urdu-poetry-attribution-check](skills/urdu-poetry-attribution-check/SKILL.md) |
| I need ready Urdu replies for order confirmation, delay and complaint messages | [urdu-customer-message-templates](skills/urdu-customer-message-templates/SKILL.md) |

## Who it is for

For Pakistani small businesses, content writers, social media managers, YouTubers, translators, developers building Urdu websites and apps, and anyone who writes for Urdu readers. You get skills that write natural Urdu instead of word-for-word translation, keep Roman Urdu spelling consistent, fix the hidden Arabic letters that break Urdu search, prepare text for voice-over, and check a sher before you credit it to a poet. The agent drafts and checks; you decide what is published or sent.

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the roman-urdu-style-guide skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

`npm test` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

### What is the difference between Urdu script and Roman Urdu?

Urdu script is the right-to-left Perso-Arabic script, usually shown in the Nastaliq style. Roman Urdu is Urdu written in Latin letters, common on phones and social media in Pakistan. These skills handle both and help you choose one per audience and channel.

### How do I convert Roman Urdu to Urdu script correctly?

Convert by word, not by letter: many Urdu sounds have two to four letters (for example س ص ث for s), so "zaroor" must become ضرور and not زرور. The roman-urdu-to-urdu-script skill does this and lists names and doubtful words for a native reader to confirm.

### Is there a standard spelling for Roman Urdu?

No. There is no official Roman Urdu spelling, so people write the same word in several ways. The roman-urdu-style-guide skill helps you choose one spelling per word, write it down as a house style and apply it everywhere.

### Why does Urdu search fail when the word is clearly on the page?

Often the text uses Arabic letters that look like Urdu ones, such as Arabic kaf (U+0643) instead of Urdu kaf (U+06A9), or Arabic yeh instead of Urdu yeh. The urdu-unicode-cleanup skill finds and fixes these and includes a small Node.js script.

### Which font should I use for Urdu on a website?

Most Pakistani readers expect Nastaliq for body text and headings, while Naskh is clearer at small sizes. Noto Nastaliq Urdu is released under the SIL Open Font License, which allows web use; check the license of any other font before embedding it.

### Can these skills translate legal or official documents into Urdu?

They can prepare a working draft and a term list, but contracts, court papers, medical instructions and visa documents need a qualified human translator, and often a certified translation. The skills say so and do not submit anything for you.

### What are agent skills?

An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.

### Which tools can use these skills?

Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.

### Are these skills free for commercial work?

Yes. The MIT license covers personal, client and commercial use.

### Can I suggest or fix a skill?

Yes. Open an issue or a pull request at https://github.com/asimcreative/urdu-content-skills. Corrections with a source are the most welcome.

## See also

- [web-dev-skills](https://github.com/asimcreative/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/asimcreative)

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
