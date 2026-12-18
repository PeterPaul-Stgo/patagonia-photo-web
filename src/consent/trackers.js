// Herramientas de seguimiento NO esenciales del sitio.
// Solo se cargan si el visitante dio su consentimiento para su categoría.
// Hoy el sitio no usa ninguna: deja los IDs vacíos ("") hasta que quieras activarlas.
export const GA_ID = ""; // Google Analytics 4, ej: "G-XXXXXXXXXX"
export const META_PIXEL_ID = ""; // Meta Pixel, ej: "1234567890123456"

const cargados = new Set();

function agregarScript(id, src) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

function borrarCookies(prefijos) {
  const host = window.location.hostname;
  const padre = "." + host.split(".").slice(-2).join(".");
  document.cookie.split(";").forEach((c) => {
    const nombre = c.split("=")[0].trim();
    if (!prefijos.some((p) => nombre.startsWith(p))) return;
    [null, host, "." + host, padre].forEach((d) => {
      document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` + (d ? `; domain=${d}` : "");
    });
  });
}

export const TRACKERS = [
  {
    id: "ga4",
    nombre: "Google Analytics 4",
    categoria: "analytics",
    activo: Boolean(GA_ID),
    cookies: [["_ga, _ga_*", "2 años", "Distinguen visitantes y sesiones para medir el uso del sitio."]],
    prefijos: ["_ga"],
    cargar() {
      window[`ga-disable-${GA_ID}`] = false;
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", GA_ID, { anonymize_ip: true });
      agregarScript("tracker-ga4", `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);
    },
    detener() {
      window[`ga-disable-${GA_ID}`] = true;
    },
  },
  {
    id: "meta-pixel",
    nombre: "Meta Pixel",
    categoria: "advertising",
    activo: Boolean(META_PIXEL_ID),
    cookies: [["_fbp", "3 meses", "Identifica el navegador para medir y optimizar anuncios."]],
    prefijos: ["_fbp", "_fbc"],
    cargar() {
      if (!window.fbq) {
        const f = (window.fbq = function () {
          f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments);
        });
        if (!window._fbq) window._fbq = f;
        f.push = f;
        f.loaded = true;
        f.version = "2.0";
        f.queue = [];
        agregarScript("tracker-meta-pixel", "https://connect.facebook.net/en_US/fbevents.js");
      }
      window.fbq("init", META_PIXEL_ID);
      window.fbq("track", "PageView");
    },
    detener() {
      if (window.fbq) window.fbq("consent", "revoke");
    },
  },
];

export function iniciarTracker(t) {
  if (cargados.has(t.id)) return;
  t.cargar();
  cargados.add(t.id);
}

// Detiene la herramienta y borra sus cookies. Devuelve true si estaba cargada.
export function detenerTracker(t) {
  const estaba = cargados.has(t.id);
  if (estaba) {
    t.detener();
    cargados.delete(t.id);
  }
  borrarCookies(t.prefijos);
  return estaba;
}
