/*
  Catch AI · enlaces del sitio
  ---------------------------------------------------------------
  Este es el ÚNICO archivo que hay que tocar para cambiar enlaces.
  Lo usan la página principal, /links, /amazon y /paperback.

  - Un valor vacío ("") esconde su botón en el sitio.
  - Guarda los cambios en GitHub y el sitio se actualiza en 1–2 minutos.
  - Guía paso a paso de cada canal de pago: docs/PAGOS.md
*/
window.CATCH_AI = {
  siteUrl: "https://hoyarzun.github.io/catch-ai/",

  // Libro en Amazon (2ª edición). /amazon lleva al eBook y /paperback a la tapa blanda.
  amazon: {
    ebook: "https://www.amazon.com/dp/B0HVBPBGL4",
    paperback: "https://www.amazon.com/dp/B0HVHL7RLV",
    // Respaldo si algún enlace queda vacío: búsqueda del libro en Amazon
    search: "https://www.amazon.com/s?k=Catch+AI+Vision+on+AI+Humberto+Oyarzun"
  },

  // Otras tiendas, cuando el libro llegue a ellas. Ejemplo:
  // { name: "Apple Books", url: "https://books.apple.com/..." }
  stores: [],

  // Donaciones
  support: {
    // Enlace de pago para donaciones: USD 3, 5 o 10, con tarjeta o PayPal (creado el 15-dic-2026)
    paypal: "https://www.paypal.com/ncp/payment/PLB-PHRKQDSSCYKT",
    // PayPal.Me, para quien quiera donar otro monto (verificado el 15-dic-2026)
    paypalMe: "https://www.paypal.com/paypalme/HUMBERTO0864",
    wise: "",           // Link de tu Wisetag, por ejemplo "https://wise.com/pay/me/tuwisetag"
    worldUsername: "",  // Tu usuario de World App, sin @
    worldAddress: ""    // Tu dirección de billetera en World Chain (empieza con 0x)
  },

  // Contacto y servicios
  contact: {
    whatsapp: "56931081739", // solo números, con código de país
    booking: ""              // Link de agenda (Calendly, Google Calendar), opcional
  },
  coaching: {
    price: "USD 45"
  },

  // Perfiles del embudo. El orden de cada lista es el orden en pantalla.
  // icon: youtube | instagram | tiktok | linkedin | github | web | whatsapp | workana
  profiles: {
    creative: [
      { icon: "youtube", label: "YouTube", handle: "@AIOtrebmuh", url: "https://www.youtube.com/@AIOtrebmuh" },
      { icon: "instagram", label: "Instagram", handle: "@ai.otrebmuh", url: "https://www.instagram.com/ai.otrebmuh/" },
      { icon: "tiktok", label: "TikTok", handle: "@ai.otrebmuh", url: "https://www.tiktok.com/@ai.otrebmuh" }
    ],
    professional: [
      { icon: "linkedin", label: "LinkedIn", handle: "Humberto Oyarzún", url: "https://www.linkedin.com/in/humberto-ov" },
      { icon: "github", label: "GitHub", handle: "hoyarzun", url: "https://github.com/hoyarzun" }
      // Workana, cuando quieras sumarlo:
      // { icon: "workana", label: "Workana", handle: "Diseño y multimedia", url: "https://www.workana.com/freelancer/..." }
    ],
    araucania: [
      { icon: "web", label: "Araucan IA", handle: "araucania.github.io", url: "https://araucania.github.io/" },
      { icon: "linkedin", label: "LinkedIn", handle: "Araucan IA", url: "https://www.linkedin.com/company/araucan-ia/" },
      { icon: "instagram", label: "Instagram", handle: "@araucan.ia", url: "https://www.instagram.com/araucan.ia/" },
      { icon: "tiktok", label: "TikTok", handle: "@araucan.ia", url: "https://www.tiktok.com/@araucan.ia" }
    ]
  }
};
