import { Component, ElementRef, Injector, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { AvisoEnvioComponent } from '../../../../components/aviso-envio/aviso-envio.component';
import { EstadoEnvio, FormulariosService, VALIDAR } from '../../../../services/formularios.service';

@Component({
  selector: 'app-contacto-formulario',
  imports: [ReactiveFormsModule, AvisoEnvioComponent],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class ContactoFormularioComponent {
  private readonly formularios = inject(FormulariosService);
  private readonly injector = inject(Injector);
  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly aviso = viewChild.required(AvisoEnvioComponent);

  protected readonly estado = signal<EstadoEnvio>('reposo');
  /** Los errores se muestran desde el primer intento de envío, no mientras se escribe */
  protected readonly intentado = signal(false);

  protected readonly form = inject(NonNullableFormBuilder).group({
    nombre: ['', VALIDAR.obligatorio],
    empresa: ['', VALIDAR.obligatorio],
    correo: ['', [VALIDAR.obligatorio, VALIDAR.correo]],
    telefono: ['', VALIDAR.obligatorio],
    mensaje: ['', VALIDAR.obligatorio],
    sitioWeb: ['']
  });

  protected error(campo: 'nombre' | 'empresa' | 'correo' | 'telefono' | 'mensaje'): string | null {
    const control = this.form.controls[campo];
    if (!this.intentado() || control.valid) return null;
    if (control.hasError('pattern')) return 'Revise el correo: debe tener la forma nombre@empresa.com.';
    return {
      nombre: 'Escriba su nombre.',
      empresa: 'Escriba el nombre de su empresa.',
      correo: 'Escriba su correo electrónico.',
      telefono: 'Escriba un teléfono de contacto.',
      mensaje: 'Cuéntenos qué equipo o servicio necesita.'
    }[campo];
  }

  protected async enviar(): Promise<void> {
    if (this.estado() === 'enviando') return;
    this.intentado.set(true);
    if (this.form.invalid) {
      // Tras pintar los errores, para que el lector de pantalla lea también el aria-describedby
      afterNextRender(() =>
        this.host.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
        { injector: this.injector });
      return;
    }

    const v = this.form.getRawValue();
    this.estado.set('enviando');
    try {
      await this.formularios.enviar('contacto', v.sitioWeb, {
        Nombre: v.nombre.trim(),
        Empresa: v.empresa.trim(),
        Correo: v.correo.trim(),
        'Teléfono': v.telefono.trim(),
        Mensaje: v.mensaje.trim()
      });
      this.estado.set('exito');
    } catch {
      this.estado.set('error');
    }
    afterNextRender(() => this.aviso().enfocar(), { injector: this.injector });
  }
}
