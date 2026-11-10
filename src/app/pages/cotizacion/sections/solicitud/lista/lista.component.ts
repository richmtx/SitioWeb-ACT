import { Component, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArticuloCotizacion, CotizacionService } from '../../../../../services/cotizacion.service';

@Component({
  selector: 'app-cotizacion-lista',
  imports: [RouterLink],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class CotizacionListaComponent {
  protected readonly cotizacion = inject(CotizacionService);
  private readonly titulo = viewChild.required<ElementRef<HTMLElement>>('titulo');

  /** El botón de restar usa aria-disabled y no disabled: un botón nativo
      deshabilitado suelta el foco del teclado justo al llegar a 1 */
  protected cambiar(articulo: ArticuloCotizacion, delta: number): void {
    const nueva = articulo.cantidad + delta;
    if (nueva < 1) return;
    this.cotizacion.cambiarCantidad(articulo.id, nueva);
  }

  /** El botón desaparece con su renglón: el foco pasa al título de la lista */
  protected quitar(articulo: ArticuloCotizacion): void {
    this.cotizacion.quitar(articulo.id);
    this.titulo().nativeElement.focus();
  }
}
