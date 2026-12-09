import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MoreHorizontal } from "lucide-react";

import { ActionIcon } from "./components/TableActions.styles";
import { CircleButton } from "./components/Buttons.styles";
import {
    MenuPopover,
    MenuItem,
    MenuItemText,
    MenuDivider,
    SheetOverlay,
    Sheet,
    SheetHandle,
    SheetHeader,
} from "./components/ActionMenu.styles";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

/* =========================================================
   Menú "⋯" con acciones de una fila
   ---------------------------------------------------------
   <ActionMenu
     title="AL-160 · Bs. 48,00"        // encabezado de la hoja en móvil
     subtitle="Pagada con QR"
     items={[
       { key: "pay", label: "Pasar a efectivo", icon: Repeat, onClick: ... },
       { key: "date", label: "Cambiar fecha", icon: CalendarDays,
         disabled: true, hint: "Ya se cambió una vez" },
       { divider: true },
       { key: "cancel", label: "Anular venta", icon: Ban, danger: true, onClick: ... },
     ]}
   />
   variant="card": en tarjetas de móvil el botón es un círculo gris de 40px.
   ========================================================= */

const MENU_WIDTH = 240;
const GAP = 6;

export default function ActionMenu({
    items = [],
    title,
    subtitle,
    label = "Más acciones",
    disabled = false,
    variant = "table",
}) {
    const isMobile = useIsMobile();
    const [open, setOpen] = useState(false);
    const [pos, setPos] = useState(null);
    const triggerRef = useRef(null);
    const menuRef = useRef(null);

    // sin ítems ocultos (false/null) ni separadores sobrantes: al inicio, al
    // final o dos seguidos (pasa cuando un permiso oculta opciones)
    const visible = [];
    for (const item of items) {
        if (!item) continue;
        if (item.divider && (!visible.length || visible[visible.length - 1].divider)) continue;
        visible.push(item);
    }
    while (visible.length && visible[visible.length - 1].divider) visible.pop();
    const sheetOpen = open && isMobile;
    useLockBodyScroll(sheetOpen);

    const close = () => setOpen(false);

    // posición del menú en desktop: debajo y alineado a la derecha; arriba si no entra
    useLayoutEffect(() => {
        if (!open || isMobile || !triggerRef.current) return;
        const place = () => {
            const r = triggerRef.current.getBoundingClientRect();
            const h = menuRef.current?.offsetHeight || 0;
            const below = r.bottom + GAP + h <= window.innerHeight - 8;
            setPos({
                top: below ? r.bottom + GAP : Math.max(8, r.top - GAP - h),
                left: Math.max(8, Math.min(r.right - MENU_WIDTH, window.innerWidth - MENU_WIDTH - 8)),
            });
        };
        place();
        // se recalcula una vez que el menú ya tiene alto
        const id = requestAnimationFrame(place);
        return () => cancelAnimationFrame(id);
    }, [open, isMobile]);

    // cerrar al hacer click afuera, con Escape o al hacer scroll / cambiar tamaño
    useEffect(() => {
        if (!open) return;
        const onDown = (e) => {
            if (menuRef.current?.contains(e.target) || triggerRef.current?.contains(e.target)) return;
            close();
        };
        const onKey = (e) => {
            if (e.key !== "Escape") return;
            e.preventDefault(); // que no cierre también un modal de atrás
            close();
            triggerRef.current?.focus();
        };
        const onScroll = (e) => {
            if (menuRef.current?.contains(e.target)) return;
            close();
        };
        document.addEventListener("mousedown", onDown);
        document.addEventListener("keydown", onKey);
        if (!isMobile) {
            window.addEventListener("scroll", onScroll, true);
            window.addEventListener("resize", close);
        }
        return () => {
            document.removeEventListener("mousedown", onDown);
            document.removeEventListener("keydown", onKey);
            window.removeEventListener("scroll", onScroll, true);
            window.removeEventListener("resize", close);
        };
    }, [open, isMobile]);

    // al abrir en desktop, el foco va al primer ítem disponible
    useEffect(() => {
        if (!open || isMobile || !pos) return;
        menuRef.current?.querySelector("button:not(:disabled)")?.focus();
    }, [open, isMobile, pos]);

    const run = (item) => {
        if (item.disabled) return;
        close();
        item.onClick?.();
    };

    // flechas arriba/abajo entre los ítems
    const onMenuKeyDown = (e) => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        const buttons = [...(menuRef.current?.querySelectorAll("button:not(:disabled)") || [])];
        const i = buttons.indexOf(document.activeElement);
        const next = e.key === "ArrowDown" ? i + 1 : i - 1;
        buttons[(next + buttons.length) % buttons.length]?.focus();
    };

    const renderItems = () =>
        visible.map((item, i) =>
            item.divider ? (
                isMobile ? null : <MenuDivider key={`d${i}`} role="separator" />
            ) : (
                <Fragment key={item.key || item.label}>
                    <MenuItem
                        type="button"
                        role="menuitem"
                        $danger={item.danger}
                        disabled={item.disabled}
                        title={item.disabled ? item.hint : undefined}
                        onClick={() => run(item)}
                    >
                        {item.icon && <item.icon size={isMobile ? 18 : 16} aria-hidden="true" />}
                        <MenuItemText>
                            {item.label}
                            {item.disabled && item.hint && <small>{item.hint}</small>}
                        </MenuItemText>
                    </MenuItem>
                </Fragment>
            ),
        );

    const Trigger = variant === "card" ? CircleButton : ActionIcon;

    return (
        <>
            <Trigger
                ref={triggerRef}
                type="button"
                aria-label={label}
                aria-haspopup="menu"
                aria-expanded={open}
                disabled={disabled}
                onClick={() => setOpen((o) => !o)}
            >
                <MoreHorizontal size={18} />
            </Trigger>

            {open &&
                !isMobile &&
                createPortal(
                    <MenuPopover
                        ref={menuRef}
                        role="menu"
                        aria-label={label}
                        onKeyDown={onMenuKeyDown}
                        style={{
                            width: MENU_WIDTH,
                            top: pos?.top ?? -9999,
                            left: pos?.left ?? -9999,
                        }}
                    >
                        {renderItems()}
                    </MenuPopover>,
                    document.body,
                )}

            {sheetOpen &&
                createPortal(
                    <SheetOverlay onMouseDown={(e) => e.target === e.currentTarget && close()}>
                        <Sheet ref={menuRef} role="menu" aria-label={title || label}>
                            <SheetHandle aria-hidden="true" />
                            {(title || subtitle) && (
                                <SheetHeader>
                                    {title && <strong>{title}</strong>}
                                    {subtitle && <span>{subtitle}</span>}
                                </SheetHeader>
                            )}
                            {renderItems()}
                        </Sheet>
                    </SheetOverlay>,
                    document.body,
                )}
        </>
    );
}
