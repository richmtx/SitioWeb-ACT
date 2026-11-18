import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { NosotrosComponent } from './pages/nosotros/nosotros.component';
import { ProductosComponent } from './pages/productos/productos.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { CotizacionComponent } from './pages/cotizacion/cotizacion.component';
import { NoEncontradoComponent } from './pages/no-encontrado/no-encontrado.component';
import { ProductoDetalleComponent } from './pages/producto-detalle/producto-detalle.component';
import {
    descripcionProductoResolver, productoResolver, tituloProductoResolver
} from './pages/producto-detalle/producto.resolver';

// title y data.descripcion los aplica TituloStrategy (core/titulo.strategy.ts)
export const routes: Routes = [
    {
        path: '',
        component: InicioComponent,
        title: 'Equipo profesional para radio y televisión — ACT',
        data: {
            descripcion: 'Transmisores, cabinas, audio profesional y proyectos llave en mano para radiodifusoras de México. Vendemos, instalamos, reparamos y capacitamos.'
        }
    },
    {
        path: 'servicios',
        component: ServiciosComponent,
        title: 'Instalación, soporte y mantenimiento — ACT',
        data: {
            descripcion: 'Instalamos, integramos y damos mantenimiento a equipo de radio y televisión. Laboratorio propio, servicio 24 × 7 y proyectos llave en mano.'
        }
    },
    {
        path: 'nosotros',
        component: NosotrosComponent,
        title: 'Más de 35 años en radio y televisión — ACT',
        data: {
            descripcion: 'ACT lleva más de 35 años equipando a radiodifusoras y televisoras de México y el extranjero. Conozca cómo trabajamos y a quién le vendemos.'
        }
    },
    {
        path: 'productos',
        component: ProductosComponent,
        title: 'Productos para radio, TV y audio — ACT',
        data: {
            descripcion: 'Transmisores, mezcladoras, micrófonos, cables y equipo de streaming de las marcas que maneja ACT. Arme su solicitud y le enviamos la cotización.'
        }
    },
    {
        // Un HTML por producto: los slug los da app.routes.server.ts
        path: 'productos/:slug',
        component: ProductoDetalleComponent,
        title: tituloProductoResolver,
        resolve: { producto: productoResolver, descripcion: descripcionProductoResolver }
    },
    {
        path: 'contacto',
        component: ContactoComponent,
        title: 'Contacto y ubicación — ACT',
        data: {
            descripcion: 'Teléfonos, correo y ubicación de ACT en Azcapotzalco, Ciudad de México. Servicio técnico 24 × 7 × 365 y atención con cita previa.'
        }
    },
    {
        path: 'cotizacion',
        component: CotizacionComponent,
        title: 'Solicitar cotización — ACT',
        data: {
            descripcion: 'Díganos qué equipo o servicio necesita y uno de nuestros ingenieros le responde con precios y tiempo de entrega.'
        }
    },
    // /404 se prerrenderiza; el comodín atrapa cualquier otra dirección y va siempre al último.
    // Sin descripción a propósito: la estrategia borra la etiqueta.
    { path: '404', component: NoEncontradoComponent, title: 'Página no encontrada — ACT' },
    { path: '**', component: NoEncontradoComponent, title: 'Página no encontrada — ACT' }
];
