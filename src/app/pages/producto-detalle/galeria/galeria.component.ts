import { Component, computed, input, linkedSignal } from '@angular/core';

const MAX_MINIATURAS = 4;

@Component({
  selector: 'app-detalle-galeria',
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.css'
})
export class DetalleGaleriaComponent {
  readonly imagenes = input.required<string[]>();
  /** Marca y modelo, para el texto alternativo */
  readonly nombre = input.required<string>();

  protected readonly miniaturas = computed(() => this.imagenes().slice(0, MAX_MINIATURAS));
  /** Vuelve a la primera cuando cambia el producto */
  protected readonly activa = linkedSignal({ source: this.imagenes, computation: () => 0 });
}
