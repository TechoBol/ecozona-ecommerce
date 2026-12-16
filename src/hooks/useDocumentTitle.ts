import { useEffect } from "react";

/* Título de la pestaña mientras la página está abierta; al salir se
   devuelve el que había antes (si no, quedaba pegado en la tienda). */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}
