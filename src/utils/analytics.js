/* ── Estadísticas de visitas (opcional, SIN cookies) ──
   Umami (recomendado, gratis) o Plausible. Ninguno usa cookies ni datos que
   identifiquen a la persona, así que cumple la Política de privacidad.

   Umami Cloud (cloud.umami.is) — .env:
     VITE_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-...   (Settings → Websites → Website ID)
     VITE_UMAMI_SRC=https://cloud.umami.is/script.js   (opcional; otro si es propio)
   Plausible — .env:
     VITE_ANALYTICS_DOMAIN=ecozonabolivia.com
     VITE_ANALYTICS_SRC=https://plausible.io/js/script.js   (opcional)
   Sin ninguna de las dos no se carga nada.

   Las páginas vistas se cuentan solas (también al navegar dentro de la
   tienda). Eventos: "Agregar al carrito", "Iniciar pago", "Compra". */

// cada variable por su nombre: con `import.meta.env` entero, Vite metería en
// el código público TODAS las variables VITE_ del .env
const UMAMI_ID = String(import.meta.env.VITE_UMAMI_WEBSITE_ID || "").trim();
const UMAMI_SRC = String(import.meta.env.VITE_UMAMI_SRC || "https://cloud.umami.is/script.js").trim();
const PLAUSIBLE_DOMAIN = String(import.meta.env.VITE_ANALYTICS_DOMAIN || "").trim();
const PLAUSIBLE_SRC = String(import.meta.env.VITE_ANALYTICS_SRC || "https://plausible.io/js/script.js").trim();

const SITE_HOST = (() => {
  try {
    const host = new URL(String(import.meta.env.VITE_FRONT_URL || "")).hostname.replace(/^www\./, "");
    return host && !/^\d+\.\d+\.\d+\.\d+$/.test(host) && host !== "localhost" ? `${host},www.${host}` : "";
  } catch {
    return "";
  }
})();

const provider = UMAMI_ID ? "umami" : PLAUSIBLE_DOMAIN ? "plausible" : null;
export const analyticsEnabled = Boolean(provider);

let started = false;
const queue = [];

export const initAnalytics = () => {
  if (!provider || started || typeof document === "undefined") return;
  started = true;
  const script = document.createElement("script");
  script.defer = true;
  if (provider === "umami") {
    script.src = UMAMI_SRC;
    script.dataset.websiteId = UMAMI_ID;
    // solo cuenta visitas en el dominio real (no en pruebas locales)
    if (SITE_HOST) script.dataset.domains = SITE_HOST;
    // eventos anteriores a que cargue el script
    script.onload = () => queue.splice(0).forEach(([event, props]) => window.umami?.track(event, props));
  } else {
    window.plausible =
      window.plausible ||
      function (...args) {
        (window.plausible.q = window.plausible.q || []).push(args);
      };
    script.src = PLAUSIBLE_SRC;
    script.dataset.domain = PLAUSIBLE_DOMAIN;
  }
  document.head.appendChild(script);
};

/* props: solo datos del pedido (nunca nombre, teléfono, correo ni dirección) */
export const track = (event, props) => {
  if (!provider) return;
  try {
    if (provider === "umami") {
      if (window.umami?.track) window.umami.track(event, props);
      else queue.push([event, props]);
    } else {
      window.plausible?.(event, props ? { props } : undefined);
    }
  } catch {
    // las estadísticas nunca deben romper la tienda
  }
};
