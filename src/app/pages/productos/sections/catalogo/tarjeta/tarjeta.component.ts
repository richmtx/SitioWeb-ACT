import { Component, input, output } from '@angular/core';
import { Producto } from '../../../../../models/producto';

/** Tarjeta de un producto. No toca el carrito: avisa al catálogo con (alternar) */
@Component({
  selector: 'app-producto-tarjeta',
  templateUrl: './tarjeta.component.html',
  styleUrl: './tarjeta.component.css'
})
export class ProductoTarjetaComponent {
  readonly producto = input.required<Producto>();
  readonly agregado = input(false);
  readonly alternar = output<void>();
}
