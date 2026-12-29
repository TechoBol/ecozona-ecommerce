import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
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

/* ── Onda al cambiar de modo ──
   Con la View Transitions API el navegador toma una foto de la página en el
   modo actual, aplica el nuevo y nos deja animar la foto nueva encima. La
   recortamos con un círculo de borde ondulado que nace en el botón y crece
   hasta cubrir la pantalla, como una ola. Sin soporte del navegador o con
   "reducir movimiento", el cambio es instantáneo como antes. */

const WAVE_MS = 800;
const WAVE_POINTS = 72; // puntos del borde (más = más suave)
const WAVE_FRAMES = 36;
const WAVE_LOBES = 9; // cuántas "olas" tiene el borde

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

const wavePolygon = (cx, cy, r, amp, phase) => {
  const pts = [];
  for (let i = 0; i < WAVE_POINTS; i++) {
    const a = (i / WAVE_POINTS) * Math.PI * 2;
    const rr = Math.max(0, r + amp * Math.sin(WAVE_LOBES * a + phase));
    pts.push(`${(cx + rr * Math.cos(a)).toFixed(1)}px ${(cy + rr * Math.sin(a)).toFixed(1)}px`);
  }
  return `polygon(${pts.join(",")})`;
};

const waveFrames = (cx, cy) => {
  const w = window.innerWidth;
  const h = window.innerHeight;
  // hasta la esquina más lejana, más el alto de la ola para que no quede un borde
  const far = Math.hypot(Math.max(cx, w - cx), Math.max(cy, h - cy));
  const frames = [];
  for (let f = 0; f <= WAVE_FRAMES; f++) {
    const t = f / WAVE_FRAMES;
    const r = easeInOut(t) * (far + 60);
    // la ola es marcada al salir y se aplana al cubrir la pantalla
    const amp = Math.min(r * 0.25, 26) * (1 - t * 0.7);
    frames.push({ clipPath: wavePolygon(cx, cy, r, amp, t * Math.PI * 3) });
  }
  return frames;
};

const canAnimate = () =>
  typeof document !== "undefined" &&
  typeof document.startViewTransition === "function" &&
  !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Cambia de modo con la onda. origin: el evento del clic (o el botón) para saber de dónde nace. */
export function setColorModeAnimated(mode, origin) {
  if (!canAnimate()) return setColorMode(mode);

  let cx = window.innerWidth - 40;
  let cy = 40;
  const el = origin?.currentTarget ?? origin;
  if (el?.getBoundingClientRect) {
    const r = el.getBoundingClientRect();
    cx = r.left + r.width / 2;
    cy = r.top + r.height / 2;
  } else if (origin?.clientX != null) {
    cx = origin.clientX;
    cy = origin.clientY;
  }

  const root = document.documentElement;
  root.classList.add("ez-wave");
  // flushSync: React pinta el ícono nuevo (sol/luna) antes de la foto nueva
  const transition = document.startViewTransition(() => flushSync(() => setColorMode(mode)));
  transition.ready
    .then(() =>
      root.animate(waveFrames(cx, cy), {
        duration: WAVE_MS,
        easing: "linear",
        pseudoElement: "::view-transition-new(root)",
      }),
    )
    .catch(() => {});
  transition.finished.catch(() => {}).finally(() => root.classList.remove("ez-wave"));
}

// modo actual ("light" | "dark") y función para cambiarlo (toggle acepta el evento del clic)
export function useColorMode() {
  const mode = useSyncExternalStore(subscribe, resolve, () => "light");
  return {
    mode,
    setMode: setColorMode,
    toggle: (e) => setColorModeAnimated(mode === "dark" ? "light" : "dark", e),
  };
}
