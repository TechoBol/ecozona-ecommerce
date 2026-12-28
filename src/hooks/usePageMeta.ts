import { useEffect } from "react";

/* ── Datos de la página para Google ──
   Cambia la descripción, el link canónico y los og:* mientras la página está
   abierta, y agrega datos estructurados (JSON-LD) si se pasan. Al salir
   devuelve lo que había (los de index.html, que valen para la portada).
   Google lee estos datos después de ejecutar la página; WhatsApp y Facebook
   no ejecutan JavaScript y siguen viendo los de index.html. */

type PageMeta = {
  description?: string;
  path?: string;
  title?: string;
  jsonLd?: Record<string, unknown> | null;
};

const setAttr = (selector: string, attr: string, value: string | undefined) => {
  const el = document.head.querySelector(selector);
  if (!el || value == null) return () => {};
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => {
    if (previous == null) el.removeAttribute(attr);
    else el.setAttribute(attr, previous);
  };
};

export function usePageMeta({ description, path, title, jsonLd }: PageMeta) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    const url = path ? `${window.location.origin}${path}` : undefined;
    const restore = [
      setAttr('meta[name="description"]', "content", description),
      setAttr('meta[property="og:description"]', "content", description),
      setAttr('meta[property="og:title"]', "content", title),
      setAttr('link[rel="canonical"]', "href", url),
      setAttr('meta[property="og:url"]', "content", url),
    ];

    let script: HTMLScriptElement | null = null;
    if (ld) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = ld;
      document.head.appendChild(script);
    }

    return () => {
      restore.forEach((fn) => fn());
      script?.remove();
    };
  }, [description, path, title, ld]);
}
