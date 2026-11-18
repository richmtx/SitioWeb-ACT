import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, Input, booleanAttribute, inject } from '@angular/core';

/** Lo pone index.html antes de hidratar cuando hay equipos guardados (ver styles.css) */
const RESERVA = 'data-cotizacion';

/**
 * Contador de equipos de la solicitud de cotización.
 *
 * - Sin `punto`: pastilla con el número (99+ como tope), para el botón de cotización.
 * - Con `punto`: solo un punto de aviso, para la hamburguesa en móvil.
 *
 * Es decorativa (aria-hidden): el número va en el nombre accesible del control que
 * la contiene, y sin aria-live porque las páginas de producto ya anuncian cada equipo.
 *
 * Vive aparte del navbar porque el CSS de este ya estaba en el límite de 4 kB.
 * Usa un setter en vez de effect()/ngOnChanges: el bundle inicial estaba a medio kB
 * de su presupuesto y esas piezas no las usa nadie más en el sitio.
 */
@Component({
  selector: 'app-pastilla',
  template: `{{ punto ? '' : texto }}`,
  styleUrl: './pastilla.component.css',
  host: {
    'aria-hidden': 'true',
    '[class.pastilla--punto]': 'punto',
    '(animationend)': 'limpiar()'
  }
})
export class PastillaComponent {
  private readonly el: HTMLElement = inject(ElementRef).nativeElement;
  private readonly html = inject(DOCUMENT).documentElement;

  /** Si nace mientras existe la reserva, es lo guardado que se restaura: entra sin animación */
  private readonly restaurada = this.html.hasAttribute(RESERVA);
  private previo?: number;

  /** Solo el punto de aviso, sin número. Atributo estático: llega antes que `valor` */
  @Input({ transform: booleanAttribute }) punto = false;

  protected texto = '';

  @Input({ required: true }) set valor(n: number) {
    this.texto = n > 99 ? '99+' : String(n);
    const primera = this.previo === undefined;
    if (primera && this.restaurada && !this.punto) {
      // La pastilla del botón ya ocupa el hueco reservado: se libera en el mismo render
      this.html.removeAttribute(RESERVA);
      this.html.style.removeProperty('--act-cotizacion');
    }
    const clase = primera
      ? (this.restaurada ? null : 'pastilla--entra')
      : (n > this.previo! && !this.punto ? 'pastilla--pulso' : null);
    this.previo = n;
    if (clase) this.animar(clase);
  }

  /** Quitar, forzar reflow y volver a poner reinicia el pulso si se agregan dos seguidos */
  private animar(clase: string): void {
    this.limpiar();
    void this.el.offsetWidth;
    this.el.classList.add(clase);
  }

  protected limpiar(): void {
    this.el.classList.remove('pastilla--entra', 'pastilla--pulso');
  }
}
