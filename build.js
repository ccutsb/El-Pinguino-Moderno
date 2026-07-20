#!/usr/bin/env node
/* Build mínimo sin dependencias: envuelve cada página de src/pages con el
   layout compartido (src/layout.html) e inyecta los parciales de src/partials.
   Uso: node build.js
   El resultado son los .html de la raíz, que es lo que sirve GitHub Pages —
   el build se corre en local y se commitea, no hace falta CI. */

const fs = require('fs');
const path = require('path');

const root = __dirname;
const layout = fs.readFileSync(path.join(root, 'src', 'layout.html'), 'utf8');

const partials = {};
for (const file of fs.readdirSync(path.join(root, 'src', 'partials'))) {
  const name = path.basename(file, '.html').toUpperCase();
  partials[name] = fs.readFileSync(path.join(root, 'src', 'partials', file), 'utf8').trim();
}

const PAYHIP_TAG =
  '<script type="text/javascript" src="https://payhip.com/embed-page.js?v=24u68985" defer></script>';

const pagesDir = path.join(root, 'src', 'pages');
for (const file of fs.readdirSync(pagesDir)) {
  const raw = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  const metaMatch = raw.match(/^<!--meta\s+([\s\S]*?)-->/);
  if (!metaMatch) throw new Error(`${file}: falta el bloque <!--meta {...} -->`);
  const meta = JSON.parse(metaMatch[1]);
  const content = raw.slice(metaMatch[0].length).trim();

  let html = layout;
  const replace = (token, value) => {
    html = html.split(token).join(value);
  };

  replace('{{NAV}}', partials.NAV);
  replace('{{FOOTER}}', partials.FOOTER);
  replace('{{CONTENT}}', content);
  replace('{{TITLE}}', meta.title);
  replace('{{DESC}}', meta.desc);
  replace('{{FILE}}', file === 'index.html' ? '' : file);
  replace('{{PAYHIP}}', meta.payhip ? PAYHIP_TAG : '');

  // Estado activo del nav: {{ACTIVE_X}} → clase, {{ARIA_X}} → aria-current
  html = html.split(`{{ACTIVE_${meta.page.toUpperCase()}}}`).join(' is-active');
  html = html.split(`{{ARIA_${meta.page.toUpperCase()}}}`).join(' aria-current="page"');
  html = html.replace(/\{\{ACTIVE_[A-Z]+\}\}/g, '');
  html = html.replace(/\{\{ARIA_[A-Z]+\}\}/g, '');

  fs.writeFileSync(path.join(root, file), html);
  console.log('✓', file);
}
