import { copyFile, readFile, writeFile } from 'node:fs/promises';

const emptyEnvironment = ['production', 'development', 'test']
  .map(mode => `export const ${mode} = {};\n`).join('');
await writeFile('.open-next/cloudflare/next-env.mjs', emptyEnvironment);

const assets = '.open-next/assets';
const manifest = async name => JSON.parse(await readFile(`.next/${name}-manifest.json`, 'utf8'));
const { routes } = await manifest('prerender');
const { headers, redirects } = await manifest('routes');
const pages = Object.keys(routes).filter(route => !route.startsWith('/_') && route !== '/sitemap.xml');

if (!pages.includes('/') || !pages.includes('/image-compressor') || !pages.includes('/about')) {
  throw new Error('Missing prerendered pages');
}

for (const route of pages) {
  if (!/^\/[a-z0-9-]*$/.test(route) || routes[route].initialRevalidateSeconds !== false) {
    throw new Error(`Unexpected static route ${route}`);
  }
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  await copyFile(`.next/server/app/${file}`, `${assets}/${file}`);
}

await copyFile('.next/server/app/sitemap.xml.body', `${assets}/sitemap.xml`);
const general = headers.find(rule => rule.source === '/:path*');
if (!general?.headers.length) throw new Error('Missing security headers');
const rules = general.headers.map(({ key, value }) => `  ${key}: ${value}`);
await writeFile(`${assets}/_headers`, ['/*', ...rules, ''].join('\n'));

const permanent = redirects.filter(rule => rule.statusCode === 301);
const lines = permanent.map(({ source, destination }) => `${source} ${destination} 301`);
await writeFile(`${assets}/_redirects`, [...lines, ''].join('\n'));
console.log(`Published ${pages.length} static pages and sitemap to Worker assets`);
