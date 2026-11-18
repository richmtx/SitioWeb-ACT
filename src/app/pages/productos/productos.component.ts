import { Component } from '@angular/core';
import { ProductosEncabezadoComponent } from './sections/encabezado/encabezado.component';
import { ProductosCatalogoComponent } from './sections/catalogo/catalogo.component';
import { CajaCierreComponent } from '../../components/caja-cierre/caja-cierre.component';

@Component({
  selector: 'app-productos',
  imports: [ProductosEncabezadoComponent, ProductosCatalogoComponent, CajaCierreComponent],
  templateUrl: './productos.component.html',
  styleUrl: './productos.component.css'
})
export class ProductosComponent { }
