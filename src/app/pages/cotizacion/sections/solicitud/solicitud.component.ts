import { Component } from '@angular/core';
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
export class CotizacionSolicitudComponent { }
