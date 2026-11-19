/** Apps Script que escribe los formularios en Google Sheets. Va a la vista a propósito:
    el sitio es estático y cualquier URL que use termina siendo pública. Lo que frena
    la basura es el campo trampa (sitioWeb), no esconder esta dirección */
export const URL_FORMULARIOS =
  'https://script.google.com/macros/s/AKfycbwm31g1NeepX2a3HmpKaQrdq1P9n9FotfOkfoDQo6SxbxwAJUINz3qAbj3yufZEu6Iy/exec';

/** Si el envío falla, la persona necesita otra vía. Los mismos datos de la página
    de Contacto (pages/contacto/sections/datos): si cambian allá, cambian aquí */
export const CONTACTO_ACT = {
  telefonos: [
    { texto: '55 6078 1093', href: 'tel:+525560781093' },
    { texto: '55 3081 9218', href: 'tel:+525530819218' },
    { texto: '55 3226 1809', href: 'tel:+525532261809' }
  ],
  correo: 'uramirez.act@gmail.com'
} as const;
