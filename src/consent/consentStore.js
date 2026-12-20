import { createContext, useContext } from "react";

export const CATEGORIAS = [
  { id: "necessary", titulo: "Necesarias", obligatoria: true, desc: "Hacen que el sitio funcione y recuerdan tu elección sobre cookies. No se pueden desactivar." },
  { id: "preferences", titulo: "Preferencias", desc: "Recuerdan ajustes opcionales para tu próxima visita." },
  { id: "analytics", titulo: "Analíticas", desc: "Nos ayudan a entender cómo se usa el sitio para mejorarlo, con datos agregados." },
  { id: "advertising", titulo: "Publicitarias", desc: "Miden campañas y permiten mostrarte anuncios más relevantes en otras plataformas." },
];

export const NINGUNA = { necessary: true, preferences: false, analytics: false, advertising: false };
export const TODAS = { necessary: true, preferences: true, analytics: true, advertising: true };

export const Ctx = createContext(null);
export const useConsent = () => useContext(Ctx);
