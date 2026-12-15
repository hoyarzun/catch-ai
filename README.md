<div align="center">

<img src="assets/img/emblem.svg" alt="" width="96">

# Catch AI: Vision on AI · sitio del libro

**Sitio del libro de Humberto Oyarzún Valdebenito, y embudo hacia sus servicios, canales y formas de apoyo.**

[![Sitio en línea](https://img.shields.io/badge/sitio-hoyarzun.github.io%2Fcatch--ai-4325c1?style=flat-square)](https://hoyarzun.github.io/catch-ai/)
[![Versión](https://img.shields.io/badge/versión-1.2.0-b757d5?style=flat-square)](CHANGELOG.md)

</div>

<p align="center">
  <img src="docs/capturas/escritorio.jpg" alt="Portada del sitio en un computador" width="72%">
  &nbsp;
  <img src="docs/capturas/links-movil.jpg" alt="Página de enlaces en un celular" width="23%">
</p>

## Contenido

- [Enlaces para compartir](#enlaces-para-compartir)
- [Cambiar un enlace (Amazon, pagos, redes)](#cambiar-un-enlace-amazon-pagos-redes)
- [Qué tiene el sitio](#qué-tiene-el-sitio)
- [Contenido verificado con el libro](#contenido-verificado-con-el-libro)
- [Aspecto visual del sitio v1](#aspecto-visual-del-sitio-v1)
- [Emojis y licencias](#emojis-y-licencias)
- [Estructura del repositorio](#estructura-del-repositorio)
- [Trabajar en el sitio](#trabajar-en-el-sitio)
- [Identidad visual](#identidad-visual)
- [Publicación](#publicación)
- [Derechos y licencias](#derechos-y-licencias)

## Enlaces para compartir

| Enlace | A dónde lleva | Úsalo en |
| --- | --- | --- |
| <https://hoyarzun.github.io/catch-ai/> | Sitio del libro (inglés; se ve en español si el navegador está en español) | Ficha de autor, posts, firma de correo |
| <https://hoyarzun.github.io/catch-ai/?lang=es> | Sitio del libro en español | Público de Chile y Latinoamérica |
| <https://hoyarzun.github.io/catch-ai/amazon/> | eBook Kindle en Amazon | Posts, QR, descripciones de video |
| <https://hoyarzun.github.io/catch-ai/paperback/> | Tapa blanda en Amazon | Posts, QR, ferias |
| <https://hoyarzun.github.io/catch-ai/links/> | Todos tus enlaces en una página | Bio de Instagram, TikTok, YouTube y LinkedIn |

Los enlaces cortos `/amazon` y `/paperback` no cambian nunca: si Amazon cambia la ficha del libro (por ejemplo, con una nueva edición), cambias el destino en un solo archivo y todo lo que ya publicaste sigue funcionando. Al compartirlos en redes muestran la tarjeta del libro.

## Cambiar un enlace (Amazon, pagos, redes)

Todos los enlaces del sitio están en **un solo archivo**: [`assets/js/config.js`](assets/js/config.js). Lo usan la página principal, `/links`, `/amazon` y `/paperback`.

Desde la web de GitHub:

1. Abre `assets/js/config.js` y presiona el lápiz (**Edit this file**).
2. Cambia el texto entre comillas. Un valor vacío (`""`) esconde su botón en el sitio.
3. Presiona **Commit changes**. El sitio se actualiza en 1 o 2 minutos.

| Qué | Dónde en `config.js` |
| --- | --- |
| Ficha del eBook y de la tapa blanda | `amazon.ebook`, `amazon.paperback` |
| Otras tiendas (Draft2Digital, Apple Books, Kobo…) | `stores` (lista de `{ name, url }`) |
| Donaciones: PayPal (enlace de pago y PayPal.Me), Wise y Worldcoin (WLD) | `support.paypal`, `support.paypalMe`, `support.wise`, `support.worldUsername`, `support.worldAddress` |
| WhatsApp y agenda de llamadas | `contact.whatsapp`, `contact.booking` |
| Precio del Coaching de IA | `coaching.price` |
| Perfiles creativos, profesionales y de Araucan IA | `profiles.creative`, `profiles.professional`, `profiles.araucania` |

Cómo conseguir cada enlace de pago, paso a paso: [docs/PAGOS.md](docs/PAGOS.md).

## Qué tiene el sitio

Una página principal y una página de enlaces, en inglés y español (botón **ES / EN**). Todo va sobre **un solo fondo difuminado** (azul índigo a noche), sin fondos distintos por sección. La página principal sigue el orden del Google Site v1:

- **Portada:** cielo estrellado, la portada real con destellos ✨, el gancho de la contraportada (*This isn't just search. This thinks with me.*) y botones al eBook y a la tapa blanda.
- **Nube de palabras:** palabras de «atrapar» y del libro (*catch, detect, find, discover…*), en una pantalla de tableta.
- **Ebook:** la tarjeta turquesa del sitio v1 («Explora una guía visionaria…»), ahora con la portada real, la 2ª edición, ASIN, ISBN y botones de compra. La lista `stores` suma otras tiendas cuando existan.
- **La idea del libro:** la nota que abre el libro (la IA como el fuego de esta generación) y para quién es.
- **Galería:** las tres capturas de *aimademedoit* del sitio v1, tal como son, en una galería sobria. Son referencias de personas que piensan lo mismo, bajo el concepto de IA; no cambian el aspecto del sitio. Cada una se abre en tamaño completo.
- **Cuatro entradas a la IA:** los puntos principales del sitio v1 (*Entry level AI*, *AI for small business owners*, *Digital intelligence*, *More AI*), reescritos según lo que el libro cubre, con sus emojis 3D.
- **Dentro del libro:** los tres actos y los doce capítulos de la 2ª edición, con introducción (enero de 2023) y epílogo.
- **About:** el autor y sus perfiles profesionales.
- **Trabajemos juntos:** Coaching de IA (USD 45, por WhatsApp), Araucan IA y AI Otrebmuh, más el llamado «¿Te interesa? Agenda una llamada».
- **Canales:** el short de AI Otrebmuh y las redes de AI Otrebmuh y de Araucan IA (el video se carga desde YouTube solo al presionar reproducir).
- **Apoya este proyecto:** corazón verde y el enlace de pago de PayPal para donar USD 3, 5 o 10 con tarjeta o con PayPal, más PayPal.Me para otro monto. Al volver de PayPal, el sitio muestra un agradecimiento. Wise y Worldcoin (WLD) aparecen cuando su dato está en `config.js`.
- **Pie de página:** la firma del sitio v1.
- **Técnica:** HTML, CSS y JavaScript sin dependencias ni paso de compilación; tipografía alojada en el sitio; sin cookies ni rastreo; datos para buscadores (Open Graph y datos estructurados del libro); diseño adaptable a celulares y accesible con teclado.

## Contenido verificado con el libro

Los textos se revisaron contra la 2ª edición (PDF interior de 192 páginas, contraportada y registro de cambios del 8-dic-2026):

- Título, subtítulo, edición y créditos: página de título y de créditos del PDF interior.
- Capítulos y actos: índice del PDF interior y la introducción del libro (*Act I: The Awakening*, *Act II: The Mastery*, *Act III: The Vision*).
- Gancho y público: contraportada.
- Cambios respecto del sitio anterior: el libro no menciona RAG ni n8n, así que «Digital Intelligence» ahora describe lo que sí trae (stack personal, *Context River*, agentes livianos, Make o Zapier y *vibe coding*). La frase «AI for Small Business Owners: Simple, Profitable Systems» no es un título del libro; el punto se mantiene con los casos de pymes y las automatizaciones simples de los capítulos 4, 5, 8 y 12.
- Universidad: «Universidad Autónoma de Chile», como en la 2ª edición.
- Se corrigieron los enlaces de prueba del sitio anterior (WhatsApp de ejemplo y Calendly de ejemplo).

## Aspecto visual del sitio v1

La versión 1.2 deja **un solo fondo difuminado** para todo el sitio, en lugar de un fondo distinto por sección. Del Google Site «bookcai» se mantienen:

| En el sitio v1 | En este sitio | Archivo |
| --- | --- | --- |
| Fondo de estrellas brillantes | Cielo estrellado animado en la portada, que se desvanece hacia el fondo | CSS (`.stars`) |
| Foto de tableta con nube de palabras y ✨ | Nube de palabras en una tableta, con ✨ | HTML y CSS (`.cloud-band`) |
| Tarjeta «Ebook» turquesa | La misma tarjeta, con la portada real | CSS (`.ebook`) |
| Capturas de *aimademedoit* | Las mismas capturas, en una galería | `assets/img/gallery/` |
| Emojis de cada sección | Emojis 3D con licencia de uso comercial | `assets/emoji/` |

El fondo está en `body`, en `assets/css/styles.css`: un degradado vertical con brillos suaves. Las fotos y fondos propios de Google Sites no se copiaron, porque no está claro si se pueden usar fuera de Google Sites.

## Emojis y licencias

Los emojis del sitio v1 se ven con el diseño de Apple, que no tiene una licencia pública para usarse en un sitio comercial. Este sitio usa el diseño **Microsoft 3D Fluent**, que Emojipedia muestra entre sus diseños y que Microsoft publica con licencia **MIT**: se puede usar con fines personales y comerciales, siempre que se mantenga el aviso de la licencia.

- Archivos: `assets/emoji/*.webp` (192 × 192), convertidos desde el repositorio oficial [microsoft/fluentui-emoji](https://github.com/microsoft/fluentui-emoji).
- Licencia: [assets/emoji/LICENSE-fluentui-emoji.txt](assets/emoji/LICENSE-fluentui-emoji.txt). El pie de página menciona el origen.
- Emojis usados: ✨ destellos, 📓 cuaderno, 🔥 fuego, 📚 libros, 💯 cien puntos, 🤖 robot, ✅ marca de verificación y 💚 corazón verde.
- Para sumar otro emoji: descarga su versión *3D* desde ese repositorio, conviértela a WebP de 192 × 192 y guárdala en `assets/emoji/`.

## Estructura del repositorio

```text
.
├── index.html                 Página principal
├── links/index.html           Página de enlaces (para la bio de tus redes)
├── amazon/index.html          Enlace corto al eBook
├── paperback/index.html       Enlace corto a la tapa blanda
├── 404.html                   Página para enlaces rotos
├── favicon.ico
├── site.webmanifest           Ícono y colores al guardar el sitio en el celular
├── sitemap.xml                Mapa del sitio para buscadores
├── assets/
│   ├── js/config.js           ⭐ Todos los enlaces del sitio
│   ├── js/main.js             Enlaces, idioma, menú, video y botón de copiar
│   ├── css/styles.css         Estilos (colores y tipografía en :root)
│   ├── fonts/                 Inter (licencia SIL OFL 1.1)
│   ├── icons/                 Favicon e íconos de la app
│   ├── emoji/                 Emojis 3D (Microsoft Fluent, licencia MIT)
│   └── img/                   Portada, emblema, íconos, galería (gallery/) e imagen para redes
├── docs/
│   ├── PAGOS.md               Cómo conseguir cada enlace de pago
│   └── capturas/              Imágenes de este README
├── CHANGELOG.md               Historial de versiones
└── README.md
```

## Trabajar en el sitio

### Ver los cambios en tu computador

- Abre `index.html` con doble clic en tu navegador, o
- en VS Code, usa la extensión **Live Server** (**Go Live**), o
- desde una terminal en esta carpeta: `python -m http.server` y abre <http://localhost:8000>.

### Dónde cambiar cada cosa

| Qué | Dónde |
| --- | --- |
| Enlaces, precios y perfiles | `assets/js/config.js` |
| Textos en inglés | `index.html` y `links/index.html` |
| Textos en español | Objeto `ES` al inicio de `assets/js/main.js` (misma clave que el `data-i18n` del HTML) |
| Colores y tipografía | Variables de `:root` en `assets/css/styles.css` |
| Portada | `assets/img/cover.webp` (608 × 912), `cover-400.webp` y `cover.jpg` |
| Imagen al compartir en redes | `assets/img/og-catch-ai.jpg` (1200 × 630) |
| Fondo del sitio | Regla `body` de `assets/css/styles.css` |
| Imágenes de la galería | `assets/img/gallery/` y la sección `#gallery` de `index.html` |

### Con una nueva edición del libro

1. Cambia `amazon.ebook` y `amazon.paperback` en `config.js` (los enlaces cortos se actualizan solos).
2. Actualiza el ASIN, el ISBN y las páginas en la tarjeta «Ebook» de `index.html`, en las claves `ebook.*` de `assets/js/main.js` y en sus datos estructurados.
3. Reemplaza las imágenes de portada y la imagen para redes.
4. Anota la versión en `CHANGELOG.md`.

## Identidad visual

El diseño toma la portada de la 2ª edición y el estilo del Google Site anterior (ver [Aspecto visual del sitio v1](#aspecto-visual-del-sitio-v1)): un solo fondo difuminado de índigo a noche, tarjetas translúcidas y emojis 3D en los puntos principales.

| Color | Hex | Uso |
| --- | --- | --- |
| Noche | `#0b0930` | Final del fondo difuminado |
| Índigo | `#1d1a7c` → `#2d158d` | Inicio del fondo y degradados |
| Violeta | `#4325c1` | Degradados y acentos |
| Lila | `#efd1ff` | Gancho y textos destacados |
| Orquídea | `#b757d5` | Botones y bordes |
| Azul | `#4d79fc` | Brillos y acentos |
| Rosado | `#ff3d81` | Detalle del emblema |
| Cielo | `#b9ceff` | Etiquetas |
| Turquesa | `#0f2027` → `#2c5364` | Tarjeta «Ebook» del sitio v1 |

Tipografía: **Inter** (400 y 600) para textos e **Inter Display** (800) para títulos, como la portada.

## Publicación

GitHub Pages publica la rama `main` (carpeta raíz) en <https://hoyarzun.github.io/catch-ai/>, con HTTPS. Cada cambio en `main` se publica solo; el avance se ve en la pestaña **Actions**.

## Derechos y licencias

© 2025–2026 Humberto Oyarzún Valdebenito. El libro *Catch AI: Vision on AI*, su portada, los textos y las imágenes son del autor; todos los derechos reservados. Amazon y Kindle son marcas de Amazon.com, Inc. La tipografía Inter se distribuye bajo la licencia SIL Open Font License 1.1 (ver [assets/fonts/LICENSE-Inter.txt](assets/fonts/LICENSE-Inter.txt)). Los emojis 3D son de Microsoft Fluent Emoji, con licencia MIT (ver [assets/emoji/LICENSE-fluentui-emoji.txt](assets/emoji/LICENSE-fluentui-emoji.txt)). Las capturas de `assets/img/gallery` vienen del primer sitio del libro y se muestran solo como referencia.
