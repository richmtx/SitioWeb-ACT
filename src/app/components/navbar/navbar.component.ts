import { Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';
import { CotizacionService } from '../../services/cotizacion.service';
import { PastillaComponent } from '../pastilla/pastilla.component';

interface EnlaceNav {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, PastillaComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  /** Controla el menú desplegable en móvil */
  readonly menuAbierto = signal(false);

  private readonly cotizacion = inject(CotizacionService);

  /** Equipos en la solicitud. En el HTML prerenderizado siempre es 0: no hay localStorage */
  protected readonly equipos = computed(() =>
    this.cotizacion.listo() ? this.cotizacion.totalArticulos() : 0);

  protected readonly etiquetaCta = computed(() => {
    const n = this.equipos();
    return n ? `Solicitar cotización, ${n} ${n === 1 ? 'equipo' : 'equipos'}` : null;
  });

  protected readonly etiquetaMenu = computed(() => this.equipos()
    ? 'Abrir menú de navegación, tiene equipos pendientes en su solicitud de cotización'
    : 'Abrir menú de navegación');

  readonly enlaces: EnlaceNav[] = [
    { etiqueta: 'Inicio', url: '/' },
    { etiqueta: 'Productos', url: '/productos' },
    { etiqueta: 'Servicios', url: '/servicios' },
    { etiqueta: 'Nosotros', url: '/nosotros' },
    { etiqueta: 'Contacto', url: '/contacto' }
  ];

  constructor() {
    // Sin recarga de página el menú móvil seguiría abierto: se cierra en cada
    // navegación, venga del menú, del logo, del pie o del botón de atrás
    inject(Router).events
      .pipe(
        filter(e => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(() => this.menuAbierto.set(false));
  }

  alternarMenu(): void {
    this.menuAbierto.update(abierto => !abierto);
  }
}
