import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs';

interface EnlaceNav {
  etiqueta: string;
  url: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  /** Controla el menú desplegable en móvil */
  readonly menuAbierto = signal(false);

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
