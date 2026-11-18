import { Injectable, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface ArticuloCotizacion {
  id: string;
  marca: string;
  modelo: string;
  descripcion: string;
  imagen: string;
  cantidad: number;
}

/** Lo que manda el catálogo al agregar: la cantidad la pone el servicio */
export type NuevoArticulo = Omit<ArticuloCotizacion, 'cantidad'>;

const CLAVE = 'act-cotizacion';
const CANTIDAD_MINIMA = 1;
const CANTIDAD_MAXIMA = 999;

/**
 * Carrito de la solicitud de cotización.
 *
 * El sitio se prerenderiza: en el servidor no existe localStorage, así que solo se
 * toca en el navegador. Se lee en afterNextRender para que el primer render del
 * cliente coincida con el HTML prerenderizado (lista vacía) y la hidratación no
 * choque. Si localStorage falla (modo privado, cuota llena), el servicio sigue
 * funcionando en memoria.
 */
@Injectable({ providedIn: 'root' })
export class CotizacionService {
  private readonly enNavegador = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly _articulos = signal<ArticuloCotizacion[]>([]);
  /** Hasta leer lo guardado no se escribe, para no pisarlo con la lista vacía */
  private cargado = false;
  private readonly _listo = signal(false);

  readonly articulos = this._articulos.asReadonly();
  readonly totalArticulos = computed(() =>
    this._articulos().reduce((suma, a) => suma + a.cantidad, 0));
  readonly vacio = computed(() => this._articulos().length === 0);
  /** true en cuanto se leyó localStorage: antes, la lista vacía no significa nada */
  readonly listo = this._listo.asReadonly();

  constructor() {
    afterNextRender(() => this.cargar());
  }

  /** Si el equipo ya está en la lista, suma la cantidad en vez de duplicar el renglón */
  agregar(articulo: NuevoArticulo, cantidad = 1): void {
    const n = this.normalizar(cantidad);
    this._articulos.update(lista => {
      const existente = lista.find(a => a.id === articulo.id);
      return existente
        ? lista.map(a => a.id === articulo.id ? { ...a, cantidad: this.normalizar(a.cantidad + n) } : a)
        : [...lista, { ...articulo, cantidad: n }];
    });
    this.guardar();
  }

  quitar(id: string): void {
    this._articulos.update(lista => lista.filter(a => a.id !== id));
    this.guardar();
  }

  /** Nunca baja de 1: para sacar un equipo está quitar() */
  cambiarCantidad(id: string, cantidad: number): void {
    const n = this.normalizar(cantidad);
    this._articulos.update(lista => lista.map(a => a.id === id ? { ...a, cantidad: n } : a));
    this.guardar();
  }

  vaciar(): void {
    this._articulos.set([]);
    this.guardar();
  }

  private normalizar(cantidad: number): number {
    if (!Number.isFinite(cantidad)) return CANTIDAD_MINIMA;
    return Math.min(CANTIDAD_MAXIMA, Math.max(CANTIDAD_MINIMA, Math.round(cantidad)));
  }

  private cargar(): void {
    if (!this.enNavegador || this.cargado) return;
    let guardados: ArticuloCotizacion[] = [];
    try {
      const crudo = localStorage.getItem(CLAVE);
      if (crudo) guardados = this.validar(JSON.parse(crudo));
    } catch {
      // Sin acceso o JSON dañado: seguimos en memoria
    }
    this.cargado = true;
    // Lo agregado antes de terminar de leer se conserva encima de lo guardado
    const enMemoria = this._articulos();
    if (guardados.length) {
      this._articulos.set([
        ...guardados.filter(g => !enMemoria.some(m => m.id === g.id)),
        ...enMemoria
      ]);
    }
    if (enMemoria.length) this.guardar();
    this._listo.set(true);
  }

  private guardar(): void {
    if (!this.enNavegador || !this.cargado) return;
    try {
      localStorage.setItem(CLAVE, JSON.stringify(this._articulos()));
    } catch {
      // Modo privado o cuota llena: la lista vive en memoria hasta recargar
    }
  }

  /** localStorage lo puede editar cualquiera: solo se aceptan renglones bien formados */
  private validar(datos: unknown): ArticuloCotizacion[] {
    if (!Array.isArray(datos)) return [];
    const texto = (v: unknown) => typeof v === 'string';
    return datos
      .filter((a): a is ArticuloCotizacion =>
        !!a && typeof a === 'object' &&
        texto(a.id) && texto(a.marca) && texto(a.modelo) &&
        texto(a.descripcion) && texto(a.imagen) && typeof a.cantidad === 'number')
      .map(a => ({
        id: a.id, marca: a.marca, modelo: a.modelo,
        descripcion: a.descripcion, imagen: a.imagen,
        cantidad: this.normalizar(a.cantidad)
      }));
  }
}
