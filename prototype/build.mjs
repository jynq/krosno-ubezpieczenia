import { readFileSync, writeFileSync } from 'node:fs';

const read = (name) => readFileSync(new URL(`src/${name}`, import.meta.url), 'utf8');
const mimeTypes = { png: 'image/png', webp: 'image/webp' };

const toDataUri = (name) => {
  const bytes = readFileSync(new URL(`src/img/${name}`, import.meta.url));
  return `data:${mimeTypes[name.split('.').pop()]};base64,${bytes.toString('base64')}`;
};

const html = read('page.html')
  .replace('/*STYLES*/', () => read('styles.css'))
  .replace('/*CONTENT*/', () => read('content.js'))
  .replace('/*SCENE*/', () => read('scene.js'))
  .replace('/*EXTRA*/', () => read('extra.js'))
  .replace('/*APP*/', () => read('app.js'))
  .replace(/\{\{img:([\w.-]+)\}\}/g, (_, name) => toDataUri(name));

writeFileSync(new URL('index.html', import.meta.url), html);
