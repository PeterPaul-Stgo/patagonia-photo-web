import { useEffect, useMemo, useRef, useState } from "react";
import { B, C } from "./theme";
import { ConsentProvider } from "./consent/ConsentContext";
import { useConsent } from "./consent/consentStore";
import CookieBanner from "./components/CookieBanner";
import CookiePreferences from "./components/CookiePreferences";
import { CookiePolicy, PrivacyPolicy } from "./components/LegalPages";

// FOTOS: están en /public/fotos. Para cambiar una, reemplaza el archivo o edita la ruta aquí.
// "cat" puede ser "Lifestyle", "Naturaleza" o "Paisajes".
const FOTOS = {
  hero: "/fotos/hero.jpg",
  creador: "",
  portafolio: [
    { src: "/fotos/personas-1.jpg", cat: "Lifestyle", alt: "Persona con la bandera de Chile frente a una laguna turquesa y cumbres nevadas" },
    { src: "/fotos/naturaleza-1.jpg", cat: "Naturaleza", alt: "Dos faisanes sobre el pasto" },
    { src: "/fotos/paisajes-1.jpg", cat: "Paisajes", alt: "Laguna turquesa bajo cumbres nevadas" },
    { src: "/fotos/personas-2.jpg", cat: "Lifestyle", alt: "Salto al agua con luz dorada" },
    { src: "/fotos/naturaleza-2.jpg", cat: "Naturaleza", alt: "Ave en vuelo sobre un pastizal con cerco" },
    { src: "/fotos/paisajes-2.jpg", cat: "Paisajes", alt: "Lago con reflejo de nubes y montañas" },
    { src: "/fotos/personas-3.jpg", cat: "Lifestyle", alt: "Jinete a caballo en un camino rodeado de árboles" },
    { src: "/fotos/naturaleza-3.jpg", cat: "Naturaleza", alt: "Dedalera rosada con fondo desenfocado" },
    { src: "/fotos/paisajes-3.jpg", cat: "Paisajes", alt: "Cerros de colores bajo un cielo azul" },
    { src: "/fotos/personas-4.jpg", cat: "Lifestyle", alt: "Silueta de una persona sentada en una colina al atardecer" },
    { src: "/fotos/naturaleza-4.jpg", cat: "Naturaleza", alt: "Liebre estirándose sobre el pasto" },
    { src: "/fotos/paisajes-4.jpg", cat: "Paisajes", alt: "Cumbre nevada vista desde el camino" },
  ],
};

// Precios en CLP. Lo que incluye cada servicio sigue siendo de ejemplo: ajústalo a tu forma de trabajar.
const PRECIOS = [
  { nombre: "Retrato", desde: "$60.000", detalle: "Sesión de 1 hora en Santiago o Coyhaique.", incluye: ["Pack de 10 fotos editadas: $60.000", "Pack de 20 fotos editadas: $90.000", "Galería digital privada"] },
  { nombre: "Sesión lifestyle", desde: "$140.000", destacado: true, detalle: "Parejas, familia o proyectos creativos. 2 horas.", incluye: ["35 fotos editadas", "Galería digital privada", "Entrega en 10 días"] },
  { nombre: "Aves & Naturaleza", desde: "$120.000", detalle: "Salida fotográfica de medio día en Patagonia.", incluye: ["15 fotos seleccionadas", "Archivos para impresión", "Entrega en 10 días"] },
  { nombre: "Paisajes", desde: "$45.000", detalle: "Foto impresa de la colección, en el formato que elijas.", incluye: ["Eliges el formato", "Impresión de alta calidad en papel de arte", "Uso comercial: se cotiza aparte"] },
];

// ⚠️ RESPUESTAS DE EJEMPLO: cámbialas por tus condiciones reales.
const PREGUNTAS = [
  { p: "¿Cómo reservo una sesión y cómo se paga?", r: "Escríbeme por WhatsApp con el servicio y la fecha que te interesan. Te respondo con una propuesta y, para confirmar la fecha, coordinamos un abono. El saldo se paga el día de la sesión." },
  { p: "¿Cuánto demora la entrega de las fotos?", r: "Entre 7 y 10 días después de la sesión, según el servicio. Recibes un enlace a tu galería digital privada." },
  { p: "¿Cuántas fotos incluye cada sesión?", r: "Depende del servicio. Puedes ver lo que incluye cada uno en la sección de Precios." },
  { p: "¿Dónde y cuándo trabajas?", r: "En Coyhaique durante el verano y en Santiago en otoño y primavera. Si necesitas otra fecha o ciudad, consúltame." },
  { p: "¿Qué pasa si el clima no acompaña?", r: "Reprogramamos la sesión sin costo para otra fecha disponible." },
  { p: "¿Puedo imprimir las fotos o usarlas para mi marca?", r: "Sí. Las fotos de tu sesión son para uso personal e impresión. Si las necesitas para publicidad o venta, se acuerda una licencia comercial." },
];

