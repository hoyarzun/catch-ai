# Historial de cambios

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/). Las versiones siguen [Versionado Semántico](https://semver.org/lang/es/).

## [1.2.0] - 2026-12-15

Un solo fondo, galería de referencias y enlace de pago para donaciones.

### Agregado

- Enlace de pago de PayPal para donaciones, con montos de USD 3, 5 o 10 y pago con tarjeta o con PayPal (`support.paypal`). PayPal.Me queda como opción para otro monto (`support.paypalMe`).
- Agradecimiento en la sección de donaciones al volver de PayPal (`?thanks=1`).
- Galería con las tres capturas de *aimademedoit* del sitio v1, como referencias de personas que piensan lo mismo bajo el concepto de IA (`assets/img/gallery`). Cada una se abre en tamaño completo.

### Cambiado

- Todo el sitio va sobre un solo fondo difuminado; las secciones ya no tienen fondo propio.
- La introducción del libro y el texto del autor dicen «enero de 2023».
- «La idea del libro» queda en una columna, sin la conversación rehecha en HTML.
- Los cuatro puntos principales comparten un mismo estilo de tarjeta.

### Quitado

- Fondos y texturas por sección: montañas con niebla, pizarra, cielo con cumbres, red neuronal, nubes, pergamino, arena, ondas metálicas y madera carbonizada.

## [1.1.0] - 2026-12-15

Rediseño visual con el aspecto del Google Site v1.

### Agregado

- Nube de palabras en una tableta con destellos ✨, como la primera imagen del encabezado v1.
- Tarjeta «Ebook» del sitio v1 (texto original y degradado turquesa), ahora con la portada real, ASIN, ISBN y botones de compra, sobre montañas con niebla.
- La conversación con la IA *aimademedoit* del sitio v1, rehecha en HTML sobre una pizarra verde junto a la idea del libro.
- Fondos originales para cada sección: cielo con cumbres nevadas, red neuronal, nubes, pergamino, arena oscura, ondas metálicas y madera carbonizada (`assets/img`).
- Emojis 3D de Microsoft Fluent (licencia MIT) en la portada, el Ebook, la idea del libro, los cuatro puntos principales, las donaciones, la página de enlaces y el pie (`assets/emoji`, con su licencia).
- Verificación de PayPal con el conector, anotada en `docs/PAGOS.md`.

### Cambiado

- Orden de las secciones como en el sitio v1: portada, nube de palabras, Ebook, idea, puntos principales, contenido, About, servicios, canales, donaciones y pie.
- La sección «Formatos» quedó dentro de la tarjeta «Ebook».
- El short de AI Otrebmuh pasó a «Canales», como en el sitio v1; los perfiles profesionales quedaron en «About».
- «Canales» va antes de las donaciones, como en el sitio v1.

## [1.0.0] - 2026-12-10

Primera versión del sitio del libro en GitHub Pages, a partir del Google Site «bookcai».

### Agregado

- Página principal en inglés y español con la portada real de la 2ª edición, la idea del libro, cuatro entradas a la IA, los tres actos y doce capítulos, formatos, autor, servicios, donaciones y canales.
- Página de enlaces `/links` para la bio de las redes, con perfiles creativos (AI Otrebmuh), profesionales y de Araucan IA.
- Enlaces cortos `/amazon` (eBook) y `/paperback` (tapa blanda) que se actualizan desde un solo archivo.
- `assets/js/config.js` con todos los enlaces: Amazon, otras tiendas, PayPal, Wise, Worldcoin (WLD), WhatsApp, agenda y perfiles.
- Guía de canales de pago en `docs/PAGOS.md`.
- Imagen para compartir en redes, íconos de la app, datos estructurados del libro y mapa del sitio.

### Cambiado respecto del Google Site

- Textos verificados con la 2ª edición: «Digital Intelligence» ya no menciona RAG ni n8n (el libro no los trata) y «AI for Small Business Owners» se basa en los capítulos 4, 5, 8 y 12.
- El libro aparece con portada, descripción y botones de compra (antes no estaban).
- «AI Coaching» y «¿Te interesa el producto?» ahora llevan a tu WhatsApp real (antes, un número y un Calendly de ejemplo).
- «Channels» ahora enlaza a cada perfil.
- Pie de página con el año actual.
