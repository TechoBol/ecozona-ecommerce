import { useEffect, useRef } from "react";
import { create } from "zustand";

/* ── Barra superior en móvil ──
   Por defecto muestra el nombre de la sección activa del Sidebar.
   Una página puede cambiarla con useMobileTopBar():

   // lista: el subtítulo aparece en la barra al hacer scroll
   useMobileTopBar({ subtitle: "10 trabajadores" });

   // subtítulo siempre visible (la página no lo muestra en otro lado)
   useMobileTopBar({ subtitle: "General · 221 productos", pinSubtitle: true });

   // detalle: flecha de volver en lugar del avatar + título propio
   useMobileTopBar({ title: "Ronald Paniagua", subtitle: "Trabajador", onBack: () => navigate(-1) });

   Al salir de la página la barra vuelve sola a lo de siempre. */

type TopBarState = {
  title?: string;
  subtitle?: string;
  pinSubtitle?: boolean;
  onBack?: () => void;
  set: (next: Omit<TopBarState, "set" | "reset">) => void;
  reset: () => void;
};

export const useMobileTopBarStore = create<TopBarState>((set) => ({
  title: undefined,
  subtitle: undefined,
  pinSubtitle: false,
  onBack: undefined,
  set: (next) => set(next),
  reset: () => set({ title: undefined, subtitle: undefined, pinSubtitle: false, onBack: undefined }),
}));

type Options = {
  /** Reemplaza el nombre de la sección (ej. el nombre del trabajador) */
  title?: string;
  /** En listas se ve al hacer scroll; con onBack o pinSubtitle se ve siempre */
  subtitle?: string;
  /** Mostrar el subtítulo siempre, no solo al hacer scroll (ej. Inventario) */
  pinSubtitle?: boolean;
  /** Muestra la flecha de volver en lugar del avatar */
  onBack?: () => void;
};

export function useMobileTopBar({ title, subtitle, pinSubtitle = false, onBack }: Options = {}): void {
  const setBar = useMobileTopBarStore((s) => s.set);
  const reset = useMobileTopBarStore((s) => s.reset);

  // la última función de volver, sin re-suscribir en cada render
  const backRef = useRef(onBack);
  backRef.current = onBack;
  const hasBack = Boolean(onBack);

  useEffect(() => {
    setBar({
      title,
      subtitle,
      pinSubtitle,
      onBack: hasBack ? () => backRef.current?.() : undefined,
    });
  }, [title, subtitle, pinSubtitle, hasBack, setBar]);

  useEffect(() => reset, [reset]);
}