const RESP = `
@media (max-width: 820px) {
  .hero-grid, .contact-grid, .faq-grid { grid-template-columns: 1fr !important; }
  .gallery-grid { column-count: 2 !important; }
  .form-grid { grid-template-columns: 1fr !important; }
}
.faq-q { list-style: none; cursor: pointer; display: flex; justify-content: space-between; gap: 16px; }
.faq-q::-webkit-details-marker { display: none; }
.faq-q::after { content: "+"; font-size: 22px; line-height: 1; color: ${C.ambar}; }
details[open] > .faq-q::after { content: "–"; }
a:focus-visible, button:focus-visible, summary:focus-visible, input:focus-visible, select:focus-visible, textarea:focus-visible { outline: 2px solid ${C.ambar} !important; outline-offset: 2px; }
`;

function Sitio() {
  const year = new Date().getFullYear();
  const { abrir: abrirCookies } = useConsent();

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    ciudad: "",
    servicio: "Retrato",
    fecha: "",
    mensaje: "",
  });

  const whatsappNumber = "56987963510"; // <-- CAMBIA ESTO si hace falta (ej: 56912345678)
  const emailContacto = "reservas@vientoaustralstudio.cl"; // <-- opcional

  const waLink = useMemo(() => {
    const text = `Hola Viento Austral Studio 👋
Nombre: ${form.nombre || "-"}
Email: ${form.email || "-"}
Ciudad: ${form.ciudad || "-"}
Servicio: ${form.servicio || "-"}
Fecha tentativa: ${form.fecha || "-"}
Mensaje: ${form.mensaje || "-"}

Quiero cotizar / reservar una sesión.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  }, [form, whatsappNumber]);

  const waDuda = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Hola Viento Austral Studio 👋 Tengo una consulta.")}`;

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div style={styles.page}>
      <style>{RESP}</style>

      {/* NAV */}
      <header style={styles.navWrap}>
        <nav style={styles.nav}>
          <div style={styles.brand}>
            <div style={styles.brandMark} aria-hidden="true" />
            <div>
              <div style={styles.brandName}>Viento Austral Studio</div>
              <div style={styles.brandTag}>Retratos · Naturaleza · Paisajes</div>
            </div>
          </div>

          <div style={styles.navLinks}>
            <a style={styles.navLink} href="#servicios">Servicios</a>
            <a style={styles.navLink} href="#precios">Precios</a>
            <a style={styles.navLink} href="#portfolio">Portafolio</a>
            <a style={styles.navLink} href="#disponibilidad">Disponibilidad</a>
            <a style={styles.navLink} href="#contacto">Contacto</a>
            <a style={styles.navCta} href="#contacto">Reservar</a>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section style={styles.hero}>
        <div className="hero-grid" style={styles.heroGrid}>
          <div style={styles.heroLeft}>
            <div style={styles.kicker}>Patagonia-inspired • Editorial minimal</div>
            <h1 style={styles.h1}>Viento Austral Studio</h1>
            <p style={styles.lead}>
              Fotografía con identidad austral: luz natural, composición limpia y una narrativa visual
              honesta. Retratos, aves, naturaleza y paisajes.
            </p>

            <div style={styles.heroMetaRow}>
              <div style={styles.pill}>Coyhaique · Verano</div>
              <div style={styles.pill}>Santiago · Otoño y Primavera</div>
              <div style={styles.pillSoft}>Agendas limitadas</div>
            </div>

            <div style={styles.heroActions}>
              <a href="#contacto" style={styles.primaryBtn}>Reservar sesión</a>
              <a href="#portfolio" style={styles.secondaryBtn}>Ver portafolio</a>
            </div>
          </div>

          <div style={styles.heroRight}>
            <div style={styles.heroCard}>
              <div style={styles.heroCardTop}>
                <div style={styles.heroCardTitle}>Colección Austral</div>
                <div style={styles.heroCardSmall}>luz · viento · textura</div>
              </div>

              <div style={styles.heroImage}>
                <Photo src={FOTOS.hero} alt="Paisaje de la Patagonia" v="paisaje" n={0} />
              </div>

              <div style={styles.heroCardBottom}>
                <div style={styles.heroStats}>
                  <div>
                    <div style={styles.statNum}>4</div>
                    <div style={styles.statLabel}>líneas de trabajo</div>
                  </div>
                  <div>
                    <div style={styles.statNum}>2</div>
                    <div style={styles.statLabel}>ciudades / temporada</div>
                  </div>
                  <div>
                    <div style={styles.statNum}>1</div>
                    <div style={styles.statLabel}>estética autoral</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicios" style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.h2}>Servicios</h2>
          <p style={styles.sectionSub}>
            Un enfoque editorial: dirección simple, naturalidad, y resultados listos para imprimir o publicar.
          </p>
        </div>

        <div style={styles.cardsGrid}>
          <ServiceCard
            title="Retratos"
            desc="Sesiones personales, marca personal y retrato editorial. Minimalista, elegante, honesto."
            tag="Santiago / Coyhaique"
          />
          <ServiceCard
            title="Sesiones lifestyle"
            desc="Parejas, proyectos creativos y sesiones en exterior. Movimiento, cercanía y atmósfera."
            tag="Exteriores / ciudad"
          />
          <ServiceCard
            title="Aves & Naturaleza"
            desc="Fauna con respeto y detalle. Ideal para colecciones, impresiones y uso editorial."
            tag="Patagonia"
          />
          <ServiceCard
            title="Paisajes"
            desc="Colecciones por temporada: montaña, bosque, lagos y cielo austral. Listo para fine art."
            tag="Patagonia-inspired"
          />
        </div>

        <div style={styles.callout}>
          <div style={styles.calloutTitle}>Entregas</div>
          <div style={styles.calloutText}>
            Galería digital en alta calidad · Selección curada · Opciones de impresión y uso comercial.
          </div>
        </div>
      </section>

      {/* PRICES */}
      <section id="precios" style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.h2}>Precios</h2>
          <p style={styles.sectionSub}>
            Valores referenciales en pesos chilenos. La propuesta final depende de la fecha, la ciudad y el lugar.
          </p>
        </div>

        <div style={styles.cardsGrid}>
          {PRECIOS.map((p) => (
            <div key={p.nombre} style={{ ...styles.card, ...styles.priceCard, ...(p.destacado ? styles.cardFeatured : null) }}>
              <div style={styles.cardTop}>
                <div style={styles.cardTitle}>{p.nombre}</div>
                {p.destacado && <div style={styles.badge}>Destacado</div>}
              </div>
              <div style={styles.price}>Desde {p.desde}</div>
              <div style={styles.cardDesc}>{p.detalle}</div>
              <ul style={styles.priceList}>
                {p.incluye.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <a href="#contacto" style={styles.secondaryBtn}>Cotizar</a>
            </div>
          ))}
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ ...styles.section, background: C.madera }}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.h2}>Portafolio</h2>
          <p style={styles.sectionSub}>Lifestyle, naturaleza y paisajes con luz austral.</p>
        </div>

        <div className="gallery-grid" style={styles.galleryGrid}>
          {FOTOS.portafolio.map((f, i) => (
            <div key={i} style={styles.galleryItem}>
              <div style={styles.galleryBadge}>{f.cat}</div>
              <img src={f.src} alt={f.alt} loading="lazy" style={styles.galleryImg} />
            </div>
          ))}
        </div>

        <div style={styles.portfolioFooter}>
          <a href="#contacto" style={styles.secondaryBtn}>
            Quiero cotizar una sesión
          </a>
        </div>
      </section>

      {/* AVAILABILITY */}
      <section id="disponibilidad" style={styles.section}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.h2}>Disponibilidad</h2>
          <p style={styles.sectionSub}>
            Para mantener calidad y edición consistente, trabajo con cupos acotados por semana.
          </p>
        </div>

        <div style={styles.avGrid}>
          <div style={styles.avCard}>
            <div style={styles.avTop}>
              <div style={styles.avTitle}>Coyhaique</div>
              <div style={styles.avPill}>Verano</div>
            </div>
            <p style={styles.avText}>
              Sesiones outdoor, retratos con atmósfera patagónica, y naturaleza/aves. Ideal para luz larga y tonos suaves.
            </p>
            <ul style={styles.list}>
              <li>Retratos outdoor</li>
              <li>Sesiones lifestyle</li>
              <li>Naturaleza y paisajes</li>
            </ul>
          </div>

          <div style={styles.avCard}>
            <div style={styles.avTop}>
              <div style={styles.avTitle}>Santiago</div>
              <div style={styles.avPillSoft}>Otoño y Primavera</div>
            </div>
            <p style={styles.avText}>
              Retrato editorial y marca personal con estética limpia. Exteriores urbanos y luz natural controlada.
            </p>
            <ul style={styles.list}>
              <li>Marca personal</li>
              <li>Retrato editorial</li>
              <li>Sesiones outdoor urbanas</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CREATOR */}
      <section id="creador" style={styles.section}>
        <div style={styles.creator}>
          <img src={FOTOS.creador || CREADOR_IMG} alt="Fotógrafo de Viento Austral Studio" style={styles.creatorImg} />
          <div style={styles.creatorText}>
            <h2 style={styles.h2}>Detrás de la cámara</h2>
            <p style={styles.sectionSub}>
              Fotografía con identidad austral: luz natural, composición limpia y una narrativa visual honesta.
              Trabajo entre Coyhaique en verano y Santiago en otoño y primavera.
            </p>
            <a href="#contacto" style={{ ...styles.primaryBtn, marginTop: 16 }}>Reservar sesión</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="preguntas" style={styles.section}>
        <div className="faq-grid" style={styles.faqGrid}>
          <div>
            <h2 style={styles.h2}>Preguntas frecuentes</h2>
            <p style={styles.sectionSub}>Respuestas cortas a las dudas más comunes antes de reservar.</p>
            <div style={styles.faqAsk}>
              <div style={styles.faqAskTitle}>¿Te quedó alguna duda?</div>
              <div style={styles.faqAskText}>Escríbeme y te respondo lo antes posible.</div>
              <a style={styles.primaryBtn} href={waDuda} target="_blank" rel="noreferrer">
                Escríbeme por WhatsApp
              </a>
            </div>
          </div>

          <div style={styles.faqList}>
            {PREGUNTAS.map((q) => (
              <details key={q.p} style={styles.faqItem}>
                <summary className="faq-q" style={styles.faqQ}>{q.p}</summary>
                <p style={styles.faqA}>{q.r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contacto" style={{ ...styles.section, paddingBottom: 72 }}>
        <div style={styles.sectionHeader}>
          <h2 style={styles.h2}>Contacto</h2>
          <p style={styles.sectionSub}>
            Cuéntame qué quieres fotografiar y te respondo con propuesta + valores (según fecha y ciudad).
          </p>
        </div>

        <div className="contact-grid" style={styles.contactGrid}>
          <div style={styles.contactCard}>
            <div style={styles.contactTitle}>Enviar solicitud</div>

            <div className="form-grid" style={styles.formGrid}>
              <Field label="Nombre">
                <input style={styles.input} value={form.nombre} onChange={set("nombre")} placeholder="Tu nombre" />
              </Field>

              <Field label="Email">
                <input style={styles.input} value={form.email} onChange={set("email")} placeholder="tuemail@correo.com" />
              </Field>

              <Field label="Ciudad">
                <input style={styles.input} value={form.ciudad} onChange={set("ciudad")} placeholder="Santiago / Coyhaique" />
              </Field>

              <Field label="Servicio">
                <select style={styles.input} value={form.servicio} onChange={set("servicio")}>
                  <option>Retrato</option>
                  <option>Sesión lifestyle</option>
                  <option>Aves & Naturaleza</option>
                  <option>Paisajes (impresión/licencia)</option>
                </select>
              </Field>

              <Field label="Fecha tentativa">
                <input style={styles.input} value={form.fecha} onChange={set("fecha")} placeholder="Ej: 15 de marzo" />
              </Field>

              <Field label="Mensaje" full>
                <textarea
                  style={{ ...styles.input, minHeight: 110, resize: "vertical" }}
                  value={form.mensaje}
                  onChange={set("mensaje")}
                  placeholder="Cuéntame la idea (lugar, estilo, referencias, etc.)"
                />
              </Field>
            </div>

            <div style={styles.formActions}>
              <a style={styles.primaryBtn} href={waLink} target="_blank" rel="noreferrer">
                Enviar por WhatsApp
              </a>
              <div style={styles.smallPrint}>WhatsApp se abre con tu mensaje ya escrito. Al enviarlo, aceptas que usemos tus datos para responderte, según la <a href="#/privacidad" style={{ color: C.ambar }}>Política de privacidad</a>.</div>
            </div>
          </div>

          <div style={styles.sideCard}>
            <div style={styles.sideTitle}>Datos</div>

            <div style={styles.sideRow}>
              <div style={styles.sideLabel}>Marca</div>
              <div style={styles.sideValue}>Viento Austral Studio</div>
            </div>

            <div style={styles.sideRow}>
              <div style={styles.sideLabel}>WhatsApp</div>
              <div style={styles.sideValue}>+{whatsappNumber}</div>
            </div>

            <div style={styles.sideRow}>
              <div style={styles.sideLabel}>Email</div>
              <div style={styles.sideValue}>{emailContacto}</div>
            </div>

            <div style={styles.sideDivider} />

            <a href="#portfolio" style={{ ...styles.secondaryBtn, width: "100%", textAlign: "center", boxSizing: "border-box" }}>
              Ver portafolio
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerInner}>
          <div>
            <div style={styles.footerBrand}>Viento Austral Studio</div>
            <div style={styles.footerSmall}>© {year} · Fotografía editorial con alma austral</div>
          </div>

          <div style={styles.footerLinks}>
            <a style={styles.footerLink} href="#servicios">Servicios</a>
            <a style={styles.footerLink} href="#precios">Precios</a>
            <a style={styles.footerLink} href="#portfolio">Portafolio</a>
            <a style={styles.footerLink} href="#contacto">Contacto</a>
            <a style={styles.footerLink} href="#/privacidad">Privacidad</a>
            <a style={styles.footerLink} href="#/cookies">Cookies</a>
            <button type="button" onClick={abrirCookies} style={{ ...styles.footerLink, background: "none", border: "none", cursor: "pointer", fontFamily: "inherit" }}>
              Preferencias de cookies
            </button>
          </div>
        </div>
      </footer>

      <ChatWidget numero={whatsappNumber} />
    </div>
  );
}

function useRuta() {
  const [ruta, setRuta] = useState(window.location.hash);
  useEffect(() => {
    const f = () => setRuta(window.location.hash);
    window.addEventListener("hashchange", f);
    return () => window.removeEventListener("hashchange", f);
  }, []);
  return ruta;
}

export default function App() {
  const ruta = useRuta();
  useEffect(() => {
    if (!ruta || ruta.startsWith("#/")) window.scrollTo(0, 0);
    else setTimeout(() => document.getElementById(decodeURIComponent(ruta.slice(1)))?.scrollIntoView(), 0);
  }, [ruta]);

  return (
    <ConsentProvider>
      {ruta === "#/privacidad" ? <PrivacyPolicy /> : ruta === "#/cookies" ? <CookiePolicy /> : <Sitio />}
      <CookieBanner />
      <CookiePreferences />
    </ConsentProvider>
  );
}

function ServiceCard({ title, desc, tag }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardTop}>
        <div style={styles.cardTitle}>{title}</div>
        <div style={styles.cardTag}>{tag}</div>
      </div>
      <div style={styles.cardDesc}>{desc}</div>
    </div>
  );
}

