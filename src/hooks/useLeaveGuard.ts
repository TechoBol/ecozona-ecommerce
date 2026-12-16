import { useEffect, useRef } from "react";

/* ── Evita salir de la pantalla por accidente ──
   Mientras `active` es true:
   - el botón atrás (del navegador o de Android) NO navega: se llama a
     onAttempt para que la pantalla decida (p. ej. pedir confirmación);
   - cerrar o recargar la pestaña muestra el aviso del navegador.

   Cómo funciona el "atrás": al activarse se agrega una entrada extra al
   historial con la MISMA URL. Atrás consume esa entrada (la ruta no cambia)
   y acá se vuelve a poner. Al desactivarse se quita, si sigue arriba.
   (BrowserRouter no tiene useBlocker; esto funciona igual.) */

const GUARD_KEY = "__leaveGuard";

// atrás "propios" (al quitar la entrada) que no deben contar como intento.
// El popstate llega después de que el guard se desactivó, así que lo marca
// un listener global que se registra una sola vez (y corre antes que los demás).
let pendingOwnBacks = 0;
let swallowerInstalled = false;
const OWN_BACK = "__ownBack";

const installSwallower = () => {
  if (swallowerInstalled) return;
  swallowerInstalled = true;
  window.addEventListener("popstate", (e) => {
    if (pendingOwnBacks > 0) {
      pendingOwnBacks -= 1;
      (e as any)[OWN_BACK] = true;
    }
  });
};

export function useLeaveGuard(active: boolean, onAttempt: () => void) {
  const attemptRef = useRef(onAttempt);
  attemptRef.current = onAttempt;

  useEffect(() => {
    if (!active) return;
    installSwallower();

    const guardId = `${Date.now()}-${Math.random()}`;
    window.history.pushState(
      { ...(window.history.state || {}), [GUARD_KEY]: guardId },
      "",
      window.location.href,
    );

    const onPopState = (e: PopStateEvent) => {
      if ((e as any)[OWN_BACK]) return;
      // se pulsó atrás: volver a poner la entrada y avisar
      window.history.pushState(
        { ...(window.history.state || {}), [GUARD_KEY]: guardId },
        "",
        window.location.href,
      );
      attemptRef.current();
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = ""; // necesario en Chrome/Android para mostrar el aviso
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("beforeunload", onBeforeUnload);

      // quitar la entrada extra solo si sigue arriba (si la app ya navegó
      // a otra pantalla, volver atrás desharía esa navegación)
      if (window.history.state?.[GUARD_KEY] === guardId) {
        pendingOwnBacks += 1;
        window.history.back();
      }
    };
  }, [active]);
}
