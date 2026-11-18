import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTOS } from './data/productos.data';

/* El sitio es estático (outputMode: "static" en angular.json): todo se prerenderiza.
   Angular no puede adivinar los valores de :slug, así que se los damos del arreglo de datos. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'productos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => PRODUCTOS.map(p => ({ slug: p.slug }))
  },
  { path: '**', renderMode: RenderMode.Prerender }
];
