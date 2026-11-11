import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

/**
 * Aplica el título y la meta description de cada página a partir de app.routes.ts.
 * Para cambiar un texto basta con editar la ruta: aquí no hay textos.
 */
@Injectable({ providedIn: 'root' })
export class TituloStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const titulo = this.buildTitle(snapshot);
    if (titulo !== undefined) {
      this.title.setTitle(titulo);
    }

    const descripcion = this.rutaFinal(snapshot.root).data['descripcion'] as string | undefined;
    if (descripcion) {
      this.meta.updateTag({ name: 'description', content: descripcion });
    } else {
      // Sin descripción (p. ej. la 404): se borra para no heredar la de la página anterior
      this.meta.removeTag("name='description'");
    }
  }

  /** La ruta más profunda activa, que es la que corresponde a la página mostrada. */
  private rutaFinal(ruta: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    while (ruta.firstChild) {
      ruta = ruta.firstChild;
    }
    return ruta;
  }
}
