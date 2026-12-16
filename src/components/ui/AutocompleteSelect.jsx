import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Search, ChevronDown, X, Check } from "lucide-react";

import {
  AutocompleteField,
  AutocompleteLabel,
  AutocompleteWrapper,
  AutocompleteAdornment,
  AutocompleteInput,
  AutocompleteAction,
  AutocompleteDropdown,
  AutocompleteList,
  AutocompleteItem,
  AutocompleteText,
  AutocompleteName,
  AutocompleteSubtitle,
  AutocompleteEmpty,
  AutocompleteLoading,
} from "../ui/components/Autocomplete.styles ";

/* =========================================================
   AutocompleteSelect de Ecozona: buscador con lista flotante
   ---------------------------------------------------------
   Un solo componente para elegir sucursal, línea, marca,
   producto, cliente... Estilos en Autocomplete.styles.

   Uso básico (igual que antes):
     <AutocompleteSelect
       options={lines}
       value={line}
       onChange={(l) => setLine(l)}
       placeholder="Buscar línea..."
     />

   Opcionales:
     label="Sucursal"                   etiqueta arriba del campo
     getLabel / getKey                  por defecto item.name / item.id
     getDescription={(p) => p.code}     texto gris debajo de cada opción
     clearable                          muestra ✕ para quitar la selección
     emptyText="Sin resultados"
     autoFocus                          enfoca y abre la lista al montarse
     onClose={() => ...}                se llama al cerrar la lista
     menuMinWidth={300}                 ancho mínimo de la lista (campos angostos)

   Búsqueda externa (ej. useProductSearch):
     onQueryChange={(q) => searchProducts(q)}
     filterLocally={false}
     loading={searching}
   ========================================================= */

