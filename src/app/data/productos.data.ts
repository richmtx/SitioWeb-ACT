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
    id: 'sinteck-next-transmisor-fm-serie-rus',
    slug: 'transmisor-fm-serie-rus',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'Transmisor FM serie RUS',
    descripcion: 'Transmisor de FM de alta potencia con módulos autocombinados de 2,2 kW. ' +
      'Disponible de 6 a 30 kW y ampliable sin reemplazar el equipo.',
    imagen: '',
    ficticio: false,
    datosClave: ['6 a 30 kW', '87,5 – 108,1 MHz', 'Rack de 41 UR', 'Telemetría incluida', 'Respaldo en 48 V CC'],
    imagenes: [],
    descripcionLarga:
      'La serie RUS se arma con módulos de 2,2 kW llamados Blades, que se combinan entre sí dentro del ' +
      'mismo rack sin combinadores externos. Para subir de potencia se agregan Blades: no hay que cambiar ' +
      'el transmisor, solo el transformador combinador final. Un mismo rack cubre de 6 kW con tres Blades ' +
      'hasta 30 kW con quince.\n\n' +
      'Acepta entrada de 48 V de corriente continua, de modo que con un banco de baterías opcional la ' +
      'estación sigue al aire durante un corte de energía, y el propio transmisor funciona como ' +
      'estabilizador y respaldo. Esa misma entrada permite conectar paneles solares o generadores eólicos ' +
      'instalados en la torre.\n\n' +
      'Cada Blade sigue transmitiendo aunque el control central o el enlace a internet se caigan. El ' +
      'mantenimiento preventivo y correctivo se hace por bloques, sin sacar la estación del aire.',
    tablaModelos: {
      columnas: ['Potencia', 'Ajustable desde', 'Consumo', 'Peso', 'Conector RF'],
      filas: [
        { modelo: 'RUS-6K', valores: ['6.000 W', '60 W', '8.000 W', '150 kg', 'EIA 1-5/8"'], ficha: '/fichas/rus-6k.pdf' },
        { modelo: 'RUS-8K', valores: ['8.000 W', '80 W', '10.600 W', '170 kg', 'EIA 1-5/8"'], ficha: '/fichas/rus-8k.pdf' },
        { modelo: 'RUS-10K', valores: ['10.000 W', '100 W', '13.300 W', '190 kg', 'EIA 1-5/8"'], ficha: '/fichas/rus-10k.pdf' },
        { modelo: 'RUS-12K', valores: ['12.000 W', '120 W', '16.000 W', '210 kg', 'EIA 1-5/8"'], ficha: '/fichas/rus-12k.pdf' },
        { modelo: 'RUS-14K', valores: ['14.000 W', '140 W', '18.600 W', '250 kg', 'EIA 1-5/8"'], ficha: '/fichas/rus-14k.pdf' },
        // El fabricante todavía no confirma sus datos
        { modelo: 'RUS-16K', valores: ['16.000 W'], nota: 'Datos por confirmar con el fabricante', ficha: '/fichas/rus-16k.pdf' },
        { modelo: 'RUS-18K', valores: ['18.000 W', '180 W', '24.000 W', '270 kg', 'EIA 3-1/8"'], ficha: '/fichas/rus-18k.pdf' },
        { modelo: 'RUS-25K', valores: ['25.000 W', '250 W', '33.300 W', '330 kg', 'EIA 3-1/8"'], ficha: '/fichas/rus-25k.pdf' },
        { modelo: 'RUS-30K', valores: ['30.000 W', '300 W', '40.000 W', '390 kg', 'EIA 3-1/8"'], ficha: '/fichas/rus-30k.pdf' }
      ]
    },
    especificaciones: [
      {
        titulo: 'Transmisión',
        filas: [
          { etiqueta: 'Banda', valor: '87,5 a 108,1 MHz sintetizada. Banda extendida de 76,0 a 88,1 MHz bajo pedido' },
          { etiqueta: 'Pasos', valor: '10 kHz' },
          { etiqueta: 'Estabilidad', valor: '1 ppm, TCXO de alta precisión' },
          { etiqueta: 'Armónicos', valor: 'Atenuación mayor a 80 dBc' },
          { etiqueta: 'Impedancia', valor: '50 ohms' }
        ]
      },
      {
        titulo: 'Alimentación',
        filas: [
          { etiqueta: 'Entrada CA', valor: '220 o 380 V, monofásica o trifásica, ±20%, 45 a 68 Hz' },
          { etiqueta: 'Entrada CC', valor: '48 V desde banco de baterías, con recarga automática' },
          { etiqueta: 'Eficiencia', valor: '75% o mejor en 220 V CA, 85% o mejor en 48 V CC' },
          { etiqueta: 'Protecciones', valor: 'Varistores, descargadores de gas y termomagnéticos rápidos' }
        ]
      },
      {
        titulo: 'Mecánicas y RF',
        filas: [
          { etiqueta: 'Rack', valor: '41 unidades, 2,10 m × 560 mm × 905 mm' },
          { etiqueta: 'Temperatura', valor: 'De −10 a +45 °C a plena potencia' },
          { etiqueta: 'Enfriamiento', valor: 'Aire forzado, progresivo según temperatura interna' },
          { etiqueta: 'Transistores', valor: 'LDMOS Ampleon ART1K6, dos por Blade' }
        ]
      },
      {
        titulo: 'Control y telemetría',
        filas: [
          { etiqueta: 'Pantalla', valor: 'TFT a color de 7", táctil capacitiva' },
          { etiqueta: 'Telemetría', valor: 'Navegador, app Sinteck RUS y SNMP con MIB' },
          { etiqueta: 'Control de audio', valor: 'Niveles y presets digitales, generador RDS interno' },
          { etiqueta: 'Red', valor: 'Puerto RJ45 y sincronía de 10 MHz por BNC' }
        ]
      },
      {
        titulo: 'Entradas de audio',
        anchoCompleto: true,
        filas: [
          { etiqueta: 'XLR', valor: 'Hembra, analógica balanceada de 600 ohms y digital AES/EBU de 24 bits, con selección automática de 32 a 192 kHz' },
          { etiqueta: 'MPX, SCA y RDS', valor: 'Conectores BNC con ajuste digital de nivel de +15 a −10 dBm' },
          { etiqueta: 'Separación estéreo', valor: 'Mejor que 60 dB a 1 kHz' },
          { etiqueta: 'USB frontal', valor: 'Reproductor de MP3 para respaldo de programación' }
        ]
      }
    ]
  },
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
