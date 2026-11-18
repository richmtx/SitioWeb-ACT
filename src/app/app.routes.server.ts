import { RenderMode, ServerRoute } from '@angular/ssr';
import { PRODUCTOS } from './data/productos.data';

/* El sitio es estático (outputMode: "static" en angular.json): todo se prerenderiza.
   Angular no puede adivinar los valores de :slug, así que se los damos del arreglo de datos.
   Solo los productos con descripción larga tienen página de detalle. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'productos/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () =>
      PRODUCTOS.filter(p => p.descripcionLarga).map(p => ({ slug: p.slug }))
  },
  { path: '**', renderMode: RenderMode.Prerender }
];
