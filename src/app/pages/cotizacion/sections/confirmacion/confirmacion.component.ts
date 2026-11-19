import { Component, ElementRef, afterNextRender, computed, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticuloCotizacion } from '../../../../services/cotizacion.service';

/**
 * Reemplaza a toda la página tras un envío exitoso y sirve de comprobante.
 * Los equipos llegan como la copia que se envió, no del servicio: el carrito
 * ya está vacío cuando esto se pinta.
 */
@Component({
  selector: 'app-cotizacion-confirmacion',
  imports: [RouterLink],
  templateUrl: './confirmacion.component.html',
  styleUrl: './confirmacion.component.css'
})
export class CotizacionConfirmacionComponent {
  readonly equipos = input.required<readonly ArticuloCotizacion[]>();
  protected readonly total = computed(() => this.equipos().reduce((suma, a) => suma + a.cantidad, 0));

  private readonly aviso = viewChild.required<ElementRef<HTMLElement>>('aviso');

  constructor() {
    // El formulario donde estaba el foco ya no existe: el foco pasa a la confirmación
    afterNextRender(() => this.aviso().nativeElement.focus());
  }
}
