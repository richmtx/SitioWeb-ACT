import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { URL_SITIO } from './sitio.config';

/**
 * Aplica el título, la meta description, Open Graph y el canónico de cada página
 * a partir de app.routes.ts. Para cambiar un texto basta con editar la ruta: aquí no hay textos.
 * Las etiquetas Open Graph fijas (site_name, image, locale...) viven en src/index.html.
 */
@Injectable({ providedIn: 'root' })
export class TituloStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const titulo = this.buildTitle(snapshot);
    if (titulo !== undefined) {
      this.title.setTitle(titulo);
    }

    const descripcion = this.rutaFinal(snapshot.root).data['descripcion'] as string | undefined;
    if (descripcion) {
      const url = TituloStrategy.urlAbsoluta(snapshot.url);
      this.meta.updateTag({ name: 'description', content: descripcion });
      this.meta.updateTag({ property: 'og:title', content: titulo ?? this.title.getTitle() });
      this.meta.updateTag({ property: 'og:description', content: descripcion });
      this.meta.updateTag({ property: 'og:url', content: url });
      this.canonico().setAttribute('href', url);
    } else {
      // Sin descripción (p. ej. la 404): se borran para no heredar las de la página anterior.
      // La 404 no debe tener canónico ni generar tarjeta al compartirse, así que también
      // salen las fijas de index.html (og:image, twitter:card...). Solo importa en el HTML
      // prerenderizado, que es lo que leen Google y las redes; en el navegador, si alguien
      // pasa de la 404 a otra página, la tarjeta no se vuelve a necesitar.
      this.meta.removeTag("name='description'");
      this.document.head
        .querySelectorAll('meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]')
        .forEach(etiqueta => etiqueta.remove());
    }
  }

  /**
   * Una sola forma por página: la portada con barra (https://act-tdt.com/) y las demás
   * sin barra final, sin query ni fragmento. tools/sitemap.mjs sigue la misma regla.
   */
  static urlAbsoluta(rutaRouter: string): string {
    const ruta = rutaRouter.split(/[?#]/)[0].replace(/\/+$/, '');
    return `${URL_SITIO}${ruta || '/'}`;
  }

  /** El <link rel="canonical"> del head; lo crea si todavía no existe. */
  private canonico(): HTMLLinkElement {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    return link;
  }

  /** La ruta más profunda activa, que es la que corresponde a la página mostrada. */
  private rutaFinal(ruta: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
    while (ruta.firstChild) {
      ruta = ruta.firstChild;
    }
    return ruta;
  }
}
