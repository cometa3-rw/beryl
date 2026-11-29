import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build, transform } from 'esbuild';
import { minify } from 'html-minifier-next';
import { assets } from '../src/catalog.js';

const root = new URL('../', import.meta.url);
const source = new URL('src/', root);
const logo = 'BERYL_logo_animated.svg';
const revision = (contents) => createHash('sha256').update(contents).digest('hex').slice(0, 12);
const avatar = await readFile(new URL(assets['ruvy-avatar'].src, root));

const [{ outputFiles }, stylesheet, logoContents] = await Promise.all([
  build({
    absWorkingDir: fileURLToPath(root),
    entryPoints: ['src/main.js'],
    bundle: true,
    minify: true,
    format: 'esm',
    target: 'es2022',
    define: { BERYL_RUVY_REVISION: JSON.stringify(revision(avatar)) },
    write: false,
  }),
  readFile(new URL('style.css', source), 'utf8'),
  readFile(new URL(logo, root)),
]);
const bundle = outputFiles[0].contents;
const { code: css } = await transform(stylesheet, { loader: 'css', minify: true });

const publicAssets = { 'main.js': bundle, 'style.css': css, [logo]: logoContents };
const assetUrls = Object.entries(publicAssets).map(([name, contents]) => {
  return [`"./${name}"`, `"./${name}?v=${revision(contents)}"`];
});

const pages = await Promise.all(['index.html', 'notice.html'].map(async (name) => {
  let html = await readFile(new URL(name, source), 'utf8');
  for (const [original, versioned] of assetUrls) html = html.replaceAll(original, versioned);
  const compact = await minify(html, {
    collapseWhitespace: true,
    conservativeCollapse: true,
    removeComments: true,
    removeAttributeQuotes: true,
  });
  return [name, `${compact.trim()}\n`];
}));

const generated = [['main.js', bundle], ['style.css', css], ...pages];
await Promise.all(generated.map(([name, contents]) => writeFile(new URL(name, root), contents)));
for (const [name, contents] of generated) console.log(`Built ${name} (${Buffer.byteLength(contents)} bytes)`);
