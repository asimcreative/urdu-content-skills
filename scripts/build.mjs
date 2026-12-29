#!/usr/bin/env node
// Builds README.md, index.html, llms.txt and the plugin files from repo.json and skills/. Usage: node scripts/build.mjs [--check]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { author, firstSentence, listSkills, loadRepo, owner, readSkill, root } from './lib.mjs';

const check = process.argv.includes('--check');
const repo = loadRepo();
const version = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version;
const gh = `https://github.com/${owner}/${repo.name}`;
const site = `https://${owner}.github.io/${repo.name}/`;
const skills = listSkills().filter((s) => existsSync(s.file)).map((s) => {
  const { meta, title } = readSkill(s.file);
  return { name: s.name, title: title ?? s.name, description: meta.description, summary: firstSentence(meta.description) };
});
const n = skills.length;
const stale = [];

function write(path, text) {
  const file = join(root, path);
  if (existsSync(file) && readFileSync(file, 'utf8') === text) return;
  stale.push(path);
  if (check) return;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
}
const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cell = (s) => s.replace(/\|/g, '\\|');

const generalFaq = [
  { q: 'What are agent skills?', a: 'An agent skill is a folder with a SKILL.md file: a short description that says when it applies, and instructions for doing one kind of task well. The agent reads the full instructions only when your request matches the description.' },
  { q: 'Which tools can use these skills?', a: 'Any agent that supports the open Agent Skills format, including Claude Code, Codex, Cursor and GitHub Copilot. The files are plain Markdown, so you can also paste one into any chat assistant.' },
  { q: 'Are these skills free for commercial work?', a: 'Yes. The MIT license covers personal, client and commercial use.' },
  { q: 'Can I suggest or fix a skill?', a: `Yes. Open an issue or a pull request at ${gh}. Corrections with a source are the most welcome.` },
];
const faq = [...repo.faq, ...generalFaq];

// Plugin files: the repository is both a marketplace and its single plugin.
const pluginDescription = `${repo.headline[0].toUpperCase()}${repo.headline.slice(1)}. ${n} skills.`;
write('.claude-plugin/plugin.json', json({ name: repo.name, version, description: pluginDescription, author, homepage: site, repository: gh, license: 'MIT', keywords: repo.topics.slice(0, 8) }));
write('.claude-plugin/marketplace.json', json({ name: repo.name, description: pluginDescription, owner: author, plugins: [{ name: repo.name, source: './', description: pluginDescription, category: repo.category ?? 'productivity' }] }));

// README
const notice = repo.notice ? `> **Note:** ${repo.notice}\n\n` : '';
const readme = `# ${repo.title}: ${n} agent skills for ${repo.headline}

**${repo.intro}**

[![CI](${gh}/actions/workflows/ci.yml/badge.svg)](${gh}/actions/workflows/ci.yml) [![Skills: ${n}](https://img.shields.io/badge/skills-${n}-0c6b4e.svg)](#all-${n}-skills) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) [![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**[Browse and search the skills on the website](${site})**

${notice}## Install

Choose skills from a list, for any supported agent (needs Node.js 22 or newer):

\`\`\`bash
npx skills add ${owner}/${repo.name}
\`\`\`

Install one skill by name:

\`\`\`bash
npx skills add ${owner}/${repo.name} --skill ${(repo.tryFirst[0] ?? skills[0]).skill ?? skills[0].name}
\`\`\`

In Claude Code, add the marketplace once, then install the plugin:

\`\`\`text
/plugin marketplace add ${owner}/${repo.name}
/plugin install ${repo.name}@${repo.name}
\`\`\`

To install by hand, copy a folder from \`skills/\` into your agent's skills folder, for example \`.claude/skills/\`.

## All ${n} skills

| Skill | What it does |
| --- | --- |
${skills.map((s) => `| [${s.name}](skills/${s.name}/SKILL.md) | ${cell(s.summary)} |`).join('\n')}

## Good skills to try first

| Your problem | Skill |
| --- | --- |
${repo.tryFirst.map((t) => `| ${cell(t.problem)} | [${t.skill}](skills/${t.skill}/SKILL.md) |`).join('\n')}

## Who it is for

${repo.audience}

## How a skill works

1. The agent sees only the name and description of each installed skill.
2. When your request matches a description, the agent loads the full instructions.
3. The agent follows the steps, checks the result, and tells you what it did and what it could not check.

You can also name a skill yourself: "Use the ${(repo.tryFirst[0] ?? {}).skill ?? skills[0].name} skill."

## What is in each skill

- **A clear trigger:** the situations and the words people use when they need it.
- **The order of work:** what to find out first and what to do next.
- **Known traps:** the mistakes that cause real problems.
- **Proof:** how to check that the result is right.
- **Limits:** what needs your decision or approval, and what the agent must not guess.

## Quality checks

\`npm test\` runs on every change. It checks the format of every skill, every relative link, the syntax of code samples, filler wording and promises that cannot be kept, and how much text any two skills share. It cannot prove that advice fits your situation, so review what your agent does.

## FAQ

${faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}

## See also

- [web-dev-skills](https://github.com/${owner}/web-dev-skills): 410 agent skills for web developers
- [More open-source projects by the author](https://github.com/${owner})

If a skill saved you time, a star helps other people find it.

## License and author

[MIT](LICENSE). Made by [Muhammad Asim Saleem](https://www.asimsaleem.dev), a full-stack developer from Karachi, Pakistan.
`;
write('README.md', readme);

