import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PRODUCTOS } from '../../../../data/productos.data';
import { CATEGORIAS, Categoria, Producto } from '../../../../models/producto';
import { CotizacionService } from '../../../../services/cotizacion.service';
import { ProductoTarjetaComponent } from './tarjeta/tarjeta.component';

/** Minúsculas y sin acentos: "micrófono" encuentra "microfono" */
const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim();

@Component({
  selector: 'app-productos-catalogo',
  imports: [ProductoTarjetaComponent, RouterLink],
  templateUrl: './catalogo.component.html',
  styleUrl: './catalogo.component.css'
})
export class ProductosCatalogoComponent {
  private readonly cotizacion = inject(CotizacionService);
  private readonly fichaTodos = viewChild<ElementRef<HTMLButtonElement>>('fichaTodos');

  protected readonly categorias = CATEGORIAS;
  protected readonly marcas = [...new Set(PRODUCTOS.map(p => p.marca))]
    .sort((a, b) => a.localeCompare(b, 'es', { sensitivity: 'base' }));

  // Estado de los filtros: null / '' = sin filtro
  protected readonly categoria = signal<Categoria | null>(null);
  protected readonly marca = signal('');
  protected readonly busqueda = signal('');

  protected readonly filtrados = computed(() => {
    const categoria = this.categoria();
    const marca = this.marca();
    const texto = normalizar(this.busqueda());
    return PRODUCTOS.filter(p =>
      (!categoria || p.categoria === categoria) &&
      (!marca || p.marca === marca) &&
      (!texto || normalizar(`${p.marca} ${p.modelo}`).includes(texto)));
  });

  /** La categoría elegida no tiene ningún producto en el catálogo, con o sin
      los otros filtros: su aviso invita a cotizar en lugar de limpiar filtros.
      Público: la página lo lee para no repetir la caja de cierre debajo */
  readonly categoriaVacia = computed(() => {
    const categoria = this.categoria();
    return categoria !== null && !PRODUCTOS.some(p => p.categoria === categoria);
  });

  /** Ids que ya están en la solicitud */
  protected readonly enSolicitud = computed(() =>
    new Set(this.cotizacion.articulos().map(a => a.id)));

  /** Texto de la región aria-live */
  protected readonly anuncio = signal('');

  /* ?categoria= solo es de entrada (tarjetas de Inicio): elegir otra ficha
     no reescribe la URL. Lo que no coincida exacto con el modelo cae en "Todos".
     Suscripción y no snapshot: si se llega a /productos estando ya aquí, el
     componente se reutiliza y el parámetro nuevo también debe aplicarse. */
  constructor() {
    inject(ActivatedRoute).queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      const pedida = params.get('categoria');
      this.categoria.set(CATEGORIAS.find(c => c === pedida) ?? null);
    });
  }

  protected alBuscar(evento: Event): void {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  protected alElegirMarca(evento: Event): void {
    this.marca.set((evento.target as HTMLSelectElement).value);
  }

  protected limpiar(): void {
    this.categoria.set(null);
    this.marca.set('');
    this.busqueda.set('');
    // El botón de limpiar desaparece: el foco no se pierde en el <body>
    this.fichaTodos()?.nativeElement.focus();
  }

  /** Agrega o quita: el mismo botón sirve para deshacer */
  protected alternar(p: Producto): void {
    if (this.enSolicitud().has(p.id)) {
      this.cotizacion.quitar(p.id);
      this.anunciar(`${p.marca} ${p.modelo} se quitó de su solicitud.`);
    } else {
      this.cotizacion.agregar({
        id: p.id, marca: p.marca, modelo: p.modelo,
        descripcion: p.descripcion, imagen: p.imagenes?.[0] ?? ''
      });
      const total = this.cotizacion.totalArticulos();
      this.anunciar(`${p.marca} ${p.modelo} se agregó a su solicitud. ` +
        `${total} ${total === 1 ? 'equipo' : 'equipos'} en total.`);
    }
  }

  /** Vaciar antes de escribir hace que se repita el aviso aunque el texto sea igual */
  private anunciar(texto: string): void {
    this.anuncio.set('');
    setTimeout(() => this.anuncio.set(texto), 50);
  }
}
