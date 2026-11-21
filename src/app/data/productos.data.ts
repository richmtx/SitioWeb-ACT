import { Producto } from '../models/producto';

export const PRODUCTOS: Producto[] = [
  {
    id: 'sinteck-next-transmisor-fm-serie-rus',
    slug: 'transmisor-fm-serie-rus',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'Transmisor FM serie RUS',
    descripcion: 'Transmisor de FM de alta potencia con módulos autocombinados de 2,2 kW. ' +
      'Disponible de 6 a 30 kW y ampliable sin reemplazar el equipo.',
    datosClave: ['6 a 30 kW', '87,5 – 108,1 MHz', 'Rack de 41 UR', 'Telemetría incluida', 'Respaldo en 48 V CC'],
    imagenes: ['/img/productos/transmisor-fm-serie-rus.webp'],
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
    id: 'sinteck-next-transmisor-fm-serie-xt',
    slug: 'transmisor-fm-serie-xt',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'Excitador y transmisor FM serie XT',
    descripcion: 'Excitador y transmisor de FM en gabinete de dos unidades de rack. ' +
      'Cinco potencias de 350 W a 2,5 kW sobre el mismo chasis.',
    ficha: '/fichas/serie-xt.pdf',
    datosClave: ['350 W a 2,5 kW', '2 unidades de rack', '17 kg', 'Telemetría incluida', 'Respaldo en 48 V CC'],
    imagenes: [
      '/img/productos/transmisor-fm-serie-xt.webp',
      '/img/productos/transmisor-fm-serie-xt-2.webp'
    ],
    descripcionLarga:
      'Los cinco modelos comparten el mismo gabinete de dos unidades de rack y las mismas tarjetas: ' +
      'modulador, generador estéreo, codificador RDS y control son idénticos en toda la serie. Entre un ' +
      'modelo y otro cambian el módulo de RF y el número de fuentes. Los modelos de 350 a 1.200 W se usan ' +
      'como excitadores; el de 2.000 y el de 2.500 W, como transmisores directos.\n\n' +
      'Acepta entrada de 48 V de corriente continua desde un banco de cuatro baterías en serie, con ' +
      'cargador flotante incorporado. La estación sigue al aire durante un corte de energía y el propio ' +
      'transmisor hace de respaldo, además de amortiguar las variaciones de la red eléctrica.\n\n' +
      'Todos los ajustes se hacen desde la pantalla a color de 3,9 pulgadas o por acceso remoto; no hay ' +
      'ajustes externos. Trae procesador de audio de doble banda, generador estéreo y codificador RDS ' +
      'integrados, y un reproductor de MP3 por USB frontal para mantener programación al aire si falla el ' +
      'enlace o la consola. Las fuentes son de intercambio en caliente y se cambian retirando el frente.',
    tablaModelos: {
      columnas: ['Potencia', 'Ajustable desde', 'Consumo', 'Transistores de RF'],
      filas: [
        { modelo: 'XT-350', valores: ['350 W', '3 W', '440 W', '2 × NXP MRF300AN/BN'] },
        { modelo: 'XT-600', valores: ['600 W', '6 W', '750 W', '1 × Ampleon ART700'] },
        { modelo: 'XT-1200', valores: ['1.200 W', '12 W', '1.600 W', '2 × Ampleon ART700'] },
        { modelo: 'XT-2000', valores: ['2.000 W', '20 W', '2.600 W', '2 × Ampleon ART1K6'] },
        { modelo: 'XT-2500', valores: ['2.500 W', '25 W', '3.280 W', '2 × Ampleon ART2K0'] }
      ]
    },
    especificaciones: [
      {
        titulo: 'Transmisión',
        filas: [
          { etiqueta: 'Banda', valor: '87,5 a 108,1 MHz sintetizada programable; de 76 a 108 MHz bajo pedido' },
          { etiqueta: 'Pasos', valor: '10 kHz' },
          { etiqueta: 'Estabilidad', valor: '1 ppm, TCXO de alta precisión' },
          { etiqueta: 'Armónicos', valor: 'Atenuación mayor a 80 dBc' },
          { etiqueta: 'Salida', valor: '50 ohms, conector DIN 7/16" hembra' },
          { etiqueta: 'Respuesta en frecuencia', valor: '20 Hz a 200 kHz' },
          { etiqueta: 'Señal/ruido', valor: 'Mayor a 80 dB' }
        ]
      },
      {
        titulo: 'Alimentación',
        filas: [
          { etiqueta: 'Entrada CA', valor: '220 V monofásica, 45 a 68 Hz' },
          { etiqueta: 'Entrada CC', valor: '48 V desde banco de baterías, con cargador flotante incorporado' },
          { etiqueta: 'Eficiencia', valor: 'Mejor que 77% en 220 V CA y que 85% en 48 V CC' },
          { etiqueta: 'Fuente', valor: 'Huawei SMPS 4850G; 4875G en el XT-2500' },
          { etiqueta: 'Protecciones', valor: 'Varistores, descargadores de gas y termomagnético de acción rápida' }
        ]
      },
      {
        titulo: 'Mecánicas',
        filas: [
          { etiqueta: 'Dimensiones', valor: '483 mm de ancho, 89 mm de alto (2 unidades de rack) y 470 mm de fondo' },
          { etiqueta: 'Peso', valor: '17 kg' },
          { etiqueta: 'Temperatura', valor: 'De 0 a +45 °C' },
          { etiqueta: 'Humedad máxima', valor: '95% a +45 °C sin condensación' }
        ]
      },
      {
        titulo: 'Control y telemetría',
        filas: [
          { etiqueta: 'CPU', valor: 'ARM M7' },
          { etiqueta: 'Pantalla', valor: 'TFT a color de 3,9", 480 × 128 píxeles' },
          { etiqueta: 'Telemetría', valor: 'Navegador y app Sinteck XT' },
          { etiqueta: 'Control de audio', valor: 'Niveles y presets digitales, generador RDS interno' },
          { etiqueta: 'Control de potencia', valor: 'Subir, bajar y bloquear, con presets por horario' },
          { etiqueta: 'Control remoto', valor: 'Entrada BNC' }
        ]
      },
      {
        titulo: 'Entradas de audio',
        filas: [
          { etiqueta: 'XLR', valor: 'Hembra, analógica balanceada de 600 ohms y digital AES/EBU de 24 bits, con selección automática de 32 a 192 kHz' },
          { etiqueta: 'MPX, SCA y RDS', valor: 'Conectores BNC con ajuste digital de nivel de +15 a −10 dBm' },
          { etiqueta: 'Separación estéreo', valor: 'Mejor que 60 dB a 1 kHz' },
          { etiqueta: 'USB frontal', valor: 'Reproductor de MP3' },
          { etiqueta: 'Procesamiento', valor: 'Procesador de doble banda y generador estéreo DSP integrados' }
        ]
      }
    ]
  },
  {
    id: 'sinteck-next-transmisor-fm-linea-ex',
    slug: 'transmisor-fm-linea-ex',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'Transmisor FM línea EX',
    descripcion: 'Transmisor de FM de 300 a 3.000 W en dos unidades de rack, ' +
      'con procesador de audio y codificador estéreo integrados.',
    ficha: '/fichas/linea-ex.pdf',
    datosClave: ['300 W a 3 kW', '2 unidades de rack', 'Desde 14,1 kg', 'Procesador de audio integrado'],
    imagenes: [
      '/img/productos/transmisor-fm-linea-ex.webp',
      '/img/productos/transmisor-fm-linea-ex-2.webp',
      '/img/productos/transmisor-fm-linea-ex-3.webp'
    ],
    descripcionLarga:
      'Cuatro modelos de 300, 500, 1.000 y 3.000 watts con amplificación LDMOS y potencia ajustable. La ' +
      'potencia se programa por objetivo, con reducción opcional según horario. Trae procesador de audio ' +
      'de banda única y codificador estéreo integrados, de modo que al usar las entradas XLR izquierda y ' +
      'derecha no hace falta un compresor externo.\n\n' +
      'A diferencia de la serie XT, la línea EX no incluye telemetría en esta versión, y el generador RDS ' +
      'se agrega con una tarjeta opcional; el equipo sí trae entradas y salidas para un codificador RDS ' +
      'externo. Los ajustes se hacen desde el teclado del panel frontal.',
    tablaModelos: {
      columnas: ['Potencia', 'Ajustable desde', 'Consumo', 'Peso', 'Transistores de RF'],
      filas: [
        { modelo: 'EX320', valores: ['300 W', '5 W', '375 W', '14,1 kg', '1 × NXP MRF300AN/BN'] },
        { modelo: 'EX520', valores: ['500 W', '5 W', '625 W', '14,1 kg', '2 × NXP MRF300AN/BN'] },
        { modelo: 'EX1020', valores: ['1.000 W', '10 W', '1.330 W', '14,1 kg', '1 × Ampleon ART1K6'] },
        { modelo: 'EX3025', valores: ['3.000 W', '30 W', '4.000 W', '19,1 kg', '2 × Ampleon ART2K0'] }
      ]
    },
    especificaciones: [
      {
        titulo: 'Transmisión',
        filas: [
          { etiqueta: 'Banda', valor: '87,5 a 108,1 MHz sintetizada programable; de 76 a 108 MHz bajo pedido' },
          { etiqueta: 'Pasos', valor: '10 kHz' },
          { etiqueta: 'Estabilidad', valor: '1 ppm, TCXO de alta precisión' },
          { etiqueta: 'Armónicos', valor: 'Atenuación mayor a 80 dBc' },
          { etiqueta: 'Salida', valor: '50 ohms, conector DIN 7/16" hembra' },
          { etiqueta: 'Respuesta en frecuencia', valor: '20 Hz a 200 kHz' },
          { etiqueta: 'Señal/ruido', valor: 'Mayor a 73 dB' }
        ]
      },
      {
        titulo: 'Alimentación',
        filas: [
          { etiqueta: 'Entrada CA', valor: '220 V ±20%, 45 a 68 Hz' },
          { etiqueta: 'Eficiencia', valor: 'Mejor que 75% en 220 V CA' },
          { etiqueta: 'Fuente', valor: 'Huawei 4850G de 3 kW; 4875G de 4 kW en el EX3025' },
          { etiqueta: 'Conexión', valor: 'IEC de tres patas con tierra central; Neutrik en el EX3025' },
          { etiqueta: 'Protecciones', valor: 'Varistores, descargadores de gas y fusible rápido; termomagnético en el EX3025' }
        ]
      },
      {
        titulo: 'Mecánicas',
        filas: [
          { etiqueta: 'Dimensiones', valor: '483 mm de ancho, 88,9 mm de alto (2 unidades de rack) y 470 mm de fondo; 520 mm en el EX3025' },
          { etiqueta: 'Temperatura', valor: 'De 0 a +45 °C' },
          { etiqueta: 'Humedad máxima', valor: '95% a +45 °C sin condensación' }
        ]
      },
      {
        titulo: 'Control',
        filas: [
          { etiqueta: 'CPU', valor: 'ARM M0' },
          { etiqueta: 'Pantalla', valor: 'LCD de 16 × 2 con retroiluminación' },
          { etiqueta: 'Telemetría', valor: 'No disponible en esta versión' },
          { etiqueta: 'Nivel de audio', valor: 'Potenciómetro multivuelta en el panel trasero' },
          { etiqueta: 'Control de potencia', valor: 'Por objetivo, con reducción programada por horario como opción' },
          { etiqueta: 'Ajustes', valor: 'Teclado del panel frontal' }
        ]
      },
      {
        titulo: 'Entradas de audio',
        filas: [
          { etiqueta: 'XLR', valor: 'Hembra, balanceada de 600 ohms' },
          { etiqueta: 'Respuesta', valor: '20 Hz a 15 kHz' },
          { etiqueta: 'Separación estéreo', valor: 'Mejor que 45 dB a 1 kHz' },
          { etiqueta: 'MPX, SCA y RDS', valor: 'Conectores BNC con ajuste de nivel de +15 a −10 dBm' },
          { etiqueta: 'RDS', valor: 'Generador por tarjeta opcional, con entradas y salidas para codificador externo' }
        ]
      }
    ]
  },
  {
    id: 'sinteck-next-transmisor-fm-ex25-radcom',
    slug: 'transmisor-fm-ex25-radcom',
    marca: 'Sinteck Next',
    categoria: 'Radio AM, FM y TV',
    modelo: 'Transmisor FM EX25 Radcom',
    descripcion: 'Transmisor de FM de 25 watts para radio comunitaria, en una unidad de rack, ' +
      'con procesador de audio y codificador estéreo integrados.',
    ficha: '/fichas/ex25-radcom.pdf',
    datosClave: ['25 W', '1 unidad de rack', '4,1 kg', '110 o 220 V', 'Procesador de audio integrado'],
    imagenes: [
      '/img/productos/transmisor-fm-ex25-radcom.webp',
      '/img/productos/transmisor-fm-ex25-radcom-2.webp',
      '/img/productos/transmisor-fm-ex25-radcom-3.webp'
    ],
    descripcionLarga:
      'Transmisor pensado para radio comunitaria. La potencia se fija en 25 watts por control de ' +
      'objetivo: la CPU ajusta el voltaje de la fuente hasta alcanzar exactamente esa potencia de salida, ' +
      'sin importar las condiciones de la antena. Esta versión no permite ajustar la potencia a otro valor.\n\n' +
      'Trae filtro de armónicos, procesador de audio de banda única y codificador estéreo integrados, de ' +
      'modo que al usar las entradas XLR izquierda y derecha no hace falta un compresor externo. El ' +
      'generador RDS se agrega con una tarjeta opcional, y el equipo incluye entradas y salidas para un ' +
      'codificador externo. Se opera desde la pantalla OLED y el teclado del frente. Esta versión no ' +
      'incluye telemetría.',
    especificaciones: [
      {
        titulo: 'Transmisión',
        filas: [
          { etiqueta: 'Potencia', valor: '25 W fijos, por control de objetivo' },
          { etiqueta: 'Banda', valor: '87,5 a 108,1 MHz sintetizada programable; de 76 a 108 MHz bajo pedido' },
          { etiqueta: 'Pasos', valor: '10 kHz' },
          { etiqueta: 'Estabilidad', valor: '1 ppm, TCXO de alta precisión' },
          { etiqueta: 'Armónicos', valor: 'Atenuación mayor a 74 dBc' },
          { etiqueta: 'Salida', valor: '50 ohms, conector N hembra; UHF bajo pedido' },
          { etiqueta: 'Señal/ruido', valor: 'Mayor a 73 dB' }
        ]
      },
      {
        titulo: 'Alimentación',
        filas: [
          { etiqueta: 'Entrada CA', valor: '110 a 220 V de rango completo, 45 a 68 Hz' },
          { etiqueta: 'Consumo a plena potencia', valor: '50 W' },
          { etiqueta: 'Eficiencia', valor: 'Mejor que 55% en 220 V CA' },
          { etiqueta: 'Fuente', valor: 'Meanwell LOP-200-24 de 200 W' },
          { etiqueta: 'Protecciones', valor: 'Varistores, descargadores de gas y fusible rápido' }
        ]
      },
      {
        titulo: 'Mecánicas y RF',
        filas: [
          { etiqueta: 'Dimensiones', valor: '483 mm de ancho, 44,45 mm de alto (1 unidad de rack) y 150 mm de fondo' },
          { etiqueta: 'Peso', valor: '4,1 kg' },
          { etiqueta: 'Temperatura', valor: 'De 0 a +45 °C' },
          { etiqueta: 'Transistores', valor: '2 MOSFET Mitsubishi RD15HVF1' }
        ]
      },
      {
        titulo: 'Control',
        filas: [
          { etiqueta: 'CPU', valor: 'ARM M0' },
          { etiqueta: 'Pantalla', valor: 'OLED con teclado táctil' },
          { etiqueta: 'Telemetría', valor: 'No disponible en esta versión' },
          { etiqueta: 'Nivel de audio', valor: 'Potenciómetro multivuelta en el panel trasero' }
        ]
      },
      {
        titulo: 'Entradas de audio',
        filas: [
          { etiqueta: 'XLR', valor: 'Hembra, balanceada de 600 ohms' },
          { etiqueta: 'Respuesta', valor: '20 Hz a 15 kHz' },
          { etiqueta: 'Separación estéreo', valor: 'Mejor que 45 dB a 1 kHz' },
          { etiqueta: 'MPX, SCA y RDS', valor: 'Conectores BNC' },
          { etiqueta: 'RDS', valor: 'Generador por tarjeta opcional' }
        ]
      }
    ]
  },
  {
    id: 'shure-blx24r-sm58',
    slug: 'shure-blx24r-sm58',
    marca: 'Shure',
    categoria: 'Micrófonos y soportes',
    modelo: 'BLX24R/SM58',
    descripcion: 'Sistema de micrófono inalámbrico de mano para eventos y producción. Banda J11, 596–616 MHz.',
    ficha: '/fichas/shure-blx.pdf',
    datosClave: ['91 m de alcance', 'Hasta 14 horas de batería', '100 dB de rango dinámico', 'Receptor de rack'],
    imagenes: ['/img/productos/shure-blx24r-sm58.webp'],
    descripcionLarga:
      'Sistema inalámbrico de mano que combina el micrófono SM58 con el transmisor BLX2 y el receptor de ' +
      'rack BLX4R. La selección de frecuencia es automática: una sola pulsación busca la mejor frecuencia ' +
      'disponible y el transmisor se sincroniza con el receptor.\n\n' +
      'Admite hasta doce sistemas compatibles por banda de frecuencia, según la región. El transmisor ' +
      'funciona con dos pilas AA y da hasta catorce horas de uso. Incluye estuche acolchado y pinza para ' +
      'micrófono.',
    especificaciones: [
      {
        titulo: 'Transmisión',
        filas: [
          { etiqueta: 'Alcance', valor: '91 metros en línea de vista; varía según absorción, reflexión e interferencia de radiofrecuencia' },
          { etiqueta: 'Frecuencias disponibles', valor: 'Entre 524 y 865 MHz, según la regulación de cada país' },
          { etiqueta: 'Potencia de salida del transmisor', valor: '10 mW típicos, varía por región' }
        ]
      },
      {
        titulo: 'Audio',
        filas: [
          { etiqueta: 'Rango de audio', valor: 'De 50 a 15 000 Hz, según el micrófono' },
          { etiqueta: 'Rango dinámico', valor: '100 dB con ponderación A' },
          { etiqueta: 'Distorsión del sistema', valor: '0,5% THD típico' },
          { etiqueta: 'Conectores de salida', valor: 'XLR y 6,3 mm no balanceada' },
          { etiqueta: 'Nivel máximo de salida', valor: '−27 dBV en XLR, −13 dBV en 6,3 mm' }
        ]
      },
      {
        titulo: 'Alimentación y entorno',
        filas: [
          { etiqueta: 'Transmisor', valor: 'Dos pilas AA, alcalinas o recargables, hasta 14 horas' },
          { etiqueta: 'Receptor BLX4R', valor: 'De 12 a 18 V CC a 260 mA, con fuente externa' },
          { etiqueta: 'Temperatura', valor: 'De −18 a +50 °C' }
        ]
      }
    ]
  },
  {
    id: 'shure-55sh-series-ii',
    slug: 'shure-55sh-series-ii',
    marca: 'Shure',
    categoria: 'Micrófonos y soportes',
    modelo: '55SH Series II',
    descripcion: 'Micrófono vocal dinámico de diseño clásico, con cuerpo cromado satinado y montura giratoria ' +
      'integrada. Respuesta de 50 Hz a 15 kHz.'
  },
  {
    id: 'dbx-286s',
    slug: 'dbx-286s',
    marca: 'dbx',
    categoria: 'Audio profesional',
    modelo: '286s',
    descripcion: 'Preamplificador de micrófono y procesador de canal en una unidad de rack, con compresor, ' +
      'de-esser, realzador y expansor.',
    ficha: '/fichas/dbx-286s.pdf',
    datosClave: ['1 unidad de rack', 'Cuatro procesadores', '+48 V de alimentación fantasma', '105 dB de rango dinámico', '2 kg'],
    imagenes: [
      '/img/productos/dbx-286s.webp',
      '/img/productos/dbx-286s-2.webp'
    ],
    descripcionLarga:
      'Reúne en un solo equipo un preamplificador de micrófono de calidad de estudio y cuatro procesadores ' +
      'que se usan por separado o combinados: compresor OverEasy, de-esser sintonizable, realzador de ' +
      'graves y agudos, y expansor con compuerta de ruido.\n\n' +
      'El preamplificador tiene control amplio de ganancia, alimentación fantasma conmutable de +48 V y ' +
      'filtro pasa altos de 80 Hz para quitar zumbido, retumbo y ruido de viento. La entrada XLR balanceada ' +
      'flotante acepta señales balanceadas y no balanceadas, y la entrada de línea de 6,3 mm permite ' +
      'procesar instrumentos electrónicos o pistas ya grabadas.\n\n' +
      'El conector de inserción permite intercalar un procesador externo entre el preamplificador y la ' +
      'sección de procesamiento, o mandar la señal del preamplificador a otro destino.',
    especificaciones: [
      {
        titulo: 'Entradas',
        filas: [
          { etiqueta: 'Micrófono', valor: 'XLR balanceada flotante, 4,2 kΩ, ganancia de 0 a 60 dB' },
          { etiqueta: 'Línea', valor: '6,3 mm TRS, 10 kΩ no balanceada y 20 kΩ balanceada, ganancia de −15 a +45 dB' },
          { etiqueta: 'Alimentación fantasma', valor: '+48 V' },
          { etiqueta: 'Rechazo de modo común', valor: 'Mayor a 40 dB, típico 55 dB' },
          { etiqueta: 'Ruido equivalente de entrada', valor: '−125 dBu' }
        ]
      },
      {
        titulo: 'Salida',
        filas: [
          { etiqueta: 'Conector', valor: '6,3 mm TRS, balanceada o no balanceada' },
          { etiqueta: 'Impedancia', valor: '100 Ω no balanceada, 200 Ω balanceada' },
          { etiqueta: 'Nivel máximo', valor: 'Mayor a +21 dBu' },
          { etiqueta: 'Respuesta en frecuencia', valor: 'De 20 Hz a 20 kHz, ±0,5 dB' },
          { etiqueta: 'Distorsión', valor: 'Menor a 0,08% con el procesamiento apagado' }
        ]
      },
      {
        titulo: 'Procesadores',
        anchoCompleto: true,
        filas: [
          { etiqueta: 'Compresor', valor: 'Umbral de −40 a +20 dBu, característica OverEasy, relación mayor a 4:1, compresión máxima de 30 dB' },
          { etiqueta: 'De-esser', valor: 'De 800 Hz a 10 kHz, filtro pasa altos de 12 dB por octava' },
          { etiqueta: 'Realzador', valor: 'Hasta 15 dB de realce en agudos; en graves, campana a 80 Hz y corte a 250 Hz' },
          { etiqueta: 'Expansor y compuerta', valor: 'Umbral de apagado a +15 dBu, relación de 1,5:1 a 10:1, profundidad mayor a 50 dB' }
        ]
      },
      {
        titulo: 'Generales',
        filas: [
          { etiqueta: 'Rango dinámico', valor: 'Típicamente 105 dB' },
          { etiqueta: 'Consumo', valor: '15 W' },
          { etiqueta: 'Temperatura', valor: 'De 0 a 45 °C' },
          { etiqueta: 'Dimensiones', valor: '48,5 × 14,6 × 4,5 cm, 1 unidad de rack' },
          { etiqueta: 'Peso', valor: '2,04 kg' }
        ]
      }
    ]
  },
  {
    id: 'mackie-mix-12-fx',
    slug: 'mackie-serie-mix',
    marca: 'Mackie',
    categoria: 'Audio profesional',
    modelo: 'Mezcladora compacta serie Mix',
    descripcion: 'Mezcladoras compactas de 5, 8 y 12 canales, con chasis metálico y preamplificadores de bajo ruido.',
    ficha: '/fichas/serie-mix.pdf',
    datosClave: ['5, 8 o 12 canales', 'Chasis metálico', 'Alimentación fantasma', 'Doce efectos en la Mix12FX'],
    imagenes: [
      '/img/productos/mackie-mix12fx.webp',
      '/img/productos/mackie-mix12fx-2.webp',
      '/img/productos/mackie-mix12fx-3.webp'
    ],
    descripcionLarga:
      'Tres mezcladoras compactas que comparten el mismo diseño de preamplificador, con alto margen ' +
      'dinámico y bajo ruido. El chasis es metálico en los tres modelos.\n\n' +
      'Todas traen entradas de micrófono y línea con ecualizador multibanda, control de panorámico, ' +
      'indicador de saturación y alimentación fantasma para micrófonos de condensador, además de entradas ' +
      'y salidas RCA para reproducción o grabación y salida de audífonos.\n\n' +
      'La Mix12FX agrega filtro de corte bajo a 75 Hz, operación conmutable entre +4 y −10 dB, y doce ' +
      'efectos integrados entre reverberaciones, coros y retardos. La Mix8 y la Mix12FX incluyen salidas ' +
      'estéreo de sala de control.',
    tablaModelos: {
      columnas: ['Canales', 'Efectos', 'Dimensiones', 'Peso'],
      filas: [
        { modelo: 'Mix5', valores: ['5', 'No', '140 × 196 × 43 mm', '0,6 kg'] },
        { modelo: 'Mix8', valores: ['8', 'No', '198 × 244 × 53 mm', '1,1 kg'] },
        { modelo: 'Mix12FX', valores: ['12', '12 integrados', '297 × 244 × 53 mm', '1,7 kg'] }
      ]
    },
    especificaciones: [
      {
        titulo: 'Audio',
        filas: [
          { etiqueta: 'Respuesta en frecuencia', valor: 'De 20 Hz a 30 kHz, +0/−1 dB' },
          { etiqueta: 'Distorsión', valor: 'Menor a 0,01% a +4 dBu' },
          { etiqueta: 'Ruido equivalente de entrada', valor: '−125 dBu en Mix5 y Mix8, −122 dBu en Mix12FX' },
          { etiqueta: 'Rechazo de modo común', valor: 'Mejor que 70 dB a 1 kHz' },
          { etiqueta: 'Diafonía', valor: '−85 dB a 1 kHz' }
        ]
      },
      {
        titulo: 'Ecualizador',
        filas: [
          { etiqueta: 'Agudos', valor: '±15 dB a 12 kHz' },
          { etiqueta: 'Medios', valor: '±15 dB a 2,5 kHz' },
          { etiqueta: 'Graves', valor: '±15 dB a 80 Hz' },
          { etiqueta: 'Filtro de corte bajo', valor: '18 dB por octava, −3 dB a 75 Hz, solo en la Mix12FX' }
        ]
      },
      {
        titulo: 'Impedancias y niveles',
        filas: [
          { etiqueta: 'Entrada de micrófono', valor: '2 kΩ en Mix5, 3,8 kΩ en Mix8 y Mix12FX' },
          { etiqueta: 'Demás entradas', valor: '10 kΩ o más' },
          { etiqueta: 'Nivel máximo en entrada de micrófono', valor: '+18 dBu en Mix5, +19 dBu en Mix8 y Mix12FX' },
          { etiqueta: 'Demás entradas y salidas', valor: '+21 dBu' }
        ]
      },
      {
        titulo: 'Generales',
        filas: [
          { etiqueta: 'Alimentación', valor: '120 V, 60 Hz' },
          { etiqueta: 'Temperatura', valor: 'De 0 a 40 °C' }
        ]
      }
    ]
  },
  {
    id: 'belden-cable-y-conectores',
    slug: 'belden-1817r',
    marca: 'Belden',
    categoria: 'Cables y conectores',
    modelo: '1817R',
    descripcion: 'Cable snake de audio de 8 pares, con blindaje individual por par y blindaje general, para ' +
      'interconexión multicanal entre micrófonos, consolas y amplificadores.',
    ficha: '/fichas/belden-1817r.pdf',
    datosClave: ['8 pares', 'Calibre 22 AWG', '12,8 mm de diámetro', '300 V', 'Clasificación CMR'],
    imagenes: ['/img/productos/belden-1817r.webp'],
    descripcionLarga:
      'Cable multipar para interconectar equipo de audio: micrófonos, bocinas, amplificadores y consolas, ' +
      'en eventos en vivo o en estudio. Cada par va blindado por separado con cinta de aluminio y poliéster ' +
      'al 100% de cobertura y lleva su propia chaqueta de PVC, lo que facilita pelarlo y reduce la diafonía ' +
      'entre canales.\n\n' +
      'Sobre los ocho pares lleva un blindaje general Beldfoil, también al 100%, y una chaqueta exterior de ' +
      'PVC con cordón de rasgado. Está clasificado CMR para instalación en ductos verticales entre pisos.',
    especificaciones: [
      {
        titulo: 'Construcción',
        filas: [
          { etiqueta: 'Pares', valor: '8, calibre 22 AWG, 7 hilos de calibre 30, cobre estañado' },
          { etiqueta: 'Aislamiento', valor: 'Polipropileno de 0,25 mm' },
          { etiqueta: 'Blindaje por par', valor: 'Cinta de aluminio y poliéster, 100% de cobertura, con hilo de drenaje de 22 AWG' },
          { etiqueta: 'Blindaje general', valor: 'Cinta de aluminio y poliéster, 100%, con hilo de drenaje de 18 AWG' },
          { etiqueta: 'Chaqueta exterior', valor: 'PVC de 0,76 mm con cordón de rasgado' },
          { etiqueta: 'Diámetro total', valor: '12,8 mm' }
        ]
      },
      {
        titulo: 'Eléctricas',
        filas: [
          { etiqueta: 'Resistencia del conductor', valor: '14,8 Ω cada 300 m' },
          { etiqueta: 'Capacitancia entre conductores', valor: '100 pF/m' },
          { etiqueta: 'Impedancia característica', valor: '50 Ω' },
          { etiqueta: 'Velocidad de propagación', valor: '66%' },
          { etiqueta: 'Corriente máxima', valor: '1,45 A por conductor a 25 °C' },
          { etiqueta: 'Tensión', valor: '300 V, CMR' }
        ]
      },
      {
        titulo: 'Mecánicas y normas',
        filas: [
          { etiqueta: 'Temperatura de operación', valor: 'De −20 a +60 °C' },
          { etiqueta: 'Radio de curvatura mínimo', valor: '130 mm' },
          { etiqueta: 'Tensión máxima de jalado', valor: '110 kg' },
          { etiqueta: 'Peso', valor: '66 kg cada 300 m' },
          { etiqueta: 'Uso', valor: 'Interiores, incluido ducto vertical' },
          { etiqueta: 'Inflamabilidad', valor: 'UL 1666 Riser, FT4' },
          { etiqueta: 'Cumplimiento', valor: 'NEC artículo 800 CMR, marca CE, RoHS 2, WEEE' }
        ]
      }
    ]
  }
];
