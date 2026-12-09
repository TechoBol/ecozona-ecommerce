import { createElement, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { usePermissions } from "../../hooks/usePermissions"; // ajusta el path si difiere

// Envuelve la ruta "/" con esto. Usa la misma regla que decide si
// "Inicio" aparece en el Sidebar (permissions.canViewHome), así que
// ambos comportamientos quedan controlados desde un único lugar.
export default function HomeGuard({ children }: { children: ReactNode }) {
  const permissions = usePermissions();

  if (!permissions.canViewHome) {
    return createElement(Navigate, { to: "/inventory", replace: true });
  }

  return children;
}

/*
Uso en el router:

<Route
  path="/"
  element={
    <HomeGuard>
      <Home />
    </HomeGuard>
  }
/>
*/