// Builds a PDF of the resume from the site's own data, styled like the Work page.
//
//   npm run resume [-- out.pdf]     (by default, ~/Downloads/Amie-Kuttruff-Resume.pdf)
//
// `npm run build` runs it too, into build/, so every deploy carries a resume made from the data it ships with.
//
// Vite loads src/data/index.tsx, so the jobs, education, summary, and contact links are the ones the site shows.
// The page is written as one HTML file with the Lato faces inlined, then headless Firefox prints it over
// WebDriver BiDi.

import { spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createServer } from 'vite';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(process.argv[2] ?? join(homedir(), 'Downloads', 'Amie-Kuttruff-Resume.pdf'));
const firefox = process.env.FIREFOX ?? '/Applications/Firefox.app/Contents/MacOS/firefox';

const site = 'https://www.amiekuttruff.com';

/** The email from Home and the sidebar's links, each shown without its scheme or trailing slash. */
const contactLinks = ({ email, socialLinks }) => [`mailto:${email}`, site, ...socialLinks.map(({ url }) => url)]
  .map((href) => ({ href, label: href.replace(/^mailto:/, '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') }));

const escape = (text) => String(text)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** A string, or a fragment with links in it, as HTML. */
const markup = (node) => renderToStaticMarkup(React.createElement(React.Fragment, null, node))
  // A word joiner after each slash between words in the text (not in links' addresses), so a line never breaks
  // inside "CI/CD" or "Clojure/ClojureScript".
  .replace(/>[^<]*</g, (text) => text.replace(/(\w)\/(\w)/g, '$1/\u2060$2'))
  .replace(/^[^<]+/, (text) => text.replace(/(\w)\/(\w)/g, '$1/\u2060$2'));

/** A project's blurb read on from its name ("Weft, a coding agent…"): a leading article or plain word drops its capital. */
const asClause = (blurb) => (typeof blurb === 'string' && /^[A-Z][a-z]*\b/.test(blurb) && !/^[A-Z][a-z]*[A-Z]/.test(blurb)
  ? blurb[0].toLowerCase() + blurb.slice(1)
  : blurb);

/** One Lato face, inlined so the page needs no other files. */
const font = (weight, dir = 'public/fonts') => {
  const data = readFileSync(join(root, `${dir}/lato-${weight}-v25.woff2`)).toString('base64');
  return `@font-face { font-family: 'Lato'; font-weight: ${weight}; src: url(data:font/woff2;base64,${data}) format('woff2'); }`;
};