// llms.txt for answer engines
write('llms.txt', `# ${repo.title}

> ${repo.intro}

Source: ${gh}
Website: ${site}
License: MIT
Author: Muhammad Asim Saleem (https://www.asimsaleem.dev)
${repo.notice ? `\nNote: ${repo.notice}\n` : ''}
## Skills

${skills.map((s) => `- [${s.name}](${gh}/blob/main/skills/${s.name}/SKILL.md): ${s.description}`).join('\n')}

## FAQ

${faq.map((f) => `- ${f.q} ${f.a}`).join('\n')}
`);

// Website
const accent = repo.accent ?? '#0c6b4e';
const ld = [
  { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: repo.title, description: repo.intro, codeRepository: gh, url: site, license: 'https://opensource.org/licenses/MIT', programmingLanguage: 'Markdown', keywords: repo.topics.join(', '), author: { '@type': 'Person', name: author.name, url: author.url } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
];
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(repo.title)}: ${n} free agent skills for ${esc(repo.headline)}</title>
<meta name="description" content="${esc(repo.intro)}">
<meta name="keywords" content="${esc(repo.topics.join(', '))}">
<link rel="canonical" href="${site}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(repo.title)}: ${n} free agent skills">
<meta property="og:description" content="${esc(repo.description)}">
<meta property="og:url" content="${site}">
<meta name="twitter:card" content="summary">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='${encodeURIComponent(accent)}'/%3E%3Cpath d='M9 17l5 5 9-12' stroke='white' stroke-width='3.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>
:root{--accent:${accent};--ink:#17202a;--muted:#5b6672;--line:#e3e7eb;--bg:#f6f8f9}
*{box-sizing:border-box}
body{margin:0;font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--ink);background:var(--bg)}
a{color:var(--accent)}
.wrap{padding:0 clamp(16px,4vw,56px)}
header{background:var(--accent);color:#fff;padding:56px 0 48px}
header h1{margin:0 0 12px;font-size:clamp(28px,4vw,46px);line-height:1.15}
header p{margin:0;max-width:900px;font-size:18px;opacity:.95}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:24px}
.btn{display:inline-block;padding:10px 18px;border-radius:8px;background:#fff;color:var(--accent);font-weight:600;text-decoration:none}
.btn.ghost{background:transparent;color:#fff;border:1px solid rgba(255,255,255,.7)}
code{font:14px ui-monospace,SFMono-Regular,Consolas,monospace;background:#eef1f3;padding:2px 6px;border-radius:5px}
pre{background:#17202a;color:#e8eef2;padding:14px 16px;border-radius:8px;overflow:auto}
pre code{background:none;color:inherit;padding:0}
main section{padding:40px 0;border-bottom:1px solid var(--line)}
h2{font-size:26px;margin:0 0 16px}
.note{background:#fff8e6;border:1px solid #f0d58a;padding:12px 16px;border-radius:8px;max-width:1100px}
.install{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px}
.search{width:100%;max-width:520px;padding:12px 14px;font-size:16px;border:1px solid var(--line);border-radius:8px;margin-bottom:20px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}
.card{background:#fff;border:1px solid var(--line);border-radius:10px;padding:18px;display:flex;flex-direction:column}
.card h3{margin:0 0 6px;font-size:18px}
.card .name{font:13px ui-monospace,Consolas,monospace;color:var(--muted);margin-bottom:8px}
.card p{margin:0 0 12px;color:var(--muted);flex:1}
details{background:#fff;border:1px solid var(--line);border-radius:8px;padding:12px 16px;margin-bottom:10px}
summary{font-weight:600;cursor:pointer}
footer{padding:32px 0;color:var(--muted)}
</style>
</head>
<body>
<header><div class="wrap">
<h1>${esc(repo.title)}: ${n} free agent skills for ${esc(repo.headline)}</h1>
<p>${esc(repo.intro)}</p>
<div class="actions"><a class="btn" href="${gh}">View on GitHub</a><a class="btn ghost" href="#skills">Browse the skills</a></div>
</div></header>
<main class="wrap">
${repo.notice ? `<section><p class="note"><strong>Note:</strong> ${esc(repo.notice)}</p></section>\n` : ''}<section>
<h2>Install</h2>
<div class="install">
<div><p>For any agent that supports Agent Skills:</p><pre><code>npx skills add ${owner}/${repo.name}</code></pre></div>
<div><p>In Claude Code:</p><pre><code>/plugin marketplace add ${owner}/${repo.name}
/plugin install ${repo.name}@${repo.name}</code></pre></div>
</div>
</section>
<section id="skills">
<h2>All ${n} skills</h2>
<input class="search" type="search" placeholder="Search the skills" aria-label="Search the skills">
<div class="grid">
${skills.map((s) => `<article class="card" data-text="${esc(`${s.name} ${s.title} ${s.description}`.toLowerCase())}"><h3>${esc(s.title)}</h3><div class="name">${esc(s.name)}</div><p>${esc(s.summary)}</p><a href="${gh}/blob/main/skills/${s.name}/SKILL.md">Read the skill</a></article>`).join('\n')}
</div>
</section>
<section>
<h2>Who it is for</h2>
<p>${esc(repo.audience)}</p>
</section>
<section>
<h2>FAQ</h2>
${faq.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('\n')}
</section>
</main>
<footer class="wrap">MIT license. Made by <a href="https://www.asimsaleem.dev">Muhammad Asim Saleem</a>. More: <a href="https://github.com/${owner}/web-dev-skills">web-dev-skills</a>, <a href="https://github.com/${owner}">all projects</a>.</footer>
<script>
const q=document.querySelector('.search'),cards=[...document.querySelectorAll('.card')];
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();for(const c of cards)c.hidden=v&&!c.dataset.text.includes(v);});
</script>
</body>
</html>
`;
write('index.html', html);

console.log(`${n} skills${stale.length ? `; ${check ? 'out of date' : 'updated'}: ${stale.join(', ')}` : '; everything up to date'}`);
if (check && stale.length) process.exit(1);
