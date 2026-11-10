import { Component } from '@angular/core';
import { CotizacionEncabezadoComponent } from './sections/encabezado/encabezado.component';
import { CotizacionSolicitudComponent } from './sections/solicitud/solicitud.component';

@Component({
  selector: 'app-cotizacion',
  imports: [CotizacionEncabezadoComponent, CotizacionSolicitudComponent],
  templateUrl: './cotizacion.component.html',
  styleUrl: './cotizacion.component.css'
})
export class CotizacionComponent { }
