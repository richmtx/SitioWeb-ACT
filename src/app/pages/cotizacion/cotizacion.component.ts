import { Component, signal } from '@angular/core';
import { ArticuloCotizacion } from '../../services/cotizacion.service';
import { CotizacionConfirmacionComponent } from './sections/confirmacion/confirmacion.component';
import { CotizacionEncabezadoComponent } from './sections/encabezado/encabezado.component';
import { CotizacionSolicitudComponent } from './sections/solicitud/solicitud.component';

@Component({
  selector: 'app-cotizacion',
  imports: [CotizacionEncabezadoComponent, CotizacionSolicitudComponent, CotizacionConfirmacionComponent],
  templateUrl: './cotizacion.component.html',
  styleUrl: './cotizacion.component.css'
})
export class CotizacionComponent {
  /** Los equipos que se enviaron; null mientras no hay envío exitoso */
  protected readonly enviados = signal<readonly ArticuloCotizacion[] | null>(null);
}
