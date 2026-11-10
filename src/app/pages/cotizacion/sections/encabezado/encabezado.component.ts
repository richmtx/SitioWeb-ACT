import { Component, inject } from '@angular/core';
import { CotizacionService } from '../../../../services/cotizacion.service';

@Component({
  selector: 'app-cotizacion-encabezado',
  templateUrl: './encabezado.component.html',
  styleUrl: './encabezado.component.css'
})
export class CotizacionEncabezadoComponent {
  protected readonly cotizacion = inject(CotizacionService);
}
