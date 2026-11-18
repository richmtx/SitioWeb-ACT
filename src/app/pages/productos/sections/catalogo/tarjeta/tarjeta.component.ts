import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Producto } from '../../../../../models/producto';

/** Tarjeta de un producto. No toca el carrito: avisa al catálogo con (alternar) */
@Component({
  selector: 'app-producto-tarjeta',
  imports: [RouterLink],
  templateUrl: './tarjeta.component.html',
  styleUrl: './tarjeta.component.css'
})
export class ProductoTarjetaComponent {
  readonly producto = input.required<Producto>();
  readonly agregado = input(false);
  readonly alternar = output<void>();
}
