import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const text = readFileSync('examples/pages/relay-status.page.json', 'utf8');
const output = 'dist/clay-app/browser/clay';
mkdirSync(output, { recursive: true });
writeFileSync(
  output + '/open.json',
  JSON.stringify({
    name: JSON.parse(text).title,
    kind: 'page',
    text,
    theme: 'base',
    mode: 'light',
    sizes: [390, 1024],
  }),
);
