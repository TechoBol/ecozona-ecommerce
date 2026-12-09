import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import dayjs from "dayjs";
import "dayjs/locale/es";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

import { useIsMobile } from "../../../hooks/useIsMobile";
import { useLockBodyScroll } from "../../../hooks/useLockBodyScroll";
import { IconButton, IconOnlyButton } from "../components/Buttons.styles";
import {
    NavRow,
    NavButton,
    TitleButton,
    DaysGrid,
    Weekday,
    Day,
    CalendarHint,
} from "./DatePicker.styles";
import {
    DateRangeOverlay,
    DateRangePopover,
    DateRangeHandle,
    DateRangeSummary,
    DateRangeFooter,
    DateRangeClear,
    DateRangeDone,
} from "../components/DateRangeFilter.styles";

/* =========================================================
   Filtro por rango de fechas de Ecozona (sin MUI)
   ---------------------------------------------------------
     <DateRangeFilter
       start={startDate}            // dayjs | null
       end={endDate}                // dayjs | null
       onChange={({ start, end }) => { setStartDate(start); setEndDate(end); }}
     />

   Desktop: botón "Todas las fechas" / "01/07/26 – 16/11/26" + calendario flotante.
   Móvil: botón circular con ícono + hoja inferior.
   Primer toque = inicio, segundo toque = fin (si es anterior, se invierten).
   ========================================================= */

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];
const POPOVER_WIDTH = 320;
const MARGIN = 16;

