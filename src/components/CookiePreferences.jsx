import { useEffect, useRef, useState } from "react";
import { CATEGORIAS, NINGUNA, TODAS, useConsent } from "../consent/ConsentContext";
import { TRACKERS } from "../consent/trackers";
import { B, C } from "../theme";

export default function CookiePreferences() {
  const { abierto, permisos, cerrar, guardar } = useConsent();
  if (!abierto) return null;
  return <Panel permisos={permisos} cerrar={cerrar} guardar={guardar} />;
}

function Panel({ permisos, cerrar, guardar }) {
  const [sel, setSel] = useState(permisos);
  const ref = useRef(null);

  useEffect(() => {
    ref.current?.focus();
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const f = (e) => e.key === "Escape" && cerrar();
    window.addEventListener("keydown", f);
    return () => {
      document.body.style.overflow = previo;
      window.removeEventListener("keydown", f);
    };
  }, [cerrar]);

  return (
    <div style={s.fondo} onClick={cerrar}>
      <div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="cookies-titulo" style={s.panel} onClick={(e) => e.stopPropagation()}>
        <button type="button" style={s.cerrar} onClick={cerrar} aria-label="Cerrar sin guardar">✕</button>
        <h2 id="cookies-titulo" style={s.h2}>Preferencias de cookies</h2>
        <p style={s.texto}>
          Elige qué categorías permites. Puedes cambiar o retirar tu consentimiento cuando quieras.{" "}
          <a href="#/cookies" onClick={cerrar} style={s.link}>Ver política de cookies</a>
        </p>

        {CATEGORIAS.map((c) => {
          const usadas = TRACKERS.filter((t) => t.activo && t.categoria === c.id).map((t) => t.nombre);
          return (
            <div key={c.id} style={s.fila}>
              <div style={{ flex: 1 }}>
                <div style={s.nombre}>{c.titulo}</div>
                <div style={s.desc}>{c.desc}</div>
                <div style={s.uso}>
                  {c.obligatoria
                    ? "En uso: guardar tu elección sobre cookies en este navegador."
                    : usadas.length
                    ? `En uso: ${usadas.join(", ")}.`
                    : "Hoy este sitio no usa herramientas de esta categoría."}
                </div>
              </div>
              {c.obligatoria ? (
                <span style={s.siempre}>Siempre activas</span>
              ) : (
                <button
                  type="button"
                  role="switch"
                  aria-checked={sel[c.id]}
                  aria-label={`Permitir cookies ${c.titulo.toLowerCase()}`}
                  onClick={() => setSel((p) => ({ ...p, [c.id]: !p[c.id] }))}
                  style={{ ...s.sw, background: sel[c.id] ? C.ambar : C.madera }}
                >
                  <span style={{ ...s.punto, transform: sel[c.id] ? "translateX(20px)" : "translateX(0)" }} />
                </button>
              )}
            </div>
          );
        })}

        <div style={s.botones}>
          <button type="button" style={s.btn} onClick={() => guardar(sel)}>Guardar preferencias</button>
          <button type="button" style={s.btn} onClick={() => guardar(TODAS)}>Aceptar todas</button>
          <button type="button" style={s.btn} onClick={() => guardar(NINGUNA)}>Rechazar opcionales</button>
        </div>
      </div>
    </div>
  );
}

const s = {
  fondo: { position: "fixed", inset: 0, zIndex: 100, background: "rgba(10,8,6,0.72)", display: "flex", alignItems: "center", justifyContent: "center", padding: 16 },
  panel: { position: "relative", boxSizing: "border-box", width: "min(560px, 100%)", maxHeight: "90vh", overflowY: "auto", background: C.card, color: C.ink, border: B, borderRadius: 22, padding: 24, outline: "none", fontFamily: "inherit" },
  cerrar: { position: "absolute", top: 14, right: 14, width: 32, height: 32, borderRadius: 999, border: B, background: "transparent", color: C.txt, cursor: "pointer", fontFamily: "inherit" },
  h2: { margin: "0 40px 8px 0", fontSize: 22 },
  texto: { margin: "0 0 12px", fontSize: 14, lineHeight: 1.55, color: C.txt },
  link: { color: C.ambar },
  fila: { display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 0", borderTop: B },
  nombre: { fontWeight: 800 },
  desc: { fontSize: 14, color: C.txt, marginTop: 2 },
  uso: { fontSize: 12, color: C.sub, marginTop: 6 },
  siempre: { fontSize: 12, color: C.ambar, whiteSpace: "nowrap", paddingTop: 2 },
  sw: { position: "relative", flexShrink: 0, width: 46, height: 26, borderRadius: 999, border: B, padding: 2, cursor: "pointer" },
  punto: { display: "block", width: 20, height: 20, borderRadius: "50%", background: "#fff1d6", transition: "transform 0.15s" },
  botones: { display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8, paddingTop: 16, borderTop: B },
  btn: { background: C.ambar, color: C.noche, border: "none", borderRadius: 14, padding: "11px 16px", fontSize: 14, fontWeight: 700, cursor: "pointer", fontFamily: "inherit" },
};
