import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import styled from "styled-components";

import { useColorMode } from "../../utils/colorMode";

/* ── Captcha (Cloudflare Turnstile) ──
   Casi siempre invisible: Cloudflare revisa el navegador por su cuenta y solo
   muestra una casilla "Verifica que eres humano" si algo le parece raro.
   Sin VITE_TURNSTILE_SITE_KEY no se muestra nada y getToken() devuelve null
   (el backend tampoco lo pide si no tiene TURNSTILE_SECRET).

   Uso: const ref = useRef(); <Captcha ref={ref} />
        const token = await ref.current.getToken();  // al enviar
   Cada token sirve una sola vez: después de usarlo se pide uno nuevo solo. */

const CAPTCHA_SITE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY || "").trim();

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
const TOKEN_WAIT_MS = 15000;

let scriptPromise = null;
const loadScript = () => {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = SCRIPT_SRC;
      s.async = true;
      s.defer = true;
      s.onload = () => resolve(window.turnstile);
      s.onerror = () => {
        scriptPromise = null;
        reject(new Error("No se pudo cargar la verificación"));
      };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
};

const Box = styled.div`
  display: flex;
  justify-content: center;
  /* sin desafío no ocupa espacio */
  &:empty {
    display: none;
  }
  iframe {
    max-width: 100%;
  }
`;

const Captcha = forwardRef(function Captcha(_props, ref) {
  const { mode } = useColorMode();
  const boxRef = useRef(null);
  const widgetId = useRef(null);
  const token = useRef(null);
  const waiters = useRef([]);

  const settle = (value) => {
    token.current = value;
    if (value) {
      waiters.current.forEach((w) => w.resolve(value));
      waiters.current = [];
    }
  };

  useEffect(() => {
    if (!CAPTCHA_SITE_KEY) return undefined;
    let cancelled = false;
    loadScript()
      .then((turnstile) => {
        if (cancelled || !boxRef.current) return;
        widgetId.current = turnstile.render(boxRef.current, {
          sitekey: CAPTCHA_SITE_KEY,
          appearance: "interaction-only", // solo aparece si hace falta un clic
          theme: mode === "dark" ? "dark" : "light",
          language: "es",
          action: "shop-login",
          callback: (t) => settle(t),
          "expired-callback": () => {
            token.current = null;
            turnstile.reset(widgetId.current);
          },
          "error-callback": () => {
            token.current = null;
            waiters.current.forEach((w) => w.reject(new Error("No pudimos comprobar que no eres un robot. Intenta de nuevo")));
            waiters.current = [];
            return true; // nosotros mostramos el error
          },
        });
      })
      .catch(() => {
        waiters.current.forEach((w) => w.reject(new Error("No se pudo cargar la verificación. Revisa tu conexión")));
        waiters.current = [];
      });
    return () => {
      cancelled = true;
      if (widgetId.current != null) window.turnstile?.remove(widgetId.current);
      widgetId.current = null;
      token.current = null;
    };
    // el tema se toma al abrir; no se vuelve a crear al cambiar de modo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useImperativeHandle(ref, () => ({
    /** El token para mandar al backend (espera a que Cloudflare termine). null si no hay captcha. */
    getToken: () => {
      if (!CAPTCHA_SITE_KEY) return Promise.resolve(null);
      const ready = token.current;
      if (ready) {
        // se usa una sola vez: se pide otro para el próximo envío
        token.current = null;
        if (widgetId.current != null) window.turnstile?.reset(widgetId.current);
        return Promise.resolve(ready);
      }
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          waiters.current = waiters.current.filter((w) => w.resolve !== done);
          reject(new Error("La verificación está tardando. Intenta de nuevo"));
        }, TOKEN_WAIT_MS);
        const done = (t) => {
          clearTimeout(timer);
          token.current = null;
          if (widgetId.current != null) window.turnstile?.reset(widgetId.current);
          resolve(t);
        };
        waiters.current.push({
          resolve: done,
          reject: (e) => {
            clearTimeout(timer);
            reject(e);
          },
        });
      });
    },
  }));

  if (!CAPTCHA_SITE_KEY) return null;
  return <Box ref={boxRef} />;
});

export default Captcha;
