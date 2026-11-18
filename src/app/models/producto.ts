/** Las mismas cinco de la columna Productos del pie, en el mismo orden */
export const CATEGORIAS = [
  'Radio AM, FM y TV',
  'Audio profesional',
  'Micrófonos y soportes',
  'Cables y conectores',
  'Media y streaming'
] as const;

export type Categoria = typeof CATEGORIAS[number];

/* Token SMPTE de cada categoría: franja de las tarjetas de Inicio y del detalle.
   Record<Categoria, …>: si una categoría cambia, la falta de pareja no compila */
export const COLOR_CATEGORIA: Record<Categoria, string> = {
  'Radio AM, FM y TV': 'var(--smpte-amarillo)',
  'Audio profesional': 'var(--smpte-cian)',
  'Micrófonos y soportes': 'var(--smpte-verde)',
  'Cables y conectores': 'var(--smpte-magenta)',
  'Media y streaming': 'var(--smpte-rojo)'
};

export interface Producto {
  id: string;
  slug: string;
  marca: string;
  categoria: Categoria;
  modelo: string;
  descripcion: string;
  /** Ruta de la foto; vacía mientras no haya fotos de producto */
  imagen: string;
  /** true = producto de relleno, no está en el catálogo de ACT */
  ficticio: boolean;

  // ── Página de detalle: opcionales, los de relleno no los tienen ──
  /** Párrafos separados por una línea en blanco */
  descripcionLarga?: string;
  /** Las fichas grises junto al título */
  datosClave?: string[];
  /** Rutas; la primera es la principal */
  imagenes?: string[];
  tablaModelos?: TablaModelos;
  especificaciones?: GrupoEspec[];
}

export interface TablaModelos {
  /** Encabezados, sin contar "Modelo" ni "Ficha técnica" */
  columnas: string[];
  filas: FilaModelo[];
}

export interface FilaModelo {
  modelo: string;
  /** Misma longitud que columnas; con nota puede traer menos */
  valores: string[];
  /** Si viene, una sola celda ocupa las columnas que no cubren los valores */
  nota?: string;
  /** Ruta del PDF */
  ficha?: string;
}

export interface GrupoEspec {
  titulo: string;
  filas: { etiqueta: string; valor: string }[];
  /** Ocupa las dos columnas de la retícula */
  anchoCompleto?: boolean;
}
