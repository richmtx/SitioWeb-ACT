# Sitio web de ACT

Sitio corporativo y catálogo de equipo profesional para radio y televisión de **ACT, Audio y Consultoría en Televisión Digital Terrestre S.A. de C.V.** (Ciudad de México).

**https://act-tdt.com**

![Portada del sitio de ACT](docs/captura-inicio.png)

Desarrollado por el Centro de Innovación Tecnológica del Instituto Tecnológico de Durango, bajo convenio de colaboración con ACT.

## Qué incluye

- Catálogo de productos con especificaciones, tablas de modelos y fichas técnicas en PDF
- Página de detalle por producto, con galería de imágenes
- Solicitud de cotización: los equipos se agregan desde el catálogo y se envían juntos
- Formulario de contacto
- Los dos formularios escriben en una hoja de cálculo de Google, mediante Apps Script
- Botón flotante de WhatsApp

## Stack

- Angular 19, componentes standalone y signals
- Prerenderizado estático (`outputMode: "static"`), sin servidor
- Cloudflare Workers sirviendo los archivos estáticos
- CSS propio, sin librerías de interfaz

## Correr en local

```bash
npm install
npm start
```

Queda en `http://localhost:4200`.

## Compilar

```bash
npm run build
```

Genera las rutas prerenderizadas en `dist/sw-act/browser/`. El script de `postbuild` (`tools/sitemap.mjs`) escribe el `sitemap.xml` y copia la página 404 a la raíz de la salida.

## Despliegue

Automático: cada push a `master` dispara una compilación en Cloudflare Workers Builds. La configuración del Worker está en `wrangler.jsonc`.

## Estructura

| Carpeta | Contenido |
|---|---|
| `src/app/pages/` | Una carpeta por página, con sus secciones |
| `src/app/components/` | Componentes compartidos |
| `src/app/data/productos.data.ts` | El catálogo completo. Aquí se agregan y editan los productos |
| `src/app/core/` | Configuración del sitio, estrategia de títulos y etiquetas SEO |
| `public/img/productos/` | Fotografías de producto |
| `public/fichas/` | Fichas técnicas en PDF |
| `tools/` | Scripts que corren después de compilar |

## Convenciones

**Las fotografías de producto van sobre fondo blanco puro.** Las tarjetas del catálogo aplican `mix-blend-mode: multiply`, así que una foto con fondo gris o negro aparece con un recuadro sucio alrededor. Tamaño de referencia: 1100 × 825 px.

**El catálogo se edita en `productos.data.ts`.** Los comentarios de ese archivo documentan de dónde salió cada dato y qué información quedó pendiente de confirmar con el fabricante. Conviene conservarlos al agregar productos.

**Mensajes de commit** en español, en una sola línea, con prefijo: `feat:`, `fix:`, `chore:`, `docs:`.

## Créditos

Código desarrollado en el CIT del Instituto Tecnológico de Durango. El contenido, las marcas, las fotografías y las fichas técnicas pertenecen a ACT y a sus respectivos fabricantes.
