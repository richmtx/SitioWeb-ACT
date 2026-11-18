import { Component, computed, inject, input, signal } from '@angular/core';
import { Producto } from '../../../models/producto';
import { CotizacionService } from '../../../services/cotizacion.service';

@Component({
  selector: 'app-detalle-cabecera',
  templateUrl: './cabecera.component.html',
  styleUrl: './cabecera.component.css'
})
export class DetalleCabeceraComponent {
  private readonly cotizacion = inject(CotizacionService);

  readonly producto = input.required<Producto>();
  /** Token SMPTE de la categoría */
  readonly color = input.required<string>();

  protected readonly agregado = computed(() =>
    this.cotizacion.articulos().some(a => a.id === this.producto().id));

  /** Texto de la región aria-live */
  protected readonly anuncio = signal('');

  /** Mismo comportamiento que la tarjeta del catálogo: el botón también sirve para quitar */
  protected alternar(): void {
    const p = this.producto();
    if (this.agregado()) {
      this.cotizacion.quitar(p.id);
      this.anunciar(`${p.marca} ${p.modelo} se quitó de su solicitud.`);
    } else {
      this.cotizacion.agregar({
        id: p.id, marca: p.marca, modelo: p.modelo,
        descripcion: p.descripcion, imagen: p.imagenes?.[0] ?? p.imagen
      });
      const total = this.cotizacion.totalArticulos();
      this.anunciar(`${p.marca} ${p.modelo} se agregó a su solicitud. ` +
        `${total} ${total === 1 ? 'equipo' : 'equipos'} en total.`);
    }
  }

  /** Vaciar antes de escribir hace que se repita el aviso aunque el texto sea igual */
  private anunciar(texto: string): void {
    this.anuncio.set('');
    setTimeout(() => this.anuncio.set(texto), 50);
  }
}