export default function DateRangeFilter({ start, end, onChange, maxDate }) {
    const isMobile = useIsMobile();
    const [open, setOpen] = useState(false);
    const [cursor, setCursor] = useState(() => (end || start || dayjs()).startOf("month"));
    const [pos, setPos] = useState({ top: 0, left: 0 });

    const triggerRef = useRef(null);
    const panelRef = useRef(null);

    useLockBodyScroll(open && isMobile);

    const today = dayjs().startOf("day");
    const max = maxDate ? dayjs(maxDate).startOf("day") : null;
    const hasRange = Boolean(start || end);

    const label = hasRange
        ? `${start ? start.format("DD/MM/YY") : "…"} – ${end ? end.format("DD/MM/YY") : "…"}`
        : "Todas las fechas";

    /* ---------- abrir / cerrar ---------- */

    const openPicker = () => {
        setCursor((end || start || today).startOf("month"));
        setOpen(true);
    };

    const close = () => setOpen(false);

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && close();
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    /* Posición en desktop: bajo el botón, alineado a su borde derecho */
    useLayoutEffect(() => {
        if (!open || isMobile) return;
        const place = () => {
            const r = triggerRef.current?.getBoundingClientRect();
            if (!r) return;
            let left = r.right - POPOVER_WIDTH;
            left = Math.max(MARGIN, Math.min(left, window.innerWidth - POPOVER_WIDTH - MARGIN));
            setPos({ top: r.bottom + 8, left });
        };
        place();
        window.addEventListener("resize", place);
        window.addEventListener("scroll", place, true);
        return () => {
            window.removeEventListener("resize", place);
            window.removeEventListener("scroll", place, true);
        };
    }, [open, isMobile]);

    /* ---------- selección (misma lógica que antes) ---------- */

    const pick = (date) => {
        const hasRealRange = start && end && !start.isSame(end, "day");
        if (!start || hasRealRange) {
            onChange({ start: date, end: date });
            return;
        }
        if (date.isSame(start, "day")) return;
        if (date.isBefore(start, "day")) onChange({ start: date, end: start });
        else onChange({ start, end: date });
    };

    const clear = () => onChange({ start: null, end: null });

    /* ---------- días del mes (semana empieza en lunes) ---------- */

    const days = useMemo(() => {
        const first = cursor.startOf("month");
        const offset = (first.day() + 6) % 7;
        const from = first.subtract(offset, "day");
        const list = Array.from({ length: 42 }, (_, i) => from.add(i, "day"));
        return list.slice(35).every((d) => d.month() !== cursor.month()) ? list.slice(0, 35) : list;
    }, [cursor]);

    const canGoNext = !max || cursor.add(1, "month").startOf("month").isBefore(max.add(1, "day"));
    const singleDay = start && end && start.isSame(end, "day");

    const hint = !start
        ? "Toca la fecha de inicio"
        : singleDay
            ? "Toca otra fecha para elegir hasta cuándo"
            : null;

    /* ---------- render ---------- */

    const panel = (
        <>
            <DateRangeHandle aria-hidden="true" />

            <DateRangeSummary>
                <span>Rango de fechas</span>
                <strong>{hasRange ? label : "Sin filtro"}</strong>
            </DateRangeSummary>

            <NavRow>
                <NavButton type="button" aria-label="Mes anterior" onClick={() => setCursor(cursor.subtract(1, "month"))}>
                    <ChevronLeft size={18} strokeWidth={2.2} />
                </NavButton>
                <TitleButton as="span">{cursor.locale("es").format("MMMM YYYY")}</TitleButton>
                <NavButton
                    type="button"
                    aria-label="Mes siguiente"
                    disabled={!canGoNext}
                    onClick={() => setCursor(cursor.add(1, "month"))}
                >
                    <ChevronRight size={18} strokeWidth={2.2} />
                </NavButton>
            </NavRow>

            <DaysGrid $range role="grid" aria-label={cursor.locale("es").format("MMMM YYYY")}>
                {WEEKDAYS.map((w, i) => (
                    <Weekday key={`${w}-${i}`} aria-hidden="true">
                        {w}
                    </Weekday>
                ))}

                {days.map((d) => {
                    const isStart = start && d.isSame(start, "day");
                    const isEnd = end && d.isSame(end, "day");
                    const inRange =
                        start && end && d.isAfter(start, "day") && d.isBefore(end, "day");
                    return (
                        <Day
                            key={d.format("YYYY-MM-DD")}
                            type="button"
                            role="gridcell"
                            aria-selected={Boolean(isStart || isEnd || inRange)}
                            aria-label={d.locale("es").format("dddd D [de] MMMM [de] YYYY")}
                            $outside={d.month() !== cursor.month()}
                            $today={d.isSame(today, "day")}
                            $selected={isStart || isEnd}
                            $inRange={inRange}
                            $rangeStart={isStart && !singleDay}
                            $rangeEnd={isEnd && !singleDay}
                            disabled={max ? d.isAfter(max, "day") : false}
                            onClick={() => pick(d)}
                        >
                            {d.date()}
                        </Day>
                    );
                })}
            </DaysGrid>

            {hint && <CalendarHint>{hint}</CalendarHint>}

            <DateRangeFooter>
                <DateRangeClear type="button" onClick={clear} disabled={!hasRange}>
                    <X size={14} />
                    Limpiar fechas
                </DateRangeClear>
                <DateRangeDone type="button" onClick={close}>
                    Listo
                </DateRangeDone>
            </DateRangeFooter>
        </>
    );

    return (
        <>
            {isMobile ? (
                <IconOnlyButton
                    ref={triggerRef}
                    type="button"
                    $variant="outline"
                    $active={hasRange}
                    aria-label={hasRange ? `Fechas: ${label}` : "Filtrar por fecha"}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    onClick={() => (open ? close() : openPicker())}
                >
                    <CalendarDays size={18} />
                </IconOnlyButton>
            ) : (
                <IconButton
                    ref={triggerRef}
                    type="button"
                    $variant={hasRange ? "dark" : "outline"}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    onClick={() => (open ? close() : openPicker())}
                >
                    <CalendarDays size={16} />
                    {label}
                    <ChevronDown size={14} />
                </IconButton>
            )}

            {open &&
                createPortal(
                    <>
                        <DateRangeOverlay onClick={close} />
                        <DateRangePopover
                            ref={panelRef}
                            role="dialog"
                            aria-label="Filtrar por rango de fechas"
                            style={isMobile ? undefined : { top: pos.top, left: pos.left }}
                        >
                            {panel}
                        </DateRangePopover>
                    </>,
                    document.body,
                )}
        </>
    );
}