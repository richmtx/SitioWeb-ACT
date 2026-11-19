import { Component, ElementRef, input, linkedSignal, output, viewChild } from '@angular/core';
import { CONTACTO_ACT } from '../../core/formularios.config';
import { EstadoEnvio } from '../../services/formularios.service';

/**
 * Región role="status" con el resultado de un envío: la confirmación (que reemplaza
 * al formulario) o el error (que lo deja intacto debajo para reintentar).
 * El formulario llama a enfocar() cuando aparece uno de los dos.
 * Cotización solo lo usa para el error: su éxito ocupa la página entera.
 */
@Component({
  selector: 'app-aviso-envio',
  templateUrl: './aviso-envio.component.html',
  styleUrl: './aviso-envio.component.css'
})
export class AvisoEnvioComponent {
  readonly estado = input.required<EstadoEnvio>();
  /** Los tres de éxito: el encabezado toma el id del título de la sección, que desaparece con el formulario */
  readonly idTitulo = input<string>();
  readonly titulo = input<string>();
  readonly texto = input<string>();
  /** «mensaje» o «solicitud», para el texto del error */
  readonly que = input.required<string>();
  readonly reintentar = output();

  protected readonly contacto = CONTACTO_ACT;
  private readonly region = viewChild.required<ElementRef<HTMLElement>>('region');

  /** Mientras se reintenta, el error sigue a la vista con su botón en «Enviando…»:
      si desapareciera, el foco del teclado se iría al <body> */
  protected readonly fallo = linkedSignal<EstadoEnvio, boolean>({
    source: this.estado,
    computation: (estado, previo) =>
      estado === 'error' || (estado === 'enviando' && !!previo?.value)
  });

  enfocar(): void {
    this.region().nativeElement.focus();
  }

  protected pedirReintento(): void {
    if (this.estado() !== 'enviando') this.reintentar.emit();
  }
}