function Field({ label, children, full }) {
  return (
    <label style={{ ...styles.field, gridColumn: full ? "1 / -1" : undefined }}>
      <div style={styles.fieldLabel}>{label}</div>
      {children}
    </label>
  );
}

const norm = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

// Chat guiado: responde con la información del propio sitio (PRECIOS y PREGUNTAS) y deriva a WhatsApp.
function ChatWidget({ numero }) {
  const [open, setOpen] = useState(false);
  const [txt, setTxt] = useState("");
  const [msgs, setMsgs] = useState([
    { de: "bot", t: "¡Hola! Soy el asistente de Viento Austral Studio. Pregúntame por servicios, precios, disponibilidad o cómo reservar. Las agendas son limitadas." },
  ]);
  const fin = useRef(null);
  useEffect(() => {
    fin.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  const wa = { label: "Escribir por WhatsApp", ext: true, href: `https://wa.me/${numero}?text=${encodeURIComponent("Hola Viento Austral Studio 👋 Tengo una consulta.")}` };

  const responder = (q) => {
    const n = norm(q);
    if (/precio|cuesta|costo|valor|tarifa|barato/.test(n))
      return { de: "bot", t: "Mis valores de referencia:\n" + PRECIOS.map((p) => `• ${p.nombre}: desde ${p.desde}`).join("\n") + "\nLa propuesta final depende de la fecha, la ciudad y el lugar.", acc: [{ label: "Ver precios", href: "#precios" }, wa] };
    if (/servicio|ofrece|ofreces|hacen|haces/.test(n))
      return { de: "bot", t: "Hago retratos, sesiones lifestyle, fotografía de aves y naturaleza, y paisajes listos para imprimir.", acc: [{ label: "Ver servicios", href: "#servicios" }, { label: "Ver portafolio", href: "#portfolio" }] };
    if (/dispon|fecha|ciudad|coyhaique|santiago/.test(n))
      return { de: "bot", t: "Trabajo en Coyhaique en verano y en Santiago en otoño y primavera. Los cupos son limitados.", acc: [{ label: "Ver disponibilidad", href: "#disponibilidad" }, wa] };
    if (/portafolio|galeria|trabajos|ejemplos/.test(n))
      return { de: "bot", t: "Aquí puedes ver mis fotos de lifestyle, naturaleza y paisajes.", acc: [{ label: "Ver portafolio", href: "#portfolio" }] };
    const pal = n.split(/[^a-z0-9]+/).filter((w) => w.length > 4);
    const mejor = PREGUNTAS.map((x) => ({ x, s: pal.filter((w) => norm(x.p + " " + x.r).includes(w)).length })).sort((a, b) => b.s - a.s)[0];
    if (mejor && mejor.s > 0) return { de: "bot", t: mejor.x.r, acc: [wa, { label: "Ir al formulario", href: "#contacto" }] };
    return { de: "bot", t: "No tengo esa respuesta a mano. Escríbeme por WhatsApp y te respondo lo antes posible.", acc: [wa] };
  };

  const enviar = (q) => {
    const t = q.trim();
    if (!t) return;
    setMsgs((m) => [...m, { de: "yo", t }, responder(t)]);
    setTxt("");
  };

  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} style={styles.chatFab} aria-label="Abrir chat">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />
        </svg>
        Chat
      </button>
    );

  return (
    <div style={styles.chatPanel} role="dialog" aria-label="Chat de Viento Austral Studio">
      <div style={styles.chatHead}>
        <div>
          <div style={{ fontWeight: 800 }}>Viento Austral Studio</div>
          <div style={{ fontSize: 12, color: C.sub }}>Asistente automático</div>
        </div>
        <button type="button" onClick={() => setOpen(false)} style={styles.chatClose} aria-label="Cerrar chat">✕</button>
      </div>

      <div style={styles.chatBody}>
        {msgs.map((m, i) => (
          <div key={i} style={m.de === "yo" ? styles.msgYo : styles.msgBot}>
            {m.t}
            {m.acc && (
              <div style={styles.msgAcc}>
                {m.acc.map((a) => (
                  <a key={a.label} href={a.href} style={styles.chip} {...(a.ext ? { target: "_blank", rel: "noreferrer" } : { onClick: () => setOpen(false) })}>
                    {a.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
        <div ref={fin} />
      </div>

      <div style={styles.chips}>
        {["Ver precios", "Servicios", "Disponibilidad", "Cómo reservo", "Ver portafolio"].map((c) => (
          <button key={c} type="button" style={styles.chip} onClick={() => enviar(c)}>{c}</button>
        ))}
      </div>

      <div style={styles.chatForm}>
        <input
          style={{ ...styles.input, flex: 1, borderRadius: 999 }}
          value={txt}
          onChange={(e) => setTxt(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && enviar(txt)}
          placeholder="Pregunta cualquier cosa..."
          aria-label="Tu pregunta"
        />
        <button type="button" onClick={() => enviar(txt)} style={styles.chatSend}>Enviar</button>
      </div>
    </div>
  );
}

// Foto real si hay ruta; si no, una ilustración de reemplazo.
function Photo({ src, alt, v, n }) {
  return (
    <div style={styles.photo}>
      {src ? <img src={src} alt={alt} loading="lazy" style={{ ...styles.fill, objectFit: "cover" }} /> : <Scene v={v} n={n} />}
      <div style={styles.grain} />
    </div>
  );
}

function Scene({ v, n }) {
  const c = [
    ["#f3c47e", "#cc975f", "#8e5b3a", "#1a110b"],
    ["#e8955a", "#a65a2e", "#623822", "#120c08"],
    ["#d9c0a2", "#8e6a4a", "#3b2113", "#0e0a0a"],
  ][n % 3];
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" style={styles.fill} aria-hidden="true">
      <rect width="400" height="300" fill={c[0]} />
      <circle cx={90 + n * 30} cy="90" r="24" fill="#fff1d6" opacity=".8" />
      {v === "ave" && <path d="M250 70 Q270 48 290 70 Q310 48 330 70 Q310 66 290 84 Q270 66 250 70Z" fill={c[3]} />}
      <path d="M0 190 L70 110 L120 160 L190 80 L270 175 L330 120 L400 185 V300 H0Z" fill={c[1]} />
      <path d="M0 225 L90 150 L160 205 L240 140 L330 210 L400 175 V300 H0Z" fill={c[2]} />
      <rect y="245" width="400" height="55" fill={c[3]} opacity=".9" />
      {v === "retrato" && (
        <g fill={c[3]}>
          <circle cx="200" cy="128" r="30" />
          <path d="M128 300 Q128 188 200 188 Q272 188 272 300Z" />
        </g>
      )}
    </svg>
  );
}

const styles = {
  page: { minHeight: "100vh", background: C.noche, color: C.ink, colorScheme: "dark", fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' },

  navWrap: { position: "sticky", top: 0, zIndex: 50, background: "rgba(20,17,15,0.88)", backdropFilter: "blur(10px)", borderBottom: B },
  nav: { maxWidth: 1100, margin: "0 auto", padding: "14px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, flexWrap: "wrap" },
  brand: { display: "flex", alignItems: "center", gap: 12 },
  brandMark: { width: 12, height: 12, borderRadius: 999, background: `linear-gradient(135deg, ${C.ambar}, ${C.brasa})` },
  brandName: { fontWeight: 700, letterSpacing: 0.2 },
  brandTag: { fontSize: 12, color: C.sub },
  navLinks: { display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" },
  navLink: { fontSize: 13, color: C.txt, textDecoration: "none", padding: "8px 10px", borderRadius: 10 },
  navCta: { fontSize: 13, color: C.noche, background: C.ambar, textDecoration: "none", padding: "10px 12px", borderRadius: 12 },

  hero: { padding: "54px 18px 26px" },
  heroGrid: { maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1.15fr 0.85fr", gap: 22, alignItems: "stretch" },
  heroLeft: { border: B, borderRadius: 22, padding: "32px 26px", background: `linear-gradient(180deg, ${C.card}, ${C.noche})` },
  heroRight: { display: "flex", flexDirection: "column", gap: 10 },
  kicker: { fontSize: 12, letterSpacing: 1.2, textTransform: "uppercase", color: C.sub, marginBottom: 12 },
  h1: { fontSize: 44, lineHeight: 1.05, margin: 0, letterSpacing: -0.8 },
  lead: { marginTop: 14, marginBottom: 18, color: C.txt, fontSize: 16, maxWidth: 560 },
  heroMetaRow: { display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6, marginBottom: 18 },
  pill: { fontSize: 12, padding: "8px 10px", border: B, borderRadius: 999, background: C.card, color: C.txt },
  pillSoft: { fontSize: 12, padding: "8px 10px", border: B, borderRadius: 999, background: C.madera, color: C.txt },
  heroActions: { display: "flex", gap: 10, flexWrap: "wrap" },
  primaryBtn: { display: "inline-block", padding: "12px 14px", borderRadius: 14, background: C.ambar, color: C.noche, textDecoration: "none", fontSize: 14 },
  secondaryBtn: { display: "inline-block", padding: "12px 14px", borderRadius: 14, background: C.card, color: C.ambar, textDecoration: "none", fontSize: 14, border: B },

  heroCard: { borderRadius: 22, border: B, background: C.card, overflow: "hidden", display: "flex", flexDirection: "column", minHeight: 320, height: "100%" },
  heroCardTop: { padding: "18px 18px 10px" },
  heroCardTitle: { fontWeight: 700, letterSpacing: -0.2 },
  heroCardSmall: { fontSize: 12, color: C.sub, marginTop: 2 },
  heroImage: { position: "relative", flex: 1, minHeight: 180 },
  heroCardBottom: { padding: "14px 18px 18px", borderTop: B },
  heroStats: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 },
  statNum: { fontSize: 18, fontWeight: 800 },
  statLabel: { fontSize: 12, color: C.sub },

  photo: { position: "absolute", inset: 0, overflow: "hidden" },
  fill: { width: "100%", height: "100%", display: "block" },
  grain: {
    position: "absolute",
    inset: 0,
    background:
      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E\")",
    mixBlendMode: "multiply",
    opacity: 0.35,
    pointerEvents: "none",
  },

  section: { padding: "54px 18px" },
  sectionHeader: { maxWidth: 1100, margin: "0 auto 20px" },
  h2: { fontSize: 30, margin: 0, letterSpacing: -0.4 },
  sectionSub: { marginTop: 10, color: C.txt, maxWidth: 720 },

  cardsGrid: { maxWidth: 1100, margin: "18px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 },
  card: { border: B, borderRadius: 18, background: C.card, padding: 18 },
  cardTop: { display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 },
  cardTitle: { fontWeight: 800, letterSpacing: -0.2 },
  cardTag: { fontSize: 12, color: C.sub },
  cardDesc: { marginTop: 10, color: C.txt, fontSize: 14 },

  priceCard: { display: "flex", flexDirection: "column", alignItems: "flex-start" },
  cardFeatured: { border: `2px solid ${C.ambar}`, padding: 17 },
  badge: { fontSize: 12, padding: "4px 10px", borderRadius: 999, background: C.ambar, color: C.noche },
  price: { fontSize: 22, fontWeight: 800, margin: "10px 0 2px", color: C.ambar },
  priceList: { flex: 1, margin: "10px 0 16px", paddingLeft: 18, color: C.txt, fontSize: 14 },

  callout: { maxWidth: 1100, margin: "18px auto 0", borderRadius: 18, border: B, background: `linear-gradient(180deg, ${C.card}, ${C.noche})`, padding: 18, display: "flex", gap: 10, alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap" },
  calloutTitle: { fontWeight: 800 },
  calloutText: { color: C.txt },

  galleryGrid: { maxWidth: 1100, margin: "18px auto 0", columnCount: 3, columnGap: 12 },
  galleryItem: { position: "relative", breakInside: "avoid", marginBottom: 12, borderRadius: 18, overflow: "hidden", border: B, background: C.card },
  galleryImg: { display: "block", width: "100%", height: "auto" },
  galleryBadge: { position: "absolute", top: 12, left: 12, fontSize: 12, padding: "6px 10px", borderRadius: 999, background: "rgba(20,17,15,0.85)", border: B, color: C.ink, zIndex: 1 },
  portfolioFooter: { maxWidth: 1100, margin: "18px auto 0", display: "flex", gap: 12, alignItems: "center", justifyContent: "flex-end", flexWrap: "wrap" },

  avGrid: { maxWidth: 1100, margin: "18px auto 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: 14 },
  avCard: { borderRadius: 18, border: B, background: C.card, padding: 18 },
  avTop: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 },
  avTitle: { fontWeight: 900, letterSpacing: -0.3 },
  avPill: { fontSize: 12, padding: "6px 10px", borderRadius: 999, border: B, background: C.card, color: C.txt },
  avPillSoft: { fontSize: 12, padding: "6px 10px", borderRadius: 999, border: B, background: C.madera, color: C.txt },
  avText: { marginTop: 10, color: C.txt, fontSize: 14 },
  list: { marginTop: 10, paddingLeft: 18, color: C.txt },

  contactGrid: { maxWidth: 1100, margin: "18px auto 0", display: "grid", gridTemplateColumns: "1.3fr 0.7fr", gap: 14, alignItems: "start" },
  contactCard: { borderRadius: 18, border: B, background: C.card, padding: 18 },
  contactTitle: { fontWeight: 900, letterSpacing: -0.3, marginBottom: 12 },
  formGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 },
  field: { display: "flex", flexDirection: "column", gap: 6 },
  fieldLabel: { fontSize: 12, color: C.sub },
  input: { border: B, borderRadius: 14, padding: "12px 12px", outline: "none", fontSize: 14, background: C.noche, color: C.ink, fontFamily: "inherit" },
  formActions: { marginTop: 12, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
  smallPrint: { fontSize: 12, color: C.sub },

  sideCard: { borderRadius: 18, border: B, background: `linear-gradient(180deg, ${C.card}, ${C.noche})`, padding: 18 },
  sideTitle: { fontWeight: 900, letterSpacing: -0.3, marginBottom: 12 },
  sideRow: { display: "flex", justifyContent: "space-between", gap: 10, padding: "10px 0" },
  sideLabel: { fontSize: 12, color: C.sub },
  sideValue: { fontSize: 13, color: C.txt, textAlign: "right", overflowWrap: "anywhere" },
  sideDivider: { height: 1, background: C.line, margin: "8px 0 12px" },

  chatFab: { position: "fixed", right: 18, bottom: "calc(18px + env(safe-area-inset-bottom, 0px))", zIndex: 60, display: "flex", alignItems: "center", gap: 8, padding: "12px 18px", borderRadius: 999, background: C.card, color: C.ink, border: `1px solid ${C.ambar}`, fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  chatPanel: { position: "fixed", right: 18, bottom: "calc(18px + env(safe-area-inset-bottom, 0px))", zIndex: 60, width: "min(360px, calc(100vw - 36px))", height: "min(540px, calc(100vh - 36px))", display: "flex", flexDirection: "column", background: C.card, border: B, borderRadius: 22, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.5)" },
  chatHead: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "14px 16px", borderBottom: B },
  chatClose: { background: "transparent", border: B, color: C.txt, borderRadius: 999, width: 32, height: 32, cursor: "pointer", fontFamily: "inherit" },
  chatBody: { flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 10 },
  msgBot: { alignSelf: "flex-start", maxWidth: "88%", background: C.madera, color: C.ink, padding: "10px 12px", borderRadius: "14px 14px 14px 4px", fontSize: 14, lineHeight: 1.5, whiteSpace: "pre-line" },
  msgYo: { alignSelf: "flex-end", maxWidth: "88%", background: C.ambar, color: C.noche, padding: "10px 12px", borderRadius: "14px 14px 4px 14px", fontSize: 14 },
  msgAcc: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 },
  chips: { display: "flex", flexWrap: "wrap", gap: 8, padding: "10px 16px", borderTop: B },
  chip: { display: "inline-block", border: B, background: "transparent", color: C.ambar, borderRadius: 999, padding: "7px 12px", fontSize: 13, textDecoration: "none", cursor: "pointer", fontFamily: "inherit", textAlign: "left" },
  chatForm: { display: "flex", gap: 8, padding: 12, borderTop: B },
  chatSend: { background: C.ambar, color: C.noche, border: "none", borderRadius: 999, padding: "0 16px", fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },

  faqGrid: { maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "0.8fr 1.2fr", gap: 40, alignItems: "start" },
  faqAsk: { marginTop: 24, border: B, borderRadius: 18, background: C.card, padding: 20 },
  faqAskTitle: { fontWeight: 800, marginBottom: 6 },
  faqAskText: { fontSize: 14, color: C.txt, marginBottom: 14 },
  faqList: { borderTop: B },
  faqItem: { borderBottom: B, padding: "18px 2px" },
  faqQ: { fontSize: 16, color: C.ink },
  faqA: { margin: "12px 0 0", color: C.txt, fontSize: 14, lineHeight: 1.6, maxWidth: 560 },

  creator: { maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 28, flexWrap: "wrap", border: B, borderRadius: 22, padding: 28, background: C.card },
  creatorImg: { width: 220, height: 220, borderRadius: "50%", objectFit: "cover", border: `3px solid ${C.ambar}`, flexShrink: 0 },
  creatorText: { flex: 1, minWidth: 240 },

  footer: { borderTop: B, padding: "24px 18px", background: C.card },
  footerInner: { maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" },
  footerBrand: { fontWeight: 900 },
  footerSmall: { fontSize: 12, color: C.sub, marginTop: 4 },
  footerLinks: { display: "flex", gap: 12, flexWrap: "wrap" },
  footerLink: { fontSize: 13, color: C.txt, textDecoration: "none", padding: "8px 10px", borderRadius: 10 },
};

// Tu foto del creador, incrustada en el código. Para usar otra, escribe su ruta en FOTOS.creador.
const CREADOR_IMG = "data:image/jpeg;base64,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";
