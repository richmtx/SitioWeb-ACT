import { Component, output } from '@angular/core';
import { ArticuloCotizacion } from '../../../../services/cotizacion.service';
import { CotizacionListaComponent } from './lista/lista.component';
import { CotizacionDatosComponent } from './datos/datos.component';

/** Solo arma las dos columnas. Cada columna es su propio componente para que
    ningún CSS pase del presupuesto de 4 kB */
@Component({
  selector: 'app-cotizacion-solicitud',
  imports: [CotizacionListaComponent, CotizacionDatosComponent],
  templateUrl: './solicitud.component.html',
  styleUrl: './solicitud.component.css'
})
export class CotizacionSolicitudComponent {
  /** Pasa a la página el aviso del formulario: la confirmación ocupa la página entera */
  readonly enviada = output<readonly ArticuloCotizacion[]>();
}
