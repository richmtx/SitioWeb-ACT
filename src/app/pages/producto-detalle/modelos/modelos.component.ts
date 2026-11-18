import { Component, computed, input } from '@angular/core';
import { TablaModelos } from '../../../models/producto';

@Component({
  selector: 'app-detalle-modelos',
  templateUrl: './modelos.component.html',
  styleUrl: './modelos.component.css'
})
export class DetalleModelosComponent {
  readonly tabla = input.required<TablaModelos>();

  /** Series con una sola ficha (va en la cabecera): la tabla no lleva esa columna */
  protected readonly conFicha = computed(() => this.tabla().filas.some(f => f.ficha));
}
