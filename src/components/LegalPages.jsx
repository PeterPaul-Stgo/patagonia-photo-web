import { useConsent } from "../consent/ConsentContext";
import { TRACKERS } from "../consent/trackers";
import { B, C } from "../theme";

// Datos del titular que aparecen en las políticas.
const D = {
  titular: "Pedro Pablo Pinto Laporte",
  domicilio: "Región Metropolitana, Chile",
  email: "reservas@vientoaustralstudio.cl",
  whatsapp: "+56 9 8796 3510",
  fecha: "18 de diciembre de 2026",
};

function Layout({ titulo, children }) {
  const { abrir } = useConsent();
  return (
    <div style={s.pagina}>
      <header style={s.header}>
        <a href="#" style={s.link}>← Volver al sitio</a>
        <div style={{ fontWeight: 700 }}>Viento Austral Studio</div>
      </header>
      <main style={s.main}>
        <h1 style={s.h1}>{titulo}</h1>
        <p style={s.fecha}>Última actualización: {D.fecha}</p>
        {children}
      </main>
      <footer style={s.footer}>
        <a href="#/privacidad" style={s.link}>Política de privacidad</a>
        <a href="#/cookies" style={s.link}>Política de cookies</a>
        <button type="button" onClick={abrir} style={s.linkBtn}>Preferencias de cookies</button>
      </footer>
    </div>
  );
}

const Sec = ({ t, children }) => (
  <section>
    <h2 style={s.h2}>{t}</h2>
    {children}
  </section>
);

export function PrivacyPolicy() {
  return (
    <Layout titulo="Política de privacidad">
      <Sec t="1. Responsable">
        <p>
          {D.titular}, que opera Viento Austral Studio, domiciliado en la {D.domicilio}, es el responsable del tratamiento de los datos personales
          descritos en esta política. Contacto: <a href={`mailto:${D.email}`} style={s.link}>{D.email}</a> o WhatsApp {D.whatsapp}.
        </p>
      </Sec>

      <Sec t="2. Marco legal">
        <p>
          Esta política se rige por la Ley N° 19.628 sobre protección de la vida privada. La Ley N° 21.719, que la moderniza, entrará en vigencia el 15 de octubre
          de 2027 (Ley N° 21.855); desde esa fecha aplicaremos también sus reglas. Cuando corresponda por la ubicación del visitante, se aplican además el
          Reglamento (UE) 2016/679 (RGPD) y la normativa europea de cookies.
        </p>
      </Sec>

      <Sec t="3. Qué datos tratamos y para qué">
        <ul style={s.ul}>
          <li>
            <strong>Formulario de contacto:</strong> nombre, correo, ciudad, servicio de interés, fecha tentativa y mensaje. El sitio no tiene un servidor que reciba el
            formulario: lo que escribes arma un mensaje que se abre en WhatsApp y solo llega a nosotros si tú lo envías. Lo usamos para responder tu consulta, cotizar y
            coordinar la sesión.
          </li>
          <li>
            <strong>Chat del sitio:</strong> funciona en tu navegador. Lo que escribes en él no se envía ni se guarda en ningún servidor.
          </li>
          <li>
            <strong>Datos técnicos:</strong> al visitar el sitio, el proveedor de alojamiento (Vercel) procesa datos como la dirección IP, el navegador y la fecha de
            acceso para entregar el sitio y mantener su seguridad.
          </li>
          <li>
            <strong>Cookies y tecnologías similares:</strong> solo usamos las necesarias, salvo que aceptes otras. Detalles en la{" "}
            <a href="#/cookies" style={s.link}>Política de cookies</a>.
          </li>
        </ul>
      </Sec>

      <Sec t="4. Con quién los compartimos">
        <p>
          No vendemos tus datos. Pueden intervenir proveedores como Vercel (alojamiento) y WhatsApp, de Meta Platforms, cuando nos escribes: este último trata los datos
          según sus propias condiciones. Si aceptas cookies analíticas o publicitarias, también intervendrán las herramientas indicadas en la política de cookies. Algunos
          de estos proveedores pueden estar fuera de Chile.
        </p>
      </Sec>

      <Sec t="5. Cuánto tiempo los conservamos">
        <p>
          Conservamos los datos de consultas y sesiones mientras sea necesario para responderte, prestar el servicio y cumplir obligaciones legales, como las
          tributarias. Después los eliminamos o anonimizamos. Tu elección sobre cookies se guarda por 12 meses.
        </p>
      </Sec>

      <Sec t="6. Tus derechos">
        <p>
          Puedes acceder a tus datos, rectificarlos, pedir su supresión o bloqueo y oponerte a su uso. Desde que rija la Ley N° 21.719 también tendrás derecho a la
          portabilidad. Puedes retirar tu consentimiento en cualquier momento, sin afectar el uso anterior a su retiro. Para ejercer tus derechos, escríbenos a{" "}
          <a href={`mailto:${D.email}`} style={s.link}>{D.email}</a> indicando qué necesitas. Si no estás conforme con la respuesta, puedes reclamar ante los tribunales
          competentes y, desde que rija la Ley N° 21.719, ante la Agencia de Protección de Datos Personales. Si visitas el sitio desde la Unión Europea, también puedes
          reclamar ante tu autoridad de control.
        </p>
      </Sec>

      <Sec t="7. Menores de edad">
        <p>El sitio no está dirigido a menores de edad. Si quieres reservar una sesión para un menor, la solicitud debe hacerla su madre, padre o representante legal.</p>
      </Sec>

      <Sec t="8. Seguridad">
        <p>El sitio se entrega mediante conexión cifrada (HTTPS) y aplicamos medidas razonables para proteger la información que nos envías.</p>
      </Sec>

      <Sec t="9. Cambios en esta política">
        <p>Si cambiamos esta política, actualizaremos esta página y su fecha. Si cambian las cookies que usamos, volveremos a pedir tu consentimiento.</p>
      </Sec>
    </Layout>
  );
}

