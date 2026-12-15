// Assembles the GitHub Pages site in _site/ from the exported PDFs (export/).
// Run `npm run export` first.
//
//   _site/CV-Aurelien-Leloup-EN.pdf
//   _site/CV-Aurelien-Leloup-FR.pdf
//   _site/index.html      redirects to the English PDF
//   _site/fr/index.html   redirects to the French PDF
//
// GitHub Pages has no server-side redirects, so the index pages redirect in the
// browser (meta refresh + JS) and keep a plain link as a fallback.
import { writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const root  = resolve(__dir, '..');
const site  = resolve(root, '_site');

const EN = 'CV-Aurelien-Leloup-EN.pdf';
const FR = 'CV-Aurelien-Leloup-FR.pdf';

rmSync(site, { recursive: true, force: true });
mkdirSync(resolve(site, 'fr'), { recursive: true });

for (const pdf of [EN, FR]) {
  const src = resolve(root, 'export', pdf);
  if (!existsSync(src)) throw new Error(`export/${pdf} not found: run "npm run export" first`);
  copyFileSync(src, resolve(site, pdf));
  console.log('Site PDF ', pdf);
}

const redirect = (lang, target, title, linkText) => `<!DOCTYPE html>
<html lang="${lang}">
  <head>
    <meta charset="UTF-8" />
    <title>${title}</title>
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${target}" />
    <script>location.replace(${JSON.stringify(target)});</script>
  </head>
  <body>
    <p><a href="${target}">${linkText}</a></p>
  </body>
</html>
`;

writeFileSync(resolve(site, 'index.html'),
  redirect('en', EN, 'Aurélien Leloup — Resume', 'Open the resume (PDF)'), 'utf-8');
writeFileSync(resolve(site, 'fr/index.html'),
  redirect('fr', `../${FR}`, 'Aurélien Leloup — CV', 'Ouvrir le CV (PDF)'), 'utf-8');
console.log('Site page index.html → ' + EN);
console.log('Site page fr/index.html → ' + FR);

// Serve files as-is, without Jekyll processing.
writeFileSync(resolve(site, '.nojekyll'), '');
