import { useEffect } from "react";

/* ── Bloquea el scroll de la página mientras un modal está abierto ──
   Funciona también en iOS Safari: fija el body en su posición actual
   y al cerrar lo devuelve exactamente al mismo punto.
   Soporta modales anidados (lleva la cuenta de cuántos hay abiertos).

   Uso:  useLockBodyScroll(open);
*/

type SavedStyles = {
    bodyPosition: string;
    bodyTop: string;
    bodyLeft: string;
    bodyRight: string;
    bodyWidth: string;
    bodyHeight: string;
    bodyMinHeight: string;
    bodyOverflow: string;
    htmlOverflow: string;
};

let lockCount = 0;
let savedScrollY = 0;
let savedStyles: SavedStyles | null = null;

export function useLockBodyScroll(locked: boolean): void {
    useEffect(() => {
        if (!locked) return;

        const { body, documentElement: html } = document;

        if (lockCount === 0) {
            savedScrollY = window.scrollY;
            savedStyles = {
                bodyPosition: body.style.position,
                bodyTop: body.style.top,
                bodyLeft: body.style.left,
                bodyRight: body.style.right,
                bodyWidth: body.style.width,
                bodyHeight: body.style.height,
                bodyMinHeight: body.style.minHeight,
                bodyOverflow: body.style.overflow,
                htmlOverflow: html.style.overflow,
            };

            body.style.position = "fixed";
            body.style.top = `-${savedScrollY}px`;
            body.style.left = "0";
            body.style.right = "0";
            body.style.width = "100%";
            /* Si el CSS global le pone height: 100% al body, al fijarlo medía solo
               la pantalla y, con overflow hidden, recortaba la página: debajo del
               modal se veía un recuadro vacío. Con height auto el body mide lo
               mismo que su contenido y no corta nada. */
            body.style.height = "auto";
            body.style.minHeight = "100%";
            body.style.overflow = "hidden";
            html.style.overflow = "hidden";
        }

        lockCount += 1;

        return () => {
            lockCount -= 1;
            if (lockCount > 0 || !savedStyles) return;

            body.style.position = savedStyles.bodyPosition;
            body.style.top = savedStyles.bodyTop;
            body.style.left = savedStyles.bodyLeft;
            body.style.right = savedStyles.bodyRight;
            body.style.width = savedStyles.bodyWidth;
            body.style.height = savedStyles.bodyHeight;
            body.style.minHeight = savedStyles.bodyMinHeight;
            body.style.overflow = savedStyles.bodyOverflow;
            html.style.overflow = savedStyles.htmlOverflow;
            window.scrollTo(0, savedScrollY);
            savedStyles = null;
        };
    }, [locked]);
}

export default useLockBodyScroll;