const NECESARIAS = [{ n: "vas_consentimiento (almacenamiento local)", d: "12 meses", f: "Recuerda tu elección sobre cookies.", q: "Viento Austral Studio (propia)" }];

const filas = (cat) =>
  TRACKERS.filter((t) => t.activo && t.categoria === cat).flatMap((t) => t.cookies.map(([n, d, f]) => ({ n, d, f, q: t.nombre })));

const CATS = [
  ["Necesarias", "necessary", "Imprescindibles para el funcionamiento del sitio. No requieren consentimiento."],
  ["Preferencias", "preferences", "Recuerdan ajustes opcionales."],
  ["Analíticas", "analytics", "Miden el uso del sitio para mejorarlo."],
  ["Publicitarias", "advertising", "Miden campañas y permiten mostrar anuncios más relevantes."],
];

function Tabla({ filas: f }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={s.tabla}>
        <thead>
          <tr>
            {["Nombre", "Duración", "Finalidad", "Proveedor"].map((h) => (
              <th key={h} style={s.th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {f.map((r) => (
            <tr key={r.n}>
              {[r.n, r.d, r.f, r.q].map((x, i) => (
                <td key={i} style={s.td}>{x}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CookiePolicy() {
  const { abrir } = useConsent();
  return (
    <Layout titulo="Política de cookies">
      <Sec t="1. Qué son las cookies">
        <p>
          Son pequeños archivos o registros que un sitio guarda en tu dispositivo. Aquí incluimos también tecnologías similares, como el almacenamiento local del
          navegador.
        </p>
      </Sec>

      <Sec t="2. Qué usamos en este sitio">
        {CATS.map(([titulo, id, desc]) => {
          const f = id === "necessary" ? NECESARIAS : filas(id);
          return (
            <div key={id}>
              <h3 style={s.h3}>{titulo}</h3>
              <p style={s.desc}>{desc}</p>
              {f.length ? <Tabla filas={f} /> : <p style={s.vacio}>Hoy este sitio no usa cookies de esta categoría.</p>}
            </div>
          );
        })}
      </Sec>

      <Sec t="3. Tu consentimiento">
        <p>
          Las cookies no necesarias solo se cargan después de que las aceptes. Puedes cambiar tu decisión o retirar tu consentimiento en cualquier momento desde{" "}
          <button type="button" onClick={abrir} style={s.linkBtn}>Preferencias de cookies</button>, también disponible en el pie de página del sitio. Si lo retiras,
          dejamos de usar esas herramientas y borramos sus cookies.
        </p>
      </Sec>

      <Sec t="4. Desde tu navegador">
        <p>También puedes borrar o bloquear cookies en la configuración de tu navegador. Algunas funciones del sitio podrían verse afectadas.</p>
      </Sec>

      <Sec t="5. Más información">
        <p>
          Cómo tratamos tus datos personales está en la <a href="#/privacidad" style={s.link}>Política de privacidad</a>. Para consultas, escríbenos a{" "}
          <a href={`mailto:${D.email}`} style={s.link}>{D.email}</a>.
        </p>
      </Sec>
    </Layout>
  );
}

const s = {
  pagina: { minHeight: "100vh", background: C.noche, color: C.txt, fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif' },
  header: { maxWidth: 820, margin: "0 auto", padding: "22px 18px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10, color: C.ink },
  main: { maxWidth: 820, margin: "0 auto", padding: "10px 18px 60px", lineHeight: 1.7, fontSize: 16 },
  h1: { margin: "8px 0", fontSize: 34, letterSpacing: -0.6, color: C.ink },
  fecha: { margin: "0 0 12px", fontSize: 13, color: C.sub },
  h2: { margin: "30px 0 8px", fontSize: 20, color: C.ink },
  h3: { margin: "20px 0 4px", fontSize: 16, color: C.ink },
  desc: { margin: "0 0 8px", fontSize: 14 },
  vacio: { margin: 0, fontSize: 14, color: C.sub },
  ul: { paddingLeft: 20 },
  link: { color: C.ambar },
  linkBtn: { background: "none", border: "none", color: C.ambar, textDecoration: "underline", cursor: "pointer", fontSize: "inherit", fontFamily: "inherit", padding: 0 },
  tabla: { width: "100%", borderCollapse: "collapse", fontSize: 14 },
  th: { textAlign: "left", padding: "10px 12px", borderBottom: B, color: C.ink },
  td: { textAlign: "left", padding: "10px 12px", borderBottom: B, verticalAlign: "top" },
  footer: { maxWidth: 820, margin: "0 auto", padding: "20px 18px 40px", display: "flex", flexWrap: "wrap", gap: 18, borderTop: B, fontSize: 14 },
};