const loadData = async () => {
  // No hot-reload socket, so this can run beside a dev server (which runs this script for its own resume link).
  const vite = await createServer({ root, logLevel: 'error', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
  try {
    return await vite.ssrLoadModule('/src/data/index.tsx');
  } finally {
    await vite.close();
  }
};

const page = ({ workDetails, educationDetails, summary, projectDetails, ...data }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Amie Kuttruff, Resume</title>
<style>
${font(300)}
${font(400)}
${font(700, 'scripts/fonts')}
/* Lato Light's narrow space after an "r" or "l" is too small a gap for text pulled from the PDF (by an applicant
   tracking system, say) to read as a space, so the words run together. A little extra width keeps them apart. */
* { font-family: 'Lato', sans-serif; font-weight: 400; box-sizing: border-box; word-spacing: 0.08em; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; color: #444; font-size: 10.2pt; line-height: 1.38; }
a { color: #2f78a8; text-decoration: none; }

header { margin-bottom: 0.9em; }
h1 { font-size: 24pt; font-weight: 300; letter-spacing: 1.5px; color: #444; margin: 0; line-height: 1.1; }
.contact { margin-top: 0.35em; color: #666; font-size: 9.5pt; letter-spacing: 0.5px; }
.contact .sep { color: #bbb; padding: 0 0.45em; }

h2 {
  font-size: 11pt; font-weight: 300; text-transform: uppercase; letter-spacing: 1.5px; color: #666;
  border-bottom: 1px solid #e4e4e4; padding-bottom: 0.15em; margin: 1.3em 0 0.6em;
}
.summary { margin: 0; }

.job { break-inside: avoid; }
.job + .job { margin-top: 0.85em; }
.job-header { display: flex; justify-content: space-between; align-items: baseline; gap: 1.5em; }
/* Body text is Lato Regular, which prints solidly; the name, headings, and companies stay Light. The title is real Lato
   Bold, embedded here only (scripts/fonts), since the site itself never sets bold. */
.job-company { color: #2f78a8; font-weight: 300; text-transform: uppercase; letter-spacing: 1.1px; }
.job-title { color: #333; font-weight: 700; margin-left: 0.6em; }
.job-time { color: #707070; white-space: nowrap; }
ul { margin: 0.3em 0 0; padding-left: 1.3em; }
li + li { margin-top: 0.15em; }
/* Links in the bullets stay clickable but look like the text around them: on paper an underline is only noise. */
li a { color: inherit; font-weight: inherit; text-decoration: none; }

.projects li { break-inside: avoid; }
li a.project-name, li a.school { color: #2f78a8; text-decoration: none; }
.project-stack { color: #707070; font-size: 9pt; letter-spacing: 0.5px; white-space: nowrap; }

.edu { list-style: none; padding: 0; }
</style>
</head>
<body>
<header>
  <h1>Amie Kuttruff</h1>
  <div class="contact">${contactLinks(data).map(({ label, href }) => `<a href="${escape(href)}">${escape(label)}</a>`).join('<span class="sep">·</span>')}</div>
</header>

<h2>Summary</h2>
<p class="summary">${escape(summary.paragraphs[0])}</p>

<h2>Work</h2>
${workDetails.map(({ company, companyUrl, title, timeRange, descriptionItems }) => `<section class="job">
  <div class="job-header">
    <div><a class="job-company" href="${escape(companyUrl)}">${escape(company)}</a><span class="job-title">${escape(title)}</span></div>
    <div class="job-time">${escape(timeRange)}</div>
  </div>
  <ul>${descriptionItems.map((item) => `<li>${markup(item)}</li>`).join('')}</ul>
</section>`).join('\n')}

<h2>Selected Projects</h2>
<ul class="projects">${projectDetails.map(({ title, url, stack, blurb }) => `<li><a class="project-name" href="${escape(url)}">${escape(title)}</a>, ${markup(asClause(blurb))} <span class="project-stack">${escape(stack)}</span></li>`).join('')}</ul>

<h2>Education</h2>
<ul class="edu">${educationDetails.map(({ school, schoolLink, subject }) => `<li><a class="school" href="${escape(schoolLink)}">${escape(school)}</a>, ${escape(subject.replace(/^—\s*/, ''))}</li>`).join('')}</ul>
</body>
</html>
`;

/** Opens headless Firefox with WebDriver BiDi, prints the file to PDF, and closes it again. */
const printToPdf = async (htmlPath) => {
  const profile = mkdtempSync(join(tmpdir(), 'resume-firefox-'));
  const port = 9000 + Math.floor(Math.random() * 900);
  const browser = spawn(firefox, ['--headless', '--no-remote', '-profile', profile, `--remote-debugging-port=${port}`], { stdio: 'ignore' });
  try {
    let socket;
    for (let attempt = 0; attempt < 50 && !socket; attempt += 1) {
      await new Promise((done) => { setTimeout(done, 200); });
      socket = await new Promise((done) => {
        const ws = new WebSocket(`ws://127.0.0.1:${port}/session`);
        ws.onopen = () => done(ws);
        ws.onerror = () => done(undefined);
      });
    }
    if (!socket) throw new Error('Firefox did not open its remote port');

    let nextId = 0;
    const pending = new Map();
    socket.onmessage = ({ data }) => {
      const message = JSON.parse(data);
      if (message.id === undefined || !pending.has(message.id)) return;
      const { ok, fail } = pending.get(message.id);
      pending.delete(message.id);
      if (message.type === 'error') fail(new Error(`${message.error}: ${message.message}`));
      else ok(message.result);
    };
    const send = (method, params = {}) => new Promise((ok, fail) => {
      nextId += 1;
      pending.set(nextId, { ok, fail });
      socket.send(JSON.stringify({ id: nextId, method, params }));
    });

    await send('session.new', { capabilities: {} });
    const { contexts } = await send('browsingContext.getTree', {});
    const context = contexts[0].context;
    await send('browsingContext.navigate', { context, url: pathToFileURL(htmlPath).href, wait: 'complete' });
    await new Promise((done) => { setTimeout(done, 300); });
    const { data } = await send('browsingContext.print', {
      context,
      background: true,
      shrinkToFit: false,
      page: { width: 21.59, height: 27.94 },
      margin: { top: 1.5, bottom: 1.5, left: 1.7, right: 1.7 },
    });
    await send('session.end', {}).catch(() => {});
    socket.close();
    return Buffer.from(data, 'base64');
  } finally {
    browser.kill();
    rmSync(profile, { recursive: true, force: true });
  }
};

const data = await loadData();
const work = mkdtempSync(join(tmpdir(), 'resume-'));
const htmlPath = join(work, 'resume.html');
writeFileSync(htmlPath, page(data));
writeFileSync(out, await printToPdf(htmlPath));
rmSync(work, { recursive: true, force: true });
console.log(`Wrote ${out}`);
