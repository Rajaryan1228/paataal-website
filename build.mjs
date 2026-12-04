import { createHash } from 'node:crypto';
import { copyFile, cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';
import { company, email, established } from './src/business.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const output = new URL('./dist/', import.meta.url);
const cache = new URL('./node_modules/.cache/paataal/', import.meta.url);
const renderer = new URL('render.cjs', cache);
const title = 'Paataal Disposables | Printing Mill in Kasipur';
const description = `${company} is a printing mill in Kasipur, Uttarakhand, established in ${established}. Explore paper rolls, printed paper and paper disposables.`;
const publicUrl = process.env.SITE_URL ? new URL(process.env.SITE_URL) : null;
if (publicUrl && (publicUrl.protocol !== 'https:' || publicUrl.href !== `${publicUrl.origin}/`)) {
  throw new Error('SITE_URL must be the public HTTPS origin, without a path, query or credentials.');
}
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company,
  email,
  foundingDate: established,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kasipur',
    addressRegion: 'Uttarakhand',
    postalCode: '244712',
    addressCountry: 'IN',
  },
  ...(publicUrl ? { url: publicUrl.href, logo: new URL('assets/logo.jpg', publicUrl).href } : {}),
};
const common = {
  absWorkingDir: root,
  bundle: true,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
};

await Promise.all([
  mkdir(new URL('assets/', output), { recursive: true }),
  mkdir(cache, { recursive: true }),
]);
await Promise.all([
  build({ ...common, entryPoints: ['src/render.jsx'], outfile: fileURLToPath(renderer), platform: 'node' }),
  build({ ...common, entryPoints: ['src/client.jsx'], outfile: 'dist/assets/site.js', format: 'esm', minify: true }),
  cp(new URL('./src/images/', import.meta.url), new URL('assets/', output), { recursive: true }),
  copyFile(new URL('./src/site.css', import.meta.url), new URL('assets/site.css', output)),
]);

const { renderPage } = await import(renderer.href);
async function versionedAsset(name) {
  const file = await readFile(new URL(`assets/${name}`, output));
  const version = createHash('sha256').update(file).digest('hex').slice(0, 12);
  return `/assets/${name}?v=${version}`;
}
const [styleUrl, scriptUrl] = await Promise.all([versionedAsset('site.css'), versionedAsset('site.js')]);
await writeFile(new URL('index.html', output), `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#173C35">
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${company}">
  <meta property="og:locale" content="en_IN">
  ${publicUrl ? `<link rel="canonical" href="${publicUrl.href}">
  <meta property="og:url" content="${publicUrl.href}">
  <meta property="og:image" content="${new URL('assets/mill.jpg', publicUrl).href}">
  <meta property="og:image:alt" content="Paper reel mounted on industrial production machinery">` : ''}
  <script type="application/ld+json">${JSON.stringify(organization).replaceAll('<', '\\u003c')}</script>
  <title>${title}</title>
  <link rel="icon" type="image/jpeg" href="/assets/logo.jpg">
  <link rel="stylesheet" href="${styleUrl}">
  <script type="module" src="${scriptUrl}"></script>
</head>
<body>
  <div id="root">${renderPage()}</div>
</body>
</html>`);
