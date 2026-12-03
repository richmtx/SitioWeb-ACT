import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIAS, COLOR_CATEGORIA, Categoria } from '../../../../models/producto';

interface Detalle {
  /** Trazos del ícono, viewBox 0 0 24 24 */
  icono: string;
  descripcion: string;
}

/* Record<Categoria, …>: si el modelo agrega o renombra una categoría,
   la falta (o la sobra) de pareja aquí es un error de compilación.
   El color de la franja vive en el modelo: lo comparte la página de detalle */
const DETALLES: Record<Categoria, Detalle> = {
  'Radio AM, FM y TV': {
    icono: 'M12 6.2a.8.8 0 1 0 0 1.6a.8.8 0 1 0 0-1.6M9.9 4.9a3 3 0 0 0 0 4.2M14.1 4.9a3 3 0 0 1 0 4.2' +
      'M7.76 2.76a6 6 0 0 0 0 8.48M16.24 2.76a6 6 0 0 1 0 8.48M12 9 8 21M12 9l4 12M9.3 17h5.4M10.7 13h2.6',
    descripcion: 'Transmisores, antenas y equipo de transmisión.'
  },
  'Audio profesional': {
    icono: 'M6 3v10M6 16v5M12 3v3M12 9v12M18 3v12M18 18v3M4 13h4v3H4zM10 6h4v3h-4zM16 15h4v3h-4z',
    descripcion: 'Mezcladoras, procesadores y amplificación.'
  },
  'Antenas y consolas': {
    icono: 'M3.5 6.5a8 8 0 0 0 11 11ZM9 12l4.5-4.5M13.5 6.3a1.2 1.2 0 1 0 0 2.4a1.2 1.2 0 1 0 0-2.4M7.5 17v4M4.5 21h6',
    descripcion: 'Antenas de transmisión y consolas de cabina.'
  },
  'Micrófonos y soportes': {
    icono: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7',
    descripcion: 'Alámbricos, inalámbricos y accesorios.'
  },
  'Cables y conectores': {
    icono: 'M1.5 12H4M4 9.5h5v5H4zM9 11h3M9 13h3M13.5 8.5H19v7h-5.5zM19 12h3.5',
    descripcion: 'Cable, conectores y herrajes de instalación.'
  },
  'Media y streaming': {
    icono: 'M5 6h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2zM15 10.5 21 7v10l-6-3.5',
    descripcion: 'Video, codificación y transmisión en vivo.'
  }
};

@Component({
  selector: 'app-inicio-categorias',
  imports: [RouterLink],
  templateUrl: './categorias.component.html',
  styleUrl: './categorias.component.css'
})
export class InicioCategoriasComponent {
  /** Mismo orden y mismos nombres que el modelo */
  protected readonly tarjetas = CATEGORIAS.map(nombre => ({ nombre, color: COLOR_CATEGORIA[nombre], ...DETALLES[nombre] }));
}