const defaultGetLabel = (item) => item?.name ?? String(item ?? "");
const defaultGetKey = (item) => item?.id ?? String(item);
const normalize = (s) =>
  String(s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export default function AutocompleteSelect({
  label,
  placeholder = "Buscar...",
  options = [],
  value = null,
  onChange,
  getLabel = defaultGetLabel,
  getKey = defaultGetKey,
  getDescription,
  onQueryChange,
  filterLocally = true,
  loading = false,
  disabled = false,
  clearable = false,
  emptyText = "Sin resultados",
  maxResults = 100,
  autoFocus = false,
  onClose,
  menuMinWidth = 0,
  id,
}) {
  const autoId = useId().replace(/:/g, "");
  const inputId = id || `ac-${autoId}`;
  const listId = `${inputId}-list`;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [pos, setPos] = useState({ top: 0, left: 0, width: 0 });

  const controlRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  /* ---------- opciones visibles ---------- */
  const visible = useMemo(() => {
    let list = options;
    if (filterLocally && query.trim()) {
      const q = normalize(query);
      list = options.filter((o) =>
        normalize(`${getLabel(o)} ${getDescription ? getDescription(o) : ""}`).includes(q),
      );
    }
    return list.slice(0, maxResults);
  }, [options, query, filterLocally, getLabel, getDescription, maxResults]);

  useEffect(() => setActive(0), [query, open]);

  /* ---------- abrir / cerrar ---------- */
  const openList = () => {
    if (disabled || open) return;
    setQuery("");
    onQueryChange?.("");
    setOpen(true);
  };

  const closeList = () => {
    setOpen(false);
    setQuery("");
    onClose?.();
  };

  const pick = (item) => {
    onChange?.(item);
    closeList();
    inputRef.current?.blur();
  };

  /* Abrir al montarse (ej. al tocar una tarjeta para cambiar el producto) */
  useEffect(() => {
    if (!autoFocus || disabled) return;
    inputRef.current?.focus();
    openList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* Cerrar al hacer clic fuera */
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (
        controlRef.current?.contains(e.target) ||
        listRef.current?.contains(e.target)
      )
        return;
      closeList();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
    };
  }, [open]);

  /* Posición de la lista (fixed, bajo el campo o encima si no entra) */
  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = controlRef.current?.getBoundingClientRect();
      if (!r) return;
      const height = Math.min(listRef.current?.offsetHeight || 280, 280);
      const below = r.bottom + 6;
      const fitsBelow = below + height <= window.innerHeight - 8;
      const top = fitsBelow || r.top - height - 6 < 8 ? below : r.top - height - 6;
      const width = Math.min(Math.max(r.width, menuMinWidth), window.innerWidth - 16);
      const left = Math.max(8, Math.min(r.left, window.innerWidth - width - 8));
      setPos({ top, left, width });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, visible.length, loading]);

  /* Mantener visible la opción activa al usar el teclado */
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector(`[data-index="${active}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  /* ---------- teclado ---------- */
  const onKeyDown = (e) => {
    if (!open && (e.key === "ArrowDown" || e.key === "Enter")) {
      e.preventDefault();
      openList();
      return;
    }
    if (!open) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, visible.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (visible[active]) pick(visible[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeList();
    }
  };

  const handleInput = (e) => {
    const q = e.target.value;
    if (!open) setOpen(true);
    setQuery(q);
    onQueryChange?.(q);
  };

  const selectedKey = value != null ? getKey(value) : null;
  const shownValue = open ? query : value != null ? getLabel(value) : "";

  return (
    <AutocompleteField>
      {label && <AutocompleteLabel htmlFor={inputId}>{label}</AutocompleteLabel>}

      <AutocompleteWrapper
        ref={controlRef}
        onMouseDown={(e) => {
          if (disabled) return;
          if (e.target !== inputRef.current) e.preventDefault();
          inputRef.current?.focus();
          openList();
        }}
      >
        <AutocompleteAdornment aria-hidden="true">
          <Search size={18} />
        </AutocompleteAdornment>

        <AutocompleteInput
          ref={inputRef}
          id={inputId}
          $withIcon
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && visible[active] ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder={open && value != null ? getLabel(value) : placeholder}
          value={shownValue}
          disabled={disabled}
          onFocus={openList}
          onChange={handleInput}
          onKeyDown={onKeyDown}
        />

        {clearable && value != null && !open ? (
          <AutocompleteAction
            type="button"
            $filled
            aria-label="Quitar selección"
            disabled={disabled}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              onChange?.(null);
            }}
          >
            <X size={15} />
          </AutocompleteAction>
        ) : (
          <AutocompleteAction
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            $rotated={open}
            disabled={disabled}
          >
            <ChevronDown size={16} />
          </AutocompleteAction>
        )}
      </AutocompleteWrapper>

      {open &&
        createPortal(
          <AutocompleteDropdown
            ref={listRef}
            style={{ position: "fixed", top: pos.top, left: pos.left, right: "auto", width: pos.width }}
          >
            <AutocompleteList id={listId} role="listbox">
              {loading ? (
                <AutocompleteLoading>Buscando...</AutocompleteLoading>
              ) : visible.length === 0 ? (
                <AutocompleteEmpty>{emptyText}</AutocompleteEmpty>
              ) : (
                visible.map((item, i) => {
                  const key = getKey(item);
                  const isSelected = key === selectedKey;
                  const description = getDescription?.(item);
                  return (
                    <AutocompleteItem
                      key={key}
                      type="button"
                      tabIndex={-1}
                      id={`${listId}-${i}`}
                      data-index={i}
                      role="option"
                      aria-selected={isSelected}
                      $active={i === active}
                      onMouseEnter={() => setActive(i)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        pick(item);
                      }}
                    >
                      <AutocompleteText>
                        <AutocompleteName style={isSelected ? { fontWeight: 600 } : undefined}>
                          {getLabel(item)}
                        </AutocompleteName>
                        {description && <AutocompleteSubtitle>{description}</AutocompleteSubtitle>}
                      </AutocompleteText>
                      {isSelected && <Check size={16} aria-hidden="true" />}
                    </AutocompleteItem>
                  );
                })
              )}
            </AutocompleteList>
          </AutocompleteDropdown>,
          document.body,
        )}
    </AutocompleteField>
  );
}