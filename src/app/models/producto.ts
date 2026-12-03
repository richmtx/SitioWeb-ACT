/** Orden fijado por ACT: lo siguen las fichas del catálogo, las tarjetas de Inicio y la columna Productos del pie */
export const CATEGORIAS = [
  'Radio AM, FM y TV',
  'Audio profesional',
  'Antenas y consolas',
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
  'Antenas y consolas': 'var(--smpte-azul)',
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
  /** Rutas de las fotos; la primera es la principal (tarjeta del catálogo, galería y solicitud).
      Vacío o ausente: la tarjeta muestra el marcador gris */
  imagenes?: string[];

  // ── Página de detalle: opcionales ──
  /** Párrafos separados por una línea en blanco. Sin ella no hay página de detalle */
  descripcionLarga?: string;
  /** Ruta del PDF cuando la serie tiene una sola ficha; si viene, las filas de la tabla no llevan ficha */
  ficha?: string;
  /** Las fichas grises junto al título */
  datosClave?: string[];
  tablaModelos?: TablaModelos;
  especificaciones?: GrupoEspec[];
}

export interface TablaModelos {
  /** Encabezados, sin contar "Modelo" ni "Ficha técnica" (esa aparece sola si alguna fila trae ficha) */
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
  /** Ocupa las dos columnas aunque tenga pareja. El grupo que queda solo en su renglón ya lo hace sin este campo */
  anchoCompleto?: boolean;
}
