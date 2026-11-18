import { Component, input } from '@angular/core';
import { GrupoEspec } from '../../../models/producto';

@Component({
  selector: 'app-detalle-especificaciones',
  templateUrl: './especificaciones.component.html',
  styleUrl: './especificaciones.component.css'
})
export class DetalleEspecificacionesComponent {
  readonly grupos = input.required<GrupoEspec[]>();
}
