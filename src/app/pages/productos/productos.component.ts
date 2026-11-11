import { Component } from '@angular/core';
import { ProductosEncabezadoComponent } from './sections/encabezado/encabezado.component';
import { ProductosCatalogoComponent } from './sections/catalogo/catalogo.component';
import { ProductosAyudaComponent } from './sections/ayuda/ayuda.component';

@Component({
  selector: 'app-productos',
  imports: [ProductosEncabezadoComponent, ProductosCatalogoComponent, ProductosAyudaComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent { }
