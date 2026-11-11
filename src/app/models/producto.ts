/** Las mismas cinco de la columna Productos del pie, en el mismo orden */
export const CATEGORIAS = [
  'Radio AM, FM y TV',
  'Audio profesional',
  'Micrófonos y soportes',
  'Cables y conectores',
  'Media y streaming'
] as const;

export type Categoria = typeof CATEGORIAS[number];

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
}
