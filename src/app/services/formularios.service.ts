import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';
import { URL_FORMULARIOS } from '../core/formularios.config';

/** Decide la pestaña de la hoja; no se escribe como columna */
export type TipoFormulario = 'cotizacion' | 'contacto';

/** reposo → enviando → exito | error. Desde error se puede volver a enviar */
export type EstadoEnvio = 'reposo' | 'enviando' | 'exito' | 'error';

/** Cada clave se vuelve el encabezado de una columna: en español, con mayúscula y acentos */
export type CamposFormulario = Record<string, string | number>;

const ESPERA_MAXIMA_MS = 15000;

/** Validadores compartidos por los dos formularios */
export const VALIDAR = {
  /** Validators.required da por bueno un campo con puros espacios */
  obligatorio: (control: AbstractControl): ValidationErrors | null =>
    String(control.value ?? '').trim() ? null : { required: true },
  /** Validators.email acepta «juan@gmail» sin dominio: un cliente perdido */
  correo: Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]{2,}\s*$/)
};

/**
 * Manda los formularios de Cotización y Contacto al Apps Script que los escribe en Sheets.
 *
 * Apps Script contesta con una redirección 302 a script.googleusercontent.com, y las
 * dos respuestas traen Access-Control-Allow-Origin: *. Por eso el fetch normal (cors)
 * puede leer el JSON y confirmar el ok: true; no lo cambie a mode: 'no-cors', o se
 * pierde la forma de saber si el envío falló.
 */
@Injectable({ providedIn: 'root' })
export class FormulariosService {
  private readonly documento = inject(DOCUMENT);

  /** Se resuelve solo si la hoja confirmó con ok: true. Rechaza si no hay red,
      si tarda más de 15 s o si la respuesta es otra cosa */
  async enviar(tipo: TipoFormulario, sitioWeb: string, campos: CamposFormulario): Promise<void> {
    const datos = { tipo, sitioWeb, ...campos, Origen: this.documento.location.href };

    const respuesta = await fetch(URL_FORMULARIOS, {
      method: 'POST',
      // text/plain A PROPÓSITO, no lo «corrija» a application/json: ese tipo hace que el
      // navegador mande antes una petición OPTIONS de verificación que Apps Script no
      // contesta, y el envío fallaría siempre. Apps Script recibe el cuerpo igual y lo
      // interpreta como JSON.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(ESPERA_MAXIMA_MS)
    });

    if (!respuesta.ok) throw new Error(`El servidor respondió ${respuesta.status}`);
    const cuerpo: unknown = await respuesta.json();
    if ((cuerpo as { ok?: unknown } | null)?.ok !== true) {
      throw new Error('La hoja no confirmó el registro');
    }
  }
}
