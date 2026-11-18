import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
import { PRODUCTOS } from '../../data/productos.data';
import { Producto } from '../../models/producto';

/* Igual que app.routes.server.ts: sin descripción larga no hay detalle, tampoco
   navegando dentro de la app */
const buscar = (ruta: ActivatedRouteSnapshot): Producto | undefined =>
  PRODUCTOS.find(p => p.descripcionLarga && p.slug === ruta.paramMap.get('slug'));

/** Slug inexistente o sin detalle: se muestra la 404 sin cambiar la dirección de la barra */
export const productoResolver: ResolveFn<Producto | RedirectCommand> = ruta => {
  const producto = buscar(ruta);
  if (producto) return producto;
  const router = inject(Router);
  return new RedirectCommand(router.parseUrl('/404'), { skipLocationChange: true });
};

/* Los dos siguientes alimentan title y data.descripcion: TituloStrategy los aplica
   y, como corren antes del render, quedan escritos en el HTML prerenderizado.
   Si el slug no existe, productoResolver ya redirige y su valor no se usa. */
export const tituloProductoResolver: ResolveFn<string> = ruta => {
  const p = buscar(ruta);
  return p ? `${p.marca} ${p.modelo} — ACT` : '';
};

export const descripcionProductoResolver: ResolveFn<string> = ruta => buscar(ruta)?.descripcion ?? '';
