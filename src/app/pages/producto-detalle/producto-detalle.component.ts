import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { CajaCierreComponent } from '../../components/caja-cierre/caja-cierre.component';
import { COLOR_CATEGORIA, Producto } from '../../models/producto';
import { DetalleCabeceraComponent } from './cabecera/cabecera.component';
import { DetalleDescripcionComponent } from './descripcion/descripcion.component';
import { DetalleEspecificacionesComponent } from './especificaciones/especificaciones.component';
import { DetalleGaleriaComponent } from './galeria/galeria.component';
import { DetalleModelosComponent } from './modelos/modelos.component';

@Component({
  selector: 'app-producto-detalle',
  imports: [
    RouterLink, CajaCierreComponent, DetalleGaleriaComponent, DetalleCabeceraComponent,
    DetalleDescripcionComponent, DetalleModelosComponent, DetalleEspecificacionesComponent
  ],
  templateUrl: './producto-detalle.component.html',
  styleUrl: './producto-detalle.component.css'
})
export class ProductoDetalleComponent {
  /* Observable y no snapshot: de un producto a otro el componente se reutiliza.
     productoResolver garantiza que llega un producto (si no, ya mandó a la 404) */
  protected readonly producto = toSignal(
    inject(ActivatedRoute).data.pipe(map(d => d['producto'] as Producto)),
    { requireSync: true });

  protected readonly color = computed(() => COLOR_CATEGORIA[this.producto().categoria]);
}
