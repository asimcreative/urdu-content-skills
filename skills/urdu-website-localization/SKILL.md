---
name: urdu-website-localization
description: "Localizes a website or app into Urdu: right-to-left (RTL) layout with lang and dir set, a licensed Urdu web font, translatable strings without word-order and gender bugs, Urdu plural rules, number and date formats, search normalization and a test plan on real phones. Use when someone wants an Urdu version of their site or app, asks how to add RTL Urdu support or an Urdu font to a website, sees broken Urdu layout or fonts, or needs app strings translated into Urdu."
license: MIT
---

# Urdu Website and App Localization (RTL)

An Urdu version of a site is more than translated strings. The layout must run right to left, the font must shape Nastaliq or Naskh properly, sentences built by gluing strings together break on Urdu word order and gender, and search must accept text typed on different keyboards. This skill plans and checks the whole job, from markup to the last test on a phone.

## Scope it with the user

- Which pages and screens, and which stay English? Legal pages usually need a professional translator; mark them separately.
- Urdu script only, or also Roman Urdu? Roman Urdu is left to right and needs no layout change, but it is a separate translation.
- The tech stack and its translation system (gettext, JSON message files, a CMS plugin). Work inside it rather than adding a second system.
- Who approves the translations? A native reader from the audience should sign off before launch.

## Markup and layout

- Set the language and direction on the root: `<html lang="ur" dir="rtl">`. Use `lang="ur"` on any Urdu block inside an English page, with `dir="rtl"`.
- Use CSS logical properties (`margin-inline-start`, `padding-inline-end`, `inset-inline-start`, `text-align: start`) so one stylesheet works both ways. Search the CSS for `left` and `right` and replace them where they mean "start" and "end".
- Mirror direction icons (back and next arrows, progress bars, breadcrumbs). Do not mirror logos, media play buttons, clocks, or images of real things.
- Numbers, phone numbers, prices, codes and URLs stay left to right inside Urdu. Wrap user names and mixed content in `<bdi>` or use `dir="auto"` on fields that may contain either language.
- Form inputs: set `dir="auto"` on free text fields; keep email, phone and URL fields `dir="ltr"`.

## Fonts

- Nastaliq is the style most Pakistani readers expect for body text and headings. Naskh is plainer, clearer at small sizes, and fine for dense UI. Many sites use Nastaliq for content and test whether it stays readable in buttons and menus.
- Without a web font, many phones show Urdu in a default Naskh-like font, so the site looks different on every device. Ship a web font.
- Noto Nastaliq Urdu is released under the SIL Open Font License, which allows web use. Other popular Urdu fonts have their own terms; check the license before embedding any font on a public site.
- Nastaliq is tall and slants down to the left. Give it noticeably more line height than Latin text and tune it by eye; dots and descenders clip in tight boxes, buttons and table cells.
- Nastaliq font files are large. Subset or preload carefully and check page speed after adding it.

## Strings that translate well

- No string concatenation for sentences. "You have " + n + " new messages" cannot be reordered for Urdu, where the verb goes last. Use one message with placeholders.
- Urdu verbs and adjectives agree with gender. A message like "{name} joined" needs a gender select or a neutral rewrite ("{name} شامل ہو گئے" assumes plural or male). Prefer neutral phrasing: "{name} اب گروپ کا حصہ ہیں".
- Plurals: Urdu uses the categories "one" and "other" in the Unicode CLDR data. Use the translation system's plural rules, not `n === 1` checks in code.
- Keep keys and context notes for translators: where the text appears, its maximum length, and what each placeholder holds.
- Leave room. Urdu can run longer than English, and Nastaliq is taller; test the longest strings in the smallest containers.

## Numbers, dates and money

Use the platform's locale functions instead of hand-made formats, then check the output with the user, because locale data changes between versions.

```js
const price = new Intl.NumberFormat('ur-PK', { style: 'currency', currency: 'PKR' }).format(2500);
const urduDigits = new Intl.NumberFormat('ur-PK-u-nu-arabext').format(2500);
const date = new Intl.DateTimeFormat('ur-PK', { dateStyle: 'long' }).format(new Date(2026, 7, 14));
const category = new Intl.PluralRules('ur').select(1);
console.log(price, urduDigits, date, category);
```

Ask whether the user wants Western digits or Urdu digits in the Urdu site; both are common in Pakistan. Pick one and apply it everywhere, including in prices and dates.

## Search, sorting and stored text

- Normalize Urdu input and search queries the same way, mapping Arabic ك and ي to Urdu ک and ی; see the urdu-unicode-cleanup skill.
- Sort Urdu lists with a collator for "ur" (`Intl.Collator('ur')` or the database's Urdu collation) and check a sample of names.
- Store text as UTF-8 throughout, including database columns and exports.

## SEO for the Urdu pages

- Give each language its own URL, and link them with `hreflang` (`ur` or `ur-PK`) on every page, including the English page pointing to the Urdu one.
- Translate titles, meta descriptions and image alt text, not only body text.
- Keep slugs short. Many sites use Latin slugs for Urdu pages because Urdu characters in a URL turn into long percent-encoded strings when shared.

## Test plan before launch

1. A cheap Android phone and an iPhone, in their default browsers, with the web font loading slowly (throttled network).
2. Every page type: home, list, detail, form, checkout, error page, email templates.
3. Longest strings, empty states, error messages and dates.
4. Search with words typed on an Arabic keyboard layout and an Urdu one.
5. A native reader reviews the live staging site, not a spreadsheet of strings.

Changing the live site, translation files in production, or DNS and SEO settings needs the user's OK. Work on a branch or staging copy and hand over the changes for review.
