/**
 * Firma de autoría del CIT en la consola del navegador, autorizada por ACT.
 * No aparece en la interfaz: solo al abrir las herramientas de desarrollador.
 * Se llama una vez desde src/main.ts, que solo corre en el navegador; la comprobación
 * de window evita que se imprima si algún día se ejecuta fuera de él (p. ej. en el prerender).
 */
export function imprimirFirma(): void {
  if (typeof window === 'undefined') {
    return;
  }

  // Excepción deliberada a la convención de colores del proyecto: aquí van cadenas CSS
  // literales y no las custom properties de styles.css, porque la consola del navegador
  // no resuelve var() y el texto saldría sin formato. No reemplazar por var(--...).
  const negritas = 'font-weight: bold;';
  const gris = 'color: #6b7280;';

  console.log(
    '%cSitio desarrollado por el %cCentro de Innovación Tecnológica%c\n' +
      '%cInstituto Tecnológico de Durango%c\n\n' +
      'Convenio de colaboración con Audio y Consultoría en Televisión Digital\n' +
      'Terrestre S.A. de C.V. · 2026\n\n' +
      'Desarrollo: Ing. Ricardo Martínez',
    gris,
    negritas,
    gris,
    negritas,
    gris,
  );
}
