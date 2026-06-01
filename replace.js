import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const files = [
  'src/components/Navigation.tsx',
  'src/components/Hero.tsx',
  'src/components/About.tsx',
  'src/components/News.tsx',
  'src/components/Footer.tsx'
];

files.forEach(file => {
  const p = join(process.cwd(), file);
  let content = readFileSync(p, 'utf8');
  content = content.replace(/blue-/g, 'primary-');
  content = content.replace(/emerald-/g, 'primary-'); // unify accents
  writeFileSync(p, content);
});
