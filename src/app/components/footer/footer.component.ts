import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIAS } from '../../models/producto';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly anio = new Date().getFullYear();
  /** Columna Productos: sale del modelo para no desfasarse cuando cambie una categoría */
  protected readonly categorias = CATEGORIAS;
}
