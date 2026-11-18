import { Component, input } from '@angular/core';
import { TablaModelos } from '../../../models/producto';

@Component({
  selector: 'app-detalle-modelos',
  templateUrl: './modelos.component.html',
  styleUrl: './modelos.component.css'
})
export class DetalleModelosComponent {
  readonly tabla = input.required<TablaModelos>();
}
