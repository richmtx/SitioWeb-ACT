import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-detalle-descripcion',
  templateUrl: './descripcion.component.html',
  styleUrl: './descripcion.component.css'
})
export class DetalleDescripcionComponent {
  /** descripcionLarga: párrafos separados por una línea en blanco */
  readonly texto = input.required<string>();

  protected readonly parrafos = computed(() =>
    this.texto().split(/\n\s*\n/).map(t => t.trim()).filter(Boolean));
}
