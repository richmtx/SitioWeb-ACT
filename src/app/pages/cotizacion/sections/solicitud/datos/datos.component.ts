import { Component, ElementRef, Injector, afterNextRender, inject, output, signal, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AvisoEnvioComponent } from '../../../../../components/aviso-envio/aviso-envio.component';
import { ArticuloCotizacion, CotizacionService } from '../../../../../services/cotizacion.service';
import { EstadoEnvio, FormulariosService, VALIDAR } from '../../../../../services/formularios.service';

@Component({
  selector: 'app-cotizacion-datos',
  imports: [ReactiveFormsModule, RouterLink, AvisoEnvioComponent],
  templateUrl: './datos.component.html',
  styleUrl: './datos.component.css'
})
export class CotizacionDatosComponent {
  private readonly formularios = inject(FormulariosService);
  protected readonly cotizacion = inject(CotizacionService);
  private readonly injector = inject(Injector);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly aviso = viewChild.required(AvisoEnvioComponent);

  /** Con los equipos que se enviaron: la página cambia a la confirmación */
  readonly enviada = output<readonly ArticuloCotizacion[]>();

  protected readonly estado = signal<EstadoEnvio>('reposo');
  /** Los errores se muestran desde el primer intento de envío, no mientras se escribe */
  protected readonly intentado = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', VALIDAR.obligatorio],
    empresa: ['', VALIDAR.obligatorio],
    correo: ['', [VALIDAR.obligatorio, VALIDAR.correo]],
    celular: ['', VALIDAR.obligatorio],
    ciudad: ['', VALIDAR.obligatorio],
    // Obligatorio solo con el carrito vacío: lo revisa faltaQueCotizar()
    mensaje: [''],
    sitioWeb: ['']
  });

  protected error(campo: 'nombre' | 'empresa' | 'correo' | 'celular' | 'ciudad'): string | null {
    const control = this.form.controls[campo];
    if (!this.intentado() || control.valid) return null;
    if (control.hasError('pattern')) return 'Revise el correo: debe tener la forma nombre@empresa.com.';
    return {
      nombre: 'Escriba su nombre.',
      empresa: 'Escriba el nombre de su empresa o estación.',
      correo: 'Escriba su correo electrónico.',
      celular: 'Escriba un número de celular.',
      ciudad: 'Escriba la ciudad y el estado.'
    }[campo];
  }

  /** Sin equipos y sin mensaje, a ACT le llegaría un renglón sin nada que cotizar.
      No es un validador del control porque depende del carrito, que vive fuera del formulario */
  protected faltaQueCotizar(): boolean {
    return this.intentado() && this.cotizacion.vacio() && !this.form.controls.mensaje.value.trim();
  }

  protected async enviar(): Promise<void> {
    if (this.estado() === 'enviando') return;
    this.intentado.set(true);
    if (this.form.invalid || this.faltaQueCotizar()) {
      // Tras pintar los errores, para que el lector de pantalla lea también el aria-describedby
      afterNextRender(() =>
        this.host.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        { injector: this.injector });
      return;
    }

    const v = this.form.getRawValue();
    // Copia fija de lo que se envía: el servicio reemplaza el arreglo en cada cambio,
    // nunca lo muta, así que vaciar() no la toca. De aquí sale el resumen de la confirmación
    const enviados = this.cotizacion.articulos();
    this.estado.set('enviando');
    try {
      await this.formularios.enviar('cotizacion', v.sitioWeb, {
        Nombre: v.nombre.trim(),
        'Empresa o estación': v.empresa.trim(),
        Correo: v.correo.trim(),
        Celular: v.celular.trim(),
        'Ciudad y estado': v.ciudad.trim(),
        // Una celda, un renglón por equipo: así lo lee ACT de un vistazo en Sheets
        Equipos: enviados.map(a => `${a.cantidad} × ${a.marca} — ${a.modelo}`).join('\n'),
        'Total de equipos': enviados.reduce((suma, a) => suma + a.cantidad, 0),
        Mensaje: v.mensaje.trim()
      });
    } catch {
      this.estado.set('error');
      afterNextRender(() => this.aviso().enfocar(), { injector: this.injector });
      return;
    }
    // Solo aquí: si el envío falla, la lista se queda para reintentar
    this.enviada.emit(enviados);
    this.cotizacion.vaciar();
  }
}
