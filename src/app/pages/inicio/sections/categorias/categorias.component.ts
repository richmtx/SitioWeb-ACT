import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIAS, Categoria } from '../../../../models/producto';

interface Detalle {
  /** Token SMPTE de la franja superior */
  color: string;
  /** Trazos del ícono, viewBox 0 0 24 24 */
  icono: string;
  descripcion: string;
}

/* Record<Categoria, …>: si el modelo agrega o renombra una categoría,
   la falta (o la sobra) de pareja aquí es un error de compilación */
const DETALLES: Record<Categoria, Detalle> = {
  'Radio AM, FM y TV': {
    color: 'var(--smpte-amarillo)',
    icono: 'M12 6.2a.8.8 0 1 0 0 1.6a.8.8 0 1 0 0-1.6M9.9 4.9a3 3 0 0 0 0 4.2M14.1 4.9a3 3 0 0 1 0 4.2' +
      'M7.76 2.76a6 6 0 0 0 0 8.48M16.24 2.76a6 6 0 0 1 0 8.48M12 9 8 21M12 9l4 12M9.3 17h5.4M10.7 13h2.6',
    descripcion: 'Transmisores, antenas y equipo de transmisión.'
  },
  'Audio profesional': {
    color: 'var(--smpte-cian)',
    icono: 'M6 3v10M6 16v5M12 3v3M12 9v12M18 3v12M18 18v3M4 13h4v3H4zM10 6h4v3h-4zM16 15h4v3h-4z',
    descripcion: 'Mezcladoras, procesadores y amplificación.'
  },
  'Micrófonos y soportes': {
    color: 'var(--smpte-verde)',
    icono: 'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7',
    descripcion: 'Alámbricos, inalámbricos y accesorios.'
  },
  'Cables y conectores': {
    color: 'var(--smpte-magenta)',
    icono: 'M1.5 12H4M4 9.5h5v5H4zM9 11h3M9 13h3M13.5 8.5H19v7h-5.5zM19 12h3.5',
    descripcion: 'Cable, conectores y herrajes de instalación.'
  },
  'Media y streaming': {
    color: 'var(--smpte-rojo)',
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
  protected readonly tarjetas = CATEGORIAS.map(nombre => ({ nombre, ...DETALLES[nombre] }));
}
