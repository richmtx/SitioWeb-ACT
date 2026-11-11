/*
 * OJO: los productos con `ficticio: true` son de RELLENO.
 * Están aquí solo para que la página tenga suficiente contenido mientras llega
 * el catálogo real de ACT. Hay que eliminarlos cuando llegue.
 * Los de `ficticio: false` sí vienen del catálogo que entregó ACT.
 */
import { Producto } from '../models/producto';

export const PRODUCTOS: Producto[] = [
  // ── Reales, del catálogo de ACT ──
  {
    id: 'sinteck-next-xt-1200',
    slug: 'sinteck-next-xt-1200',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'XT 1200',
    descripcion: 'Transmisor de FM de 1000 watts. Cobertura fuerte y confiable para radiodifusión.',
    imagen: '',
    ficticio: false
  },
  {
    id: 'shure-blx24r-sm58',
    slug: 'shure-blx24r-sm58',
    marca: 'Shure',
    categoria: 'Micrófonos y soportes',
    modelo: 'BLX24R/SM58',
    descripcion: 'Sistema de micrófono inalámbrico de mano para eventos y producción. Banda J11, 596–616 MHz.',
    imagen: '',
    ficticio: false
  },
  {
    id: 'shure-55sh-series-ii',
    slug: 'shure-55sh-series-ii',
    marca: 'Shure',
    categoria: 'Micrófonos y soportes',
    modelo: '55SH Series II',
    descripcion: 'Micrófono vocal clásico, diseñado para estudio de grabación.',
    imagen: '',
    ficticio: false
  },
  {
    id: 'dbx-286s',
    slug: 'dbx-286s',
    marca: 'dbx',
    categoria: 'Audio profesional',
    modelo: '286s',
    descripcion: 'Preamplificador de micrófono de calidad de estudio con cuatro procesadores.',
    imagen: '',
    ficticio: false
  },
  {
    id: 'mackie-mix-12-fx',
    slug: 'mackie-mix-12-fx',
    marca: 'Mackie',
    categoria: 'Audio profesional',
    modelo: 'Mix 12 FX',
    descripcion: 'Mezcladora de 12 canales con efectos, cuatro entradas de micrófono y ecualizador de tres bandas.',
    imagen: '',
    ficticio: false
  },
  {
    id: 'belden-cable-y-conectores',
    slug: 'belden-cable-y-conectores',
    marca: 'Belden',
    categoria: 'Cables y conectores',
    modelo: 'Cable y conectores',
    descripcion: 'Cable y conectores profesionales para instalación de estudio y transmisión.',
    imagen: '',
    ficticio: false
  },

  // ── De relleno: eliminar cuando llegue el catálogo real ──
  {
    id: 'blackmagic-atem-mini-pro',
    slug: 'blackmagic-atem-mini-pro',
    marca: 'Blackmagic',
    categoria: 'Media y streaming',
    modelo: 'ATEM Mini Pro',
    descripcion: 'Switcher de video en vivo con cuatro entradas HDMI y transmisión directa a plataformas por Ethernet.',
    imagen: '',
    ficticio: true
  },
  {
    id: 'comrex-access-nx',
    slug: 'comrex-access-nx',
    marca: 'Comrex',
    categoria: 'Media y streaming',
    modelo: 'ACCESS NX',
    descripcion: 'Códec de audio IP portátil para transmisiones a control remoto por red celular o Wi-Fi.',
    imagen: '',
    ficticio: true
  },
  {
    id: 'yamaha-ag06mk2',
    slug: 'yamaha-ag06mk2',
    marca: 'Yamaha',
    categoria: 'Media y streaming',
    modelo: 'AG06MK2',
    descripcion: 'Mezcladora e interfaz USB de seis canales para podcast y transmisión en vivo.',
    imagen: '',
    ficticio: true
  },
  {
    id: 'audio-technica-at8314',
    slug: 'audio-technica-at8314',
    marca: 'Audio-Technica',
    categoria: 'Cables y conectores',
    modelo: 'AT8314',
    descripcion: 'Cable balanceado XLR para micrófono, con blindaje trenzado y conectores con contactos dorados.',
    imagen: '',
    ficticio: true
  },
  {
    id: 'blackmagic-micro-converter-sdi-hdmi',
    slug: 'blackmagic-micro-converter-sdi-hdmi',
    marca: 'Blackmagic',
    categoria: 'Cables y conectores',
    modelo: 'Micro Converter SDI a HDMI',
    descripcion: 'Convertidor compacto de señal SDI a HDMI para monitoreo en cabina y estudio.',
    imagen: '',
    ficticio: true
  },
  {
    id: 'inovonics-531n',
    slug: 'inovonics-531n',
    marca: 'Inovonics',
    categoria: 'Radio AM, FM y TV',
    modelo: '531N',
    descripcion: 'Monitor de modulación de FM con medición de nivel, RDS y alertas por red.',
    imagen: '',
    ficticio: true
  }
];
