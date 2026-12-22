import { useSyncExternalStore } from "react";
import { lightColors, darkColors } from "../components/ui/Theme";

/* ── Modo claro / oscuro de la tienda ──
   Preferencia guardada en localStorage ("light" | "dark"). Si el cliente
   nunca eligió, se sigue lo que tenga configurado su dispositivo.
   El modo se aplica con <html data-theme="dark">; los colores salen de
   Theme.jsx (darkColors). index.html aplica lo mismo antes de pintar la
   página para que no se vea un parpadeo blanco. */

export const COLOR_MODE_KEY = "ez-color-mode";

const media = () => (typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null);

const readChoice = () => {
  try {
    const v = localStorage.getItem(COLOR_MODE_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
};

const resolve = () => readChoice() || (media()?.matches ? "dark" : "light");

const listeners = new Set();
const notify = () => listeners.forEach((l) => l());

const subscribe = (cb) => {
  listeners.add(cb);
  const mq = media();
  const onSystem = () => !readChoice() && notify();
  mq?.addEventListener?.("change", onSystem);
  const onStorage = (e) => e.key === COLOR_MODE_KEY && notify();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    mq?.removeEventListener?.("change", onSystem);
    window.removeEventListener("storage", onStorage);
  };
};

// pinta la página en el modo dado (o la deja clara si mode es null)
export function applyColorMode(mode) {
  const root = document.documentElement;
  if (mode === "dark") root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  // color de la barra del navegador en el celular
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", mode === "dark" ? darkColors.background : lightColors.primary);
}

export function setColorMode(mode) {
  try {
    localStorage.setItem(COLOR_MODE_KEY, mode);
  } catch {
    /* modo privado: se aplica igual, solo no se recuerda */
  }
  applyColorMode(mode);
  notify();
}

// modo actual ("light" | "dark") y función para cambiarlo
export function useColorMode() {
  const mode = useSyncExternalStore(subscribe, resolve, () => "light");
  return { mode, setMode: setColorMode, toggle: () => setColorMode(mode === "dark" ? "light" : "dark") };
}
