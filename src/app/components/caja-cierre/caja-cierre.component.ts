import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Caja marino claro con un llamado a pedir cotización: cierra Productos y el detalle de producto */
@Component({
  selector: 'app-caja-cierre',
  imports: [RouterLink],
  templateUrl: './caja-cierre.component.html',
  styleUrl: './caja-cierre.component.css'
})
export class CajaCierreComponent {
  readonly titulo = input.required<string>();
  readonly texto = input('');
}
