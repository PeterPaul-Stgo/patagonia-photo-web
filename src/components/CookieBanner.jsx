import { useConsent } from "../consent/ConsentContext";
import { B, C } from "../theme";

export default function CookieBanner() {
  const { decidido, abierto, aceptarTodas, rechazarOpcionales, abrir } = useConsent();
  if (decidido || abierto) return null;

  return (
    <div role="dialog" aria-label="Aviso de cookies" style={s.caja}>
      <div style={s.titulo}>Tu privacidad en Viento Austral Studio</div>
      <p style={s.texto}>
        Usamos solo las cookies necesarias para que el sitio funcione. Con tu permiso, podríamos usar otras para analizar el uso del sitio o
        medir campañas. Tú eliges. Más información en la <a href="#/cookies" style={s.link}>Política de cookies</a> y la{" "}
        <a href="#/privacidad" style={s.link}>Política de privacidad</a>.
      </p>
      <div style={s.botones}>
        <button type="button" style={s.btn} onClick={aceptarTodas}>Aceptar todas</button>
        <button type="button" style={s.btn} onClick={rechazarOpcionales}>Rechazar opcionales</button>
        <button type="button" style={s.btnTexto} onClick={abrir}>Personalizar</button>
      </div>
    </div>
  );
}

const s = {
  caja: { position: "fixed", left: 18, bottom: "calc(18px + env(safe-area-inset-bottom, 0px))", zIndex: 90, boxSizing: "border-box", width: "min(560px, calc(100vw - 36px))", background: C.card, color: C.ink, border: B, borderRadius: 18, padding: 18, boxShadow: "0 12px 40px rgba(0,0,0,0.5)", fontFamily: "inherit" },
  titulo: { fontWeight: 800, marginBottom: 6 },
  texto: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.55, color: C.txt },
  link: { color: C.ambar },
  botones: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 },
  btn: { background: C.ambar, color: C.noche, border: "none", borderRadius: 14, padding: "11px 16px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
  btnTexto: { background: "none", border: "none", color: C.ambar, textDecoration: "underline", padding: "11px 8px", fontSize: 14, cursor: "pointer", fontFamily: "inherit" },
};
