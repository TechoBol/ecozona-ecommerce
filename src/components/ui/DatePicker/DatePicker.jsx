import React, {
    useEffect,
    useId,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";
import { createPortal } from "react-dom";
import dayjs from "dayjs";
import "dayjs/locale/es";
import {
    Calendar,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

import { useIsMobile } from "../../../hooks/useIsMobile";
import * as S from "./DatePicker.styles";

/* =========================================================
   DatePicker de Ecozona
   ---------------------------------------------------------
   Uso:
     <DatePicker
       label="Hasta"
       value={hasta}                 // dayjs | Date | string | null
       onChange={(d) => setHasta(d)} // recibe dayjs (inicio del día) o null
       maxDate={dayjs()}             // opcional
       minDate={...}                 // opcional
       allowClear                    // opcional: muestra "Limpiar"
     />
   Desktop: calendario flotante bajo el campo.
   Móvil: hoja que sube desde abajo.
   ========================================================= */

const WEEKDAYS = ["L", "M", "M", "J", "V", "S", "D"];
const MONTHS_SHORT = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const POPOVER_WIDTH = 320;
const GAP = 8;
const MARGIN = 12;

const toDay = (v) => {
    if (!v) return null;
    const d = dayjs(v);
    return d.isValid() ? d.startOf("day") : null;
};

export default function DatePicker({
    label,
    value,
    onChange,
    format = "DD/MM/YYYY",
    placeholder = "Selecciona una fecha",
    minDate,
    maxDate,
    disabled = false,
    allowClear = false,
    id,
    className,
}) {
    const autoId = useId();
    const fieldId = id || `dp-${autoId.replace(/:/g, "")}`;
    const isMobile = useIsMobile();

    const selected = toDay(value);
    const min = toDay(minDate);
    const max = toDay(maxDate);
    const today = dayjs().startOf("day");

    const [open, setOpen] = useState(false);
    const [view, setView] = useState("days"); // "days" | "months"
    const [cursor, setCursor] = useState(() => (selected || today).startOf("month"));
    const [pos, setPos] = useState({ top: 0, left: 0 });

    const triggerRef = useRef(null);
    const panelRef = useRef(null);

    /* ---------- abrir / cerrar ---------- */

    const openPicker = () => {
        if (disabled) return;
        setCursor((selected || today).startOf("month"));
        setView("days");
        setOpen(true);
    };

    const close = () => {
        setOpen(false);
        triggerRef.current?.focus();
    };

    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape") close();
        };
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [open]);

    /* ---------- posición del calendario (solo desktop) ---------- */

    useLayoutEffect(() => {
        if (!open || isMobile) return;

        const place = () => {
            const rect = triggerRef.current?.getBoundingClientRect();
            if (!rect) return;
            const height = panelRef.current?.offsetHeight || 380;

            let left = Math.min(rect.left, window.innerWidth - POPOVER_WIDTH - MARGIN);
            left = Math.max(MARGIN, left);

            let top = rect.bottom + GAP;
            const fitsBelow = top + height <= window.innerHeight - MARGIN;
            const fitsAbove = rect.top - height - GAP >= MARGIN;
            if (!fitsBelow && fitsAbove) top = rect.top - height - GAP;

            setPos({ top, left });
        };

        place();
        window.addEventListener("resize", place);
        window.addEventListener("scroll", place, true);
        return () => {
            window.removeEventListener("resize", place);
            window.removeEventListener("scroll", place, true);
        };
    }, [open, isMobile, view, cursor]);

    /* ---------- reglas de rango ---------- */

    const isOutOfRange = (d, unit = "day") =>
        (min && d.endOf(unit).isBefore(min)) || (max && d.startOf(unit).isAfter(max));

    const canGoPrev =
        view === "days"
            ? !min || cursor.subtract(1, "month").endOf("month").isAfter(min.subtract(1, "day"))
            : !min || cursor.subtract(1, "year").endOf("year").isAfter(min.subtract(1, "day"));

    const canGoNext =
        view === "days"
            ? !max || cursor.add(1, "month").startOf("month").isBefore(max.add(1, "day"))
            : !max || cursor.add(1, "year").startOf("year").isBefore(max.add(1, "day"));

    /* ---------- días visibles (semana empieza en lunes) ---------- */

    const days = useMemo(() => {
        const start = cursor.startOf("month");
        const offset = (start.day() + 6) % 7;
        const first = start.subtract(offset, "day");
        const list = Array.from({ length: 42 }, (_, i) => first.add(i, "day"));
        // si la última semana es entera del mes siguiente, se quita
        const lastWeek = list.slice(35);
        return lastWeek.every((d) => d.month() !== cursor.month()) ? list.slice(0, 35) : list;
    }, [cursor]);

    /* ---------- acciones ---------- */

    const pickDay = (d) => {
        if (isOutOfRange(d)) return;
        onChange?.(d.startOf("day"));
        close();
    };

    const pickMonth = (m) => {
        setCursor(cursor.month(m).startOf("month"));
        setView("days");
    };

    const goPrev = () =>
        setCursor(view === "days" ? cursor.subtract(1, "month") : cursor.subtract(1, "year"));
    const goNext = () =>
        setCursor(view === "days" ? cursor.add(1, "month") : cursor.add(1, "year"));

    const pickToday = () => {
        if (isOutOfRange(today)) return;
        onChange?.(today);
        close();
    };

    const clear = () => {
        onChange?.(null);
        close();
    };

    /* ---------- contenido del calendario ---------- */

    const monthTitle = cursor.locale("es").format("MMMM YYYY");

    const calendar = (
        <>
            <S.NavRow>
                <S.NavButton
                    type="button"
                    aria-label={view === "days" ? "Mes anterior" : "Año anterior"}
                    onClick={goPrev}
                    disabled={!canGoPrev}
                >
                    <ChevronLeft size={18} strokeWidth={2.2} />
                </S.NavButton>

                {view === "days" ? (
                    <S.TitleButton
                        type="button"
                        aria-label={`${monthTitle}. Cambiar mes o año`}
                        onClick={() => setView("months")}
                    >
                        {monthTitle}
                        <ChevronDown size={14} strokeWidth={2.4} />
                    </S.TitleButton>
                ) : (
                    <S.TitleButton type="button" $open onClick={() => setView("days")}>
                        {cursor.year()}
                        <ChevronDown size={14} strokeWidth={2.4} />
                    </S.TitleButton>
                )}

                <S.NavButton
                    type="button"
                    aria-label={view === "days" ? "Mes siguiente" : "Año siguiente"}
                    onClick={goNext}
                    disabled={!canGoNext}
                >
                    <ChevronRight size={18} strokeWidth={2.2} />
                </S.NavButton>
            </S.NavRow>

            {view === "days" ? (
                <S.DaysGrid role="grid" aria-label={monthTitle}>
                    {WEEKDAYS.map((w, i) => (
                        <S.Weekday key={`${w}-${i}`} aria-hidden="true">
                            {w}
                        </S.Weekday>
                    ))}

                    {days.map((d) => {
                        const isSelected = selected && d.isSame(selected, "day");
                        return (
                            <S.Day
                                key={d.format("YYYY-MM-DD")}
                                type="button"
                                role="gridcell"
                                aria-selected={!!isSelected}
                                aria-label={d.locale("es").format("dddd D [de] MMMM [de] YYYY")}
                                $outside={d.month() !== cursor.month()}
                                $today={d.isSame(today, "day")}
                                $selected={isSelected}
                                disabled={isOutOfRange(d)}
                                onClick={() => pickDay(d)}
                            >
                                {d.date()}
                            </S.Day>
                        );
                    })}
                </S.DaysGrid>
            ) : (
                <S.MonthsGrid>
                    {MONTHS_SHORT.map((m, i) => {
                        const monthDate = cursor.month(i);
                        return (
                            <S.MonthCell
                                key={m}
                                type="button"
                                $selected={selected && selected.year() === cursor.year() && selected.month() === i}
                                disabled={isOutOfRange(monthDate, "month")}
                                onClick={() => pickMonth(i)}
                            >
                                {m}
                            </S.MonthCell>
                        );
                    })}
                </S.MonthsGrid>
            )}
        </>
    );

    /* ---------- render ---------- */

    return (
        <S.Field className={className}>
            {label && <S.Label htmlFor={fieldId}>{label}</S.Label>}

            <S.Trigger
                ref={triggerRef}
                id={fieldId}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                $open={open}
                $empty={!selected}
                disabled={disabled}
                onClick={() => (open ? close() : openPicker())}
            >
                <Calendar size={18} />
                <S.TriggerText>{selected ? selected.format(format) : placeholder}</S.TriggerText>
                <ChevronDown size={16} />
            </S.Trigger>

            {open &&
                createPortal(
                    isMobile ? (
                        <>
                            <S.Overlay onClick={close} />
                            <S.Sheet ref={panelRef} role="dialog" aria-modal="true" aria-label={label || "Elegir fecha"}>
                                <S.SheetHandle aria-hidden="true" />
                                {label && <S.SheetTitle>{label}</S.SheetTitle>}
                                {calendar}
                                <S.SheetActions>
                                    {allowClear ? (
                                        <S.SheetButton type="button" onClick={clear}>
                                            Limpiar
                                        </S.SheetButton>
                                    ) : (
                                        <S.SheetButton type="button" onClick={pickToday} disabled={isOutOfRange(today)}>
                                            Hoy
                                        </S.SheetButton>
                                    )}
                                    <S.SheetButton type="button" $dark onClick={close}>
                                        Cerrar
                                    </S.SheetButton>
                                </S.SheetActions>
                            </S.Sheet>
                        </>
                    ) : (
                        <>
                            <S.Backdrop onClick={close} />
                            <S.Popover
                                ref={panelRef}
                                role="dialog"
                                aria-label={label || "Elegir fecha"}
                                style={{ top: pos.top, left: pos.left }}
                            >
                                {calendar}
                                <S.Footer>
                                    {allowClear ? (
                                        <S.FooterButton type="button" onClick={clear}>
                                            Limpiar
                                        </S.FooterButton>
                                    ) : (
                                        <span />
                                    )}
                                    <S.FooterButton
                                        type="button"
                                        $filled
                                        onClick={pickToday}
                                        disabled={isOutOfRange(today)}
                                    >
                                        Hoy
                                    </S.FooterButton>
                                </S.Footer>
                            </S.Popover>
                        </>
                    ),
                    document.body,
                )}
        </S.Field>
    );
}