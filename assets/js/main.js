/*
  Catch AI · comportamiento del sitio
  - Pone los enlaces de assets/js/config.js en los botones (data-link, data-wa…)
  - Esconde los botones cuyo enlace está vacío (data-requires)
  - Dibuja las listas de perfiles (data-profiles) y otras tiendas (data-stores)
  - Cambia el idioma entre inglés y español (data-i18n)
  - Menú en celulares, video de YouTube bajo demanda y botón de copiar
*/
(function () {
  "use strict";

  var CFG = window.CATCH_AI || {};
  var root = document.documentElement;
  var BASE = root.getAttribute("data-base") || "";
  var ICONS = BASE + "assets/img/icons.svg";
  var STORE_KEY = "catchai-lang";

  /* ---------- Textos en español (el HTML trae el inglés) ---------- */
  var ES = {
    "skip": "Saltar al contenido",
    "menu.open": "Abrir menú",
    "menu.close": "Cerrar menú",
    "nav.inside": "Contenido",
    "nav.author": "Autor",
    "nav.work": "Trabajemos",
    "nav.support": "Apoyar",
    "nav.links": "Enlaces",
    "nav.get": "Comprar el libro",

    "hero.hook": "No es solo una búsqueda.<br>Piensa conmigo.",
    "hero.lead": "La historia real de un emprendedor chileno que conoció la IA una noche de verano en Coyhaique y la convirtió en herramientas de todos los días para estudiar, trabajar y llevar un pequeño negocio. No es un manual técnico: es lo que de verdad funciona.",
    "cta.ebook": "eBook Kindle",
    "cta.paperback": "Tapa blanda",
    "hero.meta": "Segunda edición · 2026 · En Amazon · Libro en inglés",
    "hero.coverAlt": "Portada de Catch AI: Vision on AI, de Humberto Oyarzún Valdebenito",
    "hero.more": "Descubre el libro ↓",
    "cta.ebookAmazon": "eBook Kindle en Amazon",
    "cta.paperbackAmazon": "Tapa blanda en Amazon",

    "ebook.lead": "Explora una guía visionaria impulsada por inteligencia artificial. Conecta ideas, descubre herramientas y transforma tu forma de pensar.",
    "ebook.note": "<strong>Segunda edición · 2026.</strong> Esta edición convierte las notas visuales de la primera en figuras y diagramas, y revisa el texto.",
    "ebook.ebookLabel": "eBook Kindle",
    "ebook.paperbackLabel": "Tapa blanda",
    "ebook.paperbackMeta": "6 × 9 pulgadas · 192 páginas · ISBN 9798150495388",
    "ebook.stores": "También disponible en:",

    "gallery.kicker": "Galería",
    "gallery.title": "Mentes afines, a través de la IA",
    "gallery.lead": "Referencias de personas que piensan lo mismo, bajo el concepto de IA. Vienen de la primera versión de este sitio.",
    "gallery.alt1": "Encabezado del perfil de aimademedoit",
    "gallery.alt2": "Búsqueda de aimademedoit con un resultado llamado AI",
    "gallery.alt3": "Mensaje: «Si pudieras estimar/exagerar una edad, ¿cuánto sería lo que una persona debe tener para saber más que tú en alguna temática o especialidad?»",

    "idea.kicker": "La idea del libro",
    "idea.title": "La IA es el fuego de esta generación",
    "idea.quote": "“«Catch AI» no es un manual técnico más sobre inteligencia artificial. Es el testimonio real de un emprendedor chileno que descubrió, experimentó y domesticó una de las tecnologías más transformadoras de nuestra era. Este libro nace de una necesidad urgente: democratizar el conocimiento sobre IA para que no sea privilegio de unos pocos, sino herramienta de muchos. La tesis central: La inteligencia artificial es para esta generación lo que el fuego fue para nuestros ancestros: un elemento que puede calentar o quemar, iluminar u opacar, dependiendo de cómo lo comprendamos y utilicemos. No se trata de temerle ni de adorarle ciegamente, sino de aprender a convivir con ella, aprovecharla y, sobre todo, mantener nuestra humanidad en el proceso.”",
    "idea.caption": "De la nota que abre el libro.",
    "idea.audience": "<strong>Para quién es:</strong> para la persona escéptica, para quien está en contra de la IA, para quien busca nuevos puntos de vista o para quien quiere un archivo de cómo ha evolucionado esta “nueva” tecnología desde 2023.",

    "topics.kicker": "Lo que vas a encontrar",
    "topics.title": "Cuatro entradas a la IA",
    "topics.p1.title": "IA para empezar",
    "topics.p1.text": "La experiencia de uso explicada en simple para quienes recién parten: lo esencial, sin tecnicismos.",
    "topics.p1.ref": "Capítulo 3 · AI for Real Humans",
    "topics.p2.title": "IA para dueños de pymes",
    "topics.p2.text": "Primero, sistemas simples: casos reales de pequeños negocios del sur de Chile, automatizaciones pequeñas y confiables antes que grandes promesas, y cuándo usar modelos en la nube o locales.",
    "topics.p2.ref": "Capítulos 4, 5, 8 y 12",
    "topics.p3.title": "Inteligencia digital",
    "topics.p3.text": "Tu stack personal de IA y su capa de automatización: voz y teclado, un “Context River” para tus notas, agentes livianos, flujos en Make o Zapier y el “vibe coding”.",
    "topics.p3.ref": "Capítulos 4, 5 y 8",
    "topics.p4.title": "Más IA: el activo del mañana",
    "topics.p4.text": "Una mirada hacia adelante, con responsabilidad: tendencias emergentes, tu ventaja competitiva y lo que aún no sabemos, desde alucinaciones y desinformación hasta límites del hardware y reglas que cambian.",
    "topics.p4.ref": "Capítulos 9 a 12",

    "inside.kicker": "Dentro del libro",
    "inside.title": "Tres actos, doce capítulos",
    "inside.lead": "Cada capítulo termina con acciones y una pregunta que responde el siguiente.",
    "inside.intro": "Introducción",
    "inside.introText": "Dónde empezó todo: enero de 2023.",
    "act1.label": "Acto I · Capítulos 1–4",
    "act1.desc": "Mentalidad y bases.",
    "act2.label": "Acto II · Capítulos 5–8",
    "act2.desc": "Flujos de trabajo avanzados.",
    "act3.label": "Acto III · Capítulos 9–12",
    "act3.desc": "Mirar hacia adelante, con responsabilidad.",
    "ch1": "Una noche de verano en Coyhaique, un laptop y un primer prompt, cuando aún no existía la app oficial de ChatGPT.",
    "ch2": "El mapa de 2025, de ChatGPT y Gemini a NotebookLM y Kling AI, visto desde el escritorio de un emprendedor en Temuco.",
    "ch3": "Lo esencial, sin tecnicismos. La IA es fuego, no fuegos artificiales.",
    "ch4": "Capas, no logos: voz o teclado, un Context River para tus notas y una capa de automatización.",
    "ch5": "El arsenal completo y cómo mantener su fuego bajo control en un día lleno.",
    "ch6": "Sprints de estudio, comidas, contenido de entrenamiento y un ritmo de consultoría: lo que cambió tras semanas de uso real.",
    "ch7": "Muestra + brecha, la escalera iterativa y el cambio entre modelos.",
    "ch8": "Conectar las piezas: flujos de captura de leads con Make o Zapier, puestos a prueba con lo que necesitan las pymes reales. La maestría es coherencia, no control.",
    "ch9": "Lo que viene, mirado desde necesidades reales de La Araucanía.",
    "ch10": "Hábitos que convierten lo que ves en el horizonte en trabajo que puedes entregar, y cómo nació Araucan IA.",
    "ch11": "Alucinaciones, desinformación, límites del hardware y reglas que cambian, y cómo seguir avanzando igual.",
    "ch12": "De Temuco al mundo: una buena pregunta puede acortar distancias más que las millas de avión.",
    "inside.epilogue": "Epílogo",
    "inside.epilogueText": "Dos preguntas: ¿cómo cambió la IA tu forma de trabajar y de pensar? ¿Cómo equilibras la automatización con la creatividad humana?",

    "author.kicker": "Sobre el autor",
    "author.p1": "Emprendedor chileno de Temuco. Conoció la IA una noche de verano en Coyhaique, en enero de 2023, mientras estudiaba Ingeniería Comercial en la Universidad Autónoma de Chile, y no se detuvo.",
    "author.p2": "Hoy dirige <strong>Araucan IA</strong>, que crea contenido con IA para pymes, y <strong>AI Otrebmuh</strong>, su canal creativo de IA. <em>Catch AI</em> es su primer libro.",
    "author.play": "Reproducir el short de AI Otrebmuh en YouTube",
    "author.video": "Un short de AI Otrebmuh. El video se carga desde YouTube al presionar reproducir.",

    "work.kicker": "Trabajemos juntos",
    "work.title": "Del libro a tu día a día",
    "work.lead": "El mismo enfoque, aplicado a ti o a tu negocio.",
    "work.coaching.title": "Coaching de IA",
    "work.coaching.text": "Sesión de consultoría personalizada en línea.",
    "work.coaching.li1": "Remota",
    "work.coaching.li2": "Explicación simple",
    "work.coaching.li3": "Recursos",
    "work.coaching.per": "por sesión",
    "work.coaching.cta": "Agéndala por WhatsApp",
    "work.araucania.text": "Contenido con IA para pymes: videos, imágenes, voces y logos, revisados por personas.",
    "work.araucania.cta": "Visitar Araucan IA",
    "work.otrebmuh.text": "Contenido creativo con IA. Sigue el canal o pide una pieza a medida para tu proyecto.",
    "work.otrebmuh.cta": "Pedir una pieza a medida",
    "work.call.title": "¿Te interesa?",
    "work.call.text": "Agenda una llamada para resolver tus dudas y ver si es lo que necesitas.",
    "work.call.booking": "Elegir un horario",
    "work.call.cta": "Agendar llamada",

    "support.kicker": "Apoya este proyecto",
    "support.title": "Que el fuego siga encendido",
    "support.lead": "¿Te gustó el contenido? Puedes hacer una donación voluntaria para apoyar nuevas publicaciones como esta.",
    "support.paypal": "Elige USD 3, 5 o 10 y paga con tarjeta o con PayPal.",
    "support.paypalCta": "Donar con PayPal",
    "support.paypalMe": "¿Otro monto?",
    "support.received": "¡Gracias por tu apoyo! Tu aporte ayuda a que existan nuevas publicaciones.",
    "support.wise": "Si usas Wise, envíalo a mi Wisetag en segundos.",
    "support.wiseCta": "Enviar con Wise",
    "support.world": "Desde World App, envía WLD a mi usuario. Desde otra billetera, usa la dirección en World Chain.",
    "support.worldUser": "Usuario de World App",
    "support.worldAddress": "Dirección · red World Chain",
    "support.worldWarn": "Envía solo por la red World Chain: lo que se envía por otra red se puede perder.",
    "support.copy": "Copiar",
    "support.copied": "Copiado",
    "support.thanks": "Gracias por ayudar a compartir la IA con más personas",

    "channels.kicker": "Sígueme",
    "channels.title": "Canales",
    "channels.creative": "· creativo",
    "channels.professional": "Profesional",
    "channels.araucania": "Equipo Araucan IA",
    "channels.all": "Todos mis enlaces en una página",

    "footer.rights": "© 2025–2026 Humberto Oyarzún Valdebenito. Catch AI: Vision on AI. Todos los derechos reservados.",
    "footer.short": "Enlaces cortos:",
    "footer.emoji": "Emojis 3D: <a href=\"https://github.com/microsoft/fluentui-emoji\">Microsoft Fluent Emoji</a> (licencia MIT).",

    /* /links */
    "links.bio": "Autor de <em>Catch AI: Vision on AI</em> · Araucan IA · AI Otrebmuh",
    "links.book": "El libro",
    "links.ebook": "Catch AI · eBook Kindle",
    "links.paperback": "Catch AI · Tapa blanda",
    "links.amazon": "En Amazon",
    "links.site": "Sitio del libro",
    "links.siteHandle": "Capítulos, autor y más",
    "links.creative": "Creativo · AI Otrebmuh",
    "links.professional": "Profesional",
    "links.araucania": "Equipo Araucan IA",
    "links.work": "Trabajemos",
    "links.coaching": "Coaching de IA por WhatsApp",
    "links.support": "Apoya el proyecto",
    "links.paypalHandle": "USD 3, 5 o 10 · tarjeta o PayPal",
    "links.wiseHandle": "Desde tu cuenta Wise",
    "links.world": "Worldcoin (WLD)",
    "links.worldHandle": "Usuario y dirección"
  };

  var TITLES = {
    en: { home: "Catch AI: Vision on AI · a book by Humberto Oyarzún Valdebenito", links: "Humberto Oyarzún · Catch AI links" },
    es: { home: "Catch AI: Vision on AI · un libro de Humberto Oyarzún Valdebenito", links: "Humberto Oyarzún · Enlaces de Catch AI" }
  };
  var DESCRIPTIONS = {
    en: "The real story of a Chilean entrepreneur who turned AI into everyday tools. Catch AI: Vision on AI, second edition (2026): Kindle eBook and paperback on Amazon.",
    es: "La historia real de un emprendedor chileno que convirtió la IA en herramientas de todos los días. Catch AI: Vision on AI, segunda edición (2026): eBook Kindle y tapa blanda en Amazon."
  };
  var WA_TEXT = {
    en: {
      coaching: "Hi Humberto! I'd like to book an AI Coaching session (I found you through the Catch AI website).",
      otrebmuh: "Hi Humberto! I'd like a custom AI Otrebmuh piece for my project.",
      call: "Hi Humberto! I'd like to schedule a call to clear a few doubts.",
      hello: "Hi Humberto! I found you through Catch AI."
    },
    es: {
      coaching: "¡Hola Humberto! Quiero agendar una sesión de Coaching de IA (vengo del sitio de Catch AI).",
      otrebmuh: "¡Hola Humberto! Me interesa una pieza a medida de AI Otrebmuh para mi proyecto.",
      call: "¡Hola Humberto! Quiero agendar una llamada para resolver algunas dudas.",
      hello: "¡Hola Humberto! Te encontré por Catch AI."
    }
  };
  var ICON_BY_KIND = {
    youtube: "i-play", instagram: "i-camera", tiktok: "i-note", linkedin: "i-briefcase",
    github: "i-code", web: "i-globe", whatsapp: "i-chat", workana: "i-laptop", book: "i-book"
  };

  var lang = "en";

  /* ---------- Utilidades ---------- */
  function get(path) {
    return String(path || "").split(".").reduce(function (obj, key) {
      return obj && obj[key] !== undefined ? obj[key] : "";
    }, CFG);
  }
  function filled(value) {
    return typeof value === "string" ? value.trim() !== "" : Boolean(value);
  }
  function svgIcon(id) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("aria-hidden", "true");
    var use = document.createElementNS(ns, "use");
    use.setAttribute("href", ICONS + "#" + id);
    svg.appendChild(use);
    return svg;
  }
  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* sin almacenamiento */ }
  }
  function waUrl(kind) {
    var number = String(get("contact.whatsapp")).replace(/\D/g, "");
    if (!number) return "";
    var text = (WA_TEXT[lang] && WA_TEXT[lang][kind]) || WA_TEXT.en.hello;
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
  }

  /* ---------- Enlaces desde config.js ---------- */
  function applyLinks() {
    document.querySelectorAll("[data-link]").forEach(function (el) {
      var value = get(el.getAttribute("data-link"));
      if (filled(value)) {
        el.setAttribute("href", value);
        el.hidden = false;
      } else if (/^amazon\./.test(el.getAttribute("data-link")) && filled(get("amazon.search"))) {
        el.setAttribute("href", get("amazon.search"));
      } else {
        el.hidden = true;
      }
    });
    document.querySelectorAll("[data-requires]").forEach(function (el) {
      el.hidden = !filled(get(el.getAttribute("data-requires")));
    });
    document.querySelectorAll("[data-requires-any]").forEach(function (el) {
      var keys = el.getAttribute("data-requires-any").split(/\s+/);
      el.hidden = !keys.some(function (k) { return filled(get(k)); });
    });
    document.querySelectorAll("[data-config]").forEach(function (el) {
      var value = get(el.getAttribute("data-config"));
      if (filled(value)) el.textContent = (el.getAttribute("data-prefix") || "") + value;
    });
    applyWhatsApp();
  }
  function applyWhatsApp() {
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var url = waUrl(el.getAttribute("data-wa"));
      if (url) el.setAttribute("href", url); else el.hidden = true;
    });
  }

  /* ---------- Perfiles y tiendas ---------- */
  function profileLink(p) {
    var a = document.createElement("a");
    a.className = "profile";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";
    var icon = document.createElement("span");
    icon.className = "profile__icon";
    icon.appendChild(svgIcon(ICON_BY_KIND[p.icon] || "i-link"));
    var text = document.createElement("span");
    text.className = "profile__text";
    var label = document.createElement("span");
    label.className = "profile__label";
    label.textContent = p.label;
    text.appendChild(label);
    if (p.handle) {
      var handle = document.createElement("span");
      handle.className = "profile__handle";
      handle.textContent = p.handle;
      text.appendChild(handle);
    }
    a.appendChild(icon);
    a.appendChild(text);
    return a;
  }
  function renderProfiles() {
    document.querySelectorAll("[data-profiles]").forEach(function (box) {
      var list = (CFG.profiles && CFG.profiles[box.getAttribute("data-profiles")]) || [];
      var valid = list.filter(function (p) { return p && filled(p.url); });
      if (!valid.length) return;
      box.textContent = "";
      valid.forEach(function (p) {
        var link = profileLink(p);
        if (box.tagName === "UL") {
          var li = document.createElement("li");
          li.appendChild(link);
          box.appendChild(li);
        } else {
          box.appendChild(link);
        }
      });
    });
  }
  function renderStores() {
    var box = document.querySelector("[data-stores]");
    if (!box) return;
    var stores = (CFG.stores || []).filter(function (s) { return s && filled(s.url) && filled(s.name); });
    if (!stores.length) return;
    var ul = box.querySelector("ul");
    stores.forEach(function (s) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.className = "btn btn--ghost btn--sm";
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = s.name;
      li.appendChild(a);
      ul.appendChild(li);
    });
    box.hidden = false;
  }

  /* ---------- Idioma ---------- */
  function rememberEnglish() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (!el.hasAttribute("data-en")) el.setAttribute("data-en", el.innerHTML);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      if (!el.hasAttribute("data-en-aria")) el.setAttribute("data-en-aria", el.getAttribute("aria-label") || "");
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      if (!el.hasAttribute("data-en-alt")) el.setAttribute("data-en-alt", el.getAttribute("alt") || "");
    });
  }
  function setLanguage(next, save) {
    lang = next === "es" ? "es" : "en";
    root.lang = lang;
    var es = lang === "es";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.innerHTML = es && ES[key] !== undefined ? ES[key] : el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      el.setAttribute("aria-label", es && ES[key] ? ES[key] : el.getAttribute("data-en-aria"));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      el.setAttribute("alt", es && ES[key] ? ES[key] : el.getAttribute("data-en-alt"));
    });
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.textContent = es ? "EN" : "ES";
      btn.setAttribute("aria-label", es ? "Read in English" : "Leer en español");
      btn.setAttribute("lang", es ? "en" : "es");
    });
    var page = root.getAttribute("data-page") || "home";
    if (TITLES[lang][page]) document.title = TITLES[lang][page];
    var desc = document.querySelector('meta[name="description"]');
    if (desc && page === "home") desc.setAttribute("content", DESCRIPTIONS[lang]);
    applyWhatsApp();
    if (save) storageSet(STORE_KEY, lang);
  }
  function initialLanguage() {
    var param = new URLSearchParams(window.location.search).get("lang");
    if (param === "es" || param === "en") return param;
    var saved = storageGet(STORE_KEY);
    if (saved === "es" || saved === "en") return saved;
    var prefs = navigator.languages || [navigator.language || "en"];
    return prefs.some(function (l) { return /^es\b/i.test(l); }) ? "es" : "en";
  }

  /* ---------- Menú en celulares ---------- */
  function initMenu() {
    var btn = document.querySelector(".menu-btn");
    var nav = document.getElementById("nav");
    if (!btn || !nav) return;
    function close() {
      nav.classList.remove("is-open");
      btn.setAttribute("aria-expanded", "false");
    }
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
      btn.setAttribute("aria-label", lang === "es" ? (open ? ES["menu.close"] : ES["menu.open"]) : (open ? "Close menu" : "Open menu"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });
  }

  /* ---------- Video de YouTube bajo demanda ---------- */
  function initVideo() {
    document.querySelectorAll(".lite-yt[data-yt]").forEach(function (btn) {
      var id = btn.getAttribute("data-yt");
      btn.style.setProperty("--thumb", "url('https://i.ytimg.com/vi/" + id + "/hqdefault.jpg')");
      btn.addEventListener("click", function () {
        var box = document.createElement("div");
        box.className = "lite-yt";
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0";
        iframe.title = "AI Otrebmuh · YouTube";
        iframe.allow = "accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        box.appendChild(iframe);
        btn.replaceWith(box);
      }, { once: true });
    });
  }

  /* ---------- Copiar al portapapeles ---------- */
  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = get(btn.getAttribute("data-copy"));
        if (!filled(value)) return;
        var done = function () {
          btn.classList.add("is-done");
          var original = btn.getAttribute("aria-label");
          btn.setAttribute("aria-label", lang === "es" ? ES["support.copied"] : "Copied");
          setTimeout(function () {
            btn.classList.remove("is-done");
            btn.setAttribute("aria-label", original);
          }, 1800);
        };
        if (navigator.clipboard && window.isSecureContext) {
          navigator.clipboard.writeText(value).then(done, function () {});
        } else {
          var ta = document.createElement("textarea");
          ta.value = value;
          ta.setAttribute("readonly", "");
          ta.style.position = "absolute";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { /* sin portapapeles */ }
          ta.remove();
        }
      });
    });
  }

  /* ---------- Datos estructurados (buscadores) ---------- */
  function injectStructuredData() {
    if ((root.getAttribute("data-page") || "home") !== "home") return;
    var site = get("siteUrl") || "https://hoyarzun.github.io/catch-ai/";
    var asin = (String(get("amazon.ebook")).match(/\/dp\/([A-Z0-9]{10})/) || [])[1];
    var sameAs = [];
    ["creative", "professional", "araucania"].forEach(function (k) {
      ((CFG.profiles && CFG.profiles[k]) || []).forEach(function (p) { if (p && filled(p.url)) sameAs.push(p.url); });
    });
    var formats = [];
    if (filled(get("amazon.ebook"))) {
      var ebook = { "@type": "Book", "bookFormat": "https://schema.org/EBook", "name": "Catch AI: Vision on AI (Kindle eBook)", "url": get("amazon.ebook") };
      if (asin) ebook.identifier = { "@type": "PropertyValue", "propertyID": "ASIN", "value": asin };
      formats.push(ebook);
    }
    if (filled(get("amazon.paperback"))) {
      formats.push({ "@type": "Book", "bookFormat": "https://schema.org/Paperback", "name": "Catch AI: Vision on AI (Paperback)", "isbn": "9798150495388", "numberOfPages": 192, "url": get("amazon.paperback") });
    }
    var data = {
      "@context": "https://schema.org",
      "@type": "Book",
      "name": "Catch AI: Vision on AI",
      "alternateName": "Catch AI",
      "bookEdition": "Second edition",
      "inLanguage": "en",
      "url": site,
      "image": site + "assets/img/cover.jpg",
      "description": DESCRIPTIONS.en,
      "author": { "@type": "Person", "name": "Humberto Oyarzún Valdebenito", "url": site, "sameAs": sameAs },
      "workExample": formats
    };
    var script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /* ---------- Gracias, al volver desde PayPal (?thanks=1) ---------- */
  function initThanks() {
    var params = new URLSearchParams(window.location.search);
    if (params.get("thanks") !== "1") return;
    document.querySelectorAll("[data-thanks]").forEach(function (el) { el.hidden = false; });
    params.delete("thanks");
    var query = params.toString();
    try {
      history.replaceState(null, "", window.location.pathname + (query ? "?" + query : "") + window.location.hash);
    } catch (e) { /* sin historial: se queda la URL */ }
  }

  /* ---------- Inicio ---------- */
  function init() {
    applyLinks();
    renderProfiles();
    renderStores();
    rememberEnglish();
    setLanguage(initialLanguage(), false);
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () { setLanguage(lang === "es" ? "en" : "es", true); });
    });
    initMenu();
    initVideo();
    initCopy();
    initThanks();
    injectStructuredData();
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
