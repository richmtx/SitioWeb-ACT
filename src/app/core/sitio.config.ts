/** Dominio definitivo del sitio, sin barra al final. Única fuente para las direcciones
    absolutas: og:url, el canónico y el sitemap (tools/sitemap.mjs lee esta línea).
    Las únicas copias a mano son las que no pueden importarla: og:image en src/index.html
    y la línea Sitemap de public/robots.txt */
export const URL_SITIO = 'https://act-tdt.com';
