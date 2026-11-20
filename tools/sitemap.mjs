// Corre en postbuild, después de ng build. Dos tareas sobre la salida prerenderizada:
//  1. Copia 404/index.html a 404.html en la raíz (la página que sirve el hosting).
//  2. Escribe sitemap.xml recorriendo los index.html que generó el prerenderizado,
//     así cada página nueva (p. ej. un producto) entra sola.
import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const SALIDA = 'dist/sw-act/browser';

// El dominio sale de la constante de Angular para no escribirlo dos veces
const config = await readFile('src/app/core/sitio.config.ts', 'utf8');
const URL_SITIO = config.match(/URL_SITIO\s*=\s*'([^']+)'/)?.[1];
if (!URL_SITIO) {
  throw new Error('No se encontró URL_SITIO en src/app/core/sitio.config.ts');
}

// 1. La 404 en la raíz
await copyFile(join(SALIDA, '404/index.html'), join(SALIDA, '404.html'));

// 2. El sitemap
const archivos = await readdir(SALIDA, { recursive: true });
const rutas = archivos
  .filter(a => a === 'index.html' || a.endsWith(`${sep}index.html`))
  .map(a => relative(SALIDA, join(SALIDA, a, '..')).split(sep).join('/'))
  .filter(r => r !== '404')
  .sort();

// Mismo formato que TituloStrategy.urlAbsoluta: portada con barra, el resto sin ella
const loc = r => (r ? `${URL_SITIO}/${r}` : `${URL_SITIO}/`);
const hoy = new Date().toISOString().slice(0, 10);

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map(r => `  <url>\n    <loc>${loc(r)}</loc>\n    <lastmod>${hoy}</lastmod>\n  </url>`).join('\n')}
</urlset>
`;

await writeFile(join(SALIDA, 'sitemap.xml'), xml);
console.log(`404.html copiado; sitemap.xml con ${rutas.length} direcciones`);
