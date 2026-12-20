import { useCallback, useEffect, useMemo, useState } from "react";
import { TRACKERS, iniciarTracker, detenerTracker } from "./trackers";
import { Ctx, NINGUNA, TODAS } from "./consentStore";

const CLAVE = "vas_consentimiento";
const VERSION = 1; // súbela si cambian las categorías o las políticas: se volverá a pedir el consentimiento
const VIGENCIA = 365 * 24 * 60 * 60 * 1000; // el consentimiento se renueva cada 12 meses

function leer() {
  try {
    const d = JSON.parse(localStorage.getItem(CLAVE));
    if (d && d.v === VERSION && Date.now() - d.t < VIGENCIA) return d;
  } catch {
    // sin acceso al almacenamiento: se tratará como "sin decisión"
  }
  return null;
}

export function ConsentProvider({ children }) {
  const [reg, setReg] = useState(leer);
  const [abierto, setAbierto] = useState(false);

  const guardar = useCallback((c) => {
    const d = { v: VERSION, t: Date.now(), c: { ...c, necessary: true } };
    try {
      localStorage.setItem(CLAVE, JSON.stringify(d));
    } catch {
      // si no se puede guardar, la elección vale solo durante esta visita
    }
    setReg(d);
    setAbierto(false);
  }, []);

  // Activa las herramientas permitidas y bloquea (y limpia) las que no lo están.
  useEffect(() => {
    const permisos = reg ? reg.c : NINGUNA;
    let recargar = false;
    TRACKERS.forEach((t) => {
      if (!t.activo) return;
      if (permisos[t.categoria]) iniciarTracker(t);
      else if (detenerTracker(t)) recargar = true;
    });
    if (recargar) window.location.reload();
  }, [reg]);

  const valor = useMemo(
    () => ({
      decidido: Boolean(reg),
      permisos: reg ? reg.c : NINGUNA,
      abierto,
      abrir: () => setAbierto(true),
      cerrar: () => setAbierto(false),
      guardar,
      aceptarTodas: () => guardar(TODAS),
      rechazarOpcionales: () => guardar(NINGUNA),
    }),
    [reg, abierto, guardar]
  );

  return <Ctx.Provider value={valor}>{children}</Ctx.Provider>;
}
