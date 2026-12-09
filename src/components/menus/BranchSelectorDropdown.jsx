import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Building2, ChevronDown, Check, Globe, Warehouse, Store, Search, X } from "lucide-react";
import { theme } from "../ui/Theme";
import {
  TitleWrapper,
  TitleChevron,
  TitleButton,
  TitleIcon,
  TitleText,
  BranchPanel,
  BranchDropdownHeader,
  BranchDropdownItem,
  BranchDot,
  BranchList,
  BranchSearch,
  ClickCatcher,
  BranchSheetBody,
  BranchSheetSearch,
  BranchSheetList,
  BranchSheetGroup,
  BranchOption,
  BranchOptionIcon,
  BranchOptionText,
  BranchSheetEmpty,
} from "../ui/components/Branchselector.styles";
import {
  Overlay,
  Dialog,
  SheetHandle,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogDescription,
} from "../ui/components/Modal.styles";
import { CircleButton } from "../ui/components/Buttons.styles";
import { useIsMobile } from "../../hooks/useIsMobile";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";

const GENERAL_LOCATION = { id: 0, name: "GENERAL", type: "GENERAL" };

// A partir de cuántas sucursales aparece el buscador en la hoja (móvil)
const SEARCH_FROM = 7;

/* Agrupa como el desplegable: General (id 0) · Almacén (id 1) · Sucursales */
const groupLocations = (list) => ({
  general: list.filter((l) => l.id === 0),
  warehouse: list.filter((l) => l.id === 1),
  branches: list.filter((l) => l.id > 1),
});

/* ── Móvil: hoja desde abajo para elegir la sucursal ── */
function BranchSheet({ list, selectedLocation, onSelect, onClose }) {
  const [search, setSearch] = useState("");

  useLockBodyScroll(true);

  const query = search.trim().toLowerCase();
  const filtered = query ? list.filter((l) => l.name.toLowerCase().includes(query)) : list;
  const { general, warehouse, branches } = groupLocations(filtered);

  const option = (loc, Icon, hint) => {
    const active = selectedLocation?.id === loc.id;
    return (
      <BranchOption
        key={loc.id}
        type="button"
        role="option"
        aria-selected={active}
        $active={active}
        onClick={() => onSelect(loc)}
      >
        <BranchOptionIcon $active={active} aria-hidden="true">
          <Icon size={20} />
        </BranchOptionIcon>
        <BranchOptionText>
          <strong>{loc.id === 0 ? "General" : loc.name}</strong>
          <small>{hint}</small>
        </BranchOptionText>
        {active && <Check size={20} strokeWidth={2.6} aria-hidden="true" />}
      </BranchOption>
    );
  };

  return createPortal(
    <Overlay $sheet onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <Dialog $sheet role="dialog" aria-modal="true" aria-labelledby="branch-sheet-title">
        <SheetHandle aria-hidden="true" />
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle id="branch-sheet-title">Cambiar sucursal</DialogTitle>
            <DialogDescription>El sistema te mostrará los datos de la que elijas</DialogDescription>
          </DialogTitleGroup>
          <CircleButton type="button" aria-label="Cerrar" title="Cerrar" onClick={onClose}>
            <X size={18} />
          </CircleButton>
        </DialogHeader>

        <BranchSheetBody>
          {/* buscador fijo arriba, solo cuando son muchas */}
          {list.length >= SEARCH_FROM && (
            <BranchSheetSearch>
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                aria-label="Buscar sucursal"
                placeholder="Buscar sucursal..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </BranchSheetSearch>
          )}

          {/* solo la lista hace scroll */}
          <BranchSheetList role="listbox" aria-label="Sucursales">
            {filtered.length === 0 && <BranchSheetEmpty>No hay sucursales con ese nombre.</BranchSheetEmpty>}

            {general.map((loc) => option(loc, Globe, "Todas las sucursales"))}

            {warehouse.length > 0 && (general.length > 0 || branches.length > 0) && (
              <BranchSheetGroup>Almacén</BranchSheetGroup>
            )}
            {warehouse.map((loc) => option(loc, Warehouse, "Almacén"))}

            {branches.length > 0 && <BranchSheetGroup>Sucursales</BranchSheetGroup>}
            {branches.map((loc) => option(loc, Store, "Sucursal"))}
          </BranchSheetList>
        </BranchSheetBody>
      </Dialog>
    </Overlay>,
    document.body,
  );
}

/**
 * Selector de sucursal reutilizable.
 *
 * props:
 * - locations: array de sucursales (de useSucursales)
 * - selectedLocation: sucursal actualmente seleccionada
 * - onSelect(location): callback al elegir una sucursal
 * - canChange: si el usuario puede cambiar de sucursal (permissions.isAdmin)
 * - includeGeneral: si se muestra la opción "GENERAL" (default false)
 * - fallbackLabel: texto cuando no hay sucursal seleccionada
 * - variant: "default" (pill claro) | "sidebar" (adaptado al fondo oscuro)
 *
 * En móvil abre una hoja desde abajo (filas grandes, buscador si son muchas);
 * en desktop, el panel flotante de siempre.
 */
export default function BranchSelectorDropdown({
  locations = [],
  selectedLocation,
  onSelect,
  canChange = false,
  includeGeneral = false,
  fallbackLabel = "Sucursal",
  variant = "default",
}) {
  const triggerRef = useRef(null);
  const isMobile = useIsMobile();

  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const close = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 160); // debe coincidir con la animación panelCollapse en CSS
  };

  const openPanel = () => {
    // en móvil se abre la hoja de abajo (no hace falta posicionar)
    if (isMobile) {
      setOpen(true);
      return;
    }
    const rect = triggerRef.current.getBoundingClientRect();
    const panelWidth = 280; // debe coincidir con max-width de BranchPanel
    const margin = 16;
    const maxLeft = window.innerWidth - panelWidth - margin;

    setPosition({
      top: rect.bottom + 6,
      left: Math.min(rect.left, Math.max(margin, maxLeft)),
    });
    setOpen(true);
  };

  const handleSelect = (loc) => {
    onSelect(loc);
    close();
  };

  const handleSheetSelect = (loc) => {
    onSelect(loc);
    setOpen(false);
  };

  const baseList = includeGeneral ? [GENERAL_LOCATION, ...locations] : locations;

  const filtered = baseList.filter((loc) =>
    loc.name.toLowerCase().includes(search.toLowerCase())
  );

  const { general, warehouse, branches } = groupLocations(filtered);

  const renderItem = (loc) => (
    <BranchDropdownItem
      key={loc.id}
      $active={selectedLocation?.id === loc.id}
      onClick={() => handleSelect(loc)}
    >
      <BranchDot $active={selectedLocation?.id === loc.id} />
      {loc.name}
      {selectedLocation?.id === loc.id && (
        <Check size={13} style={{ marginLeft: "auto", color: theme.colors.primary }} />
      )}
    </BranchDropdownItem>
  );

  return (
    <>
      <TitleWrapper $variant={variant}>
        <TitleButton
          ref={triggerRef}
          $variant={variant}
          onClick={() => (open ? close() : openPanel())}
          disabled={!canChange}
          style={!canChange ? { cursor: "default" } : undefined}
        >
          <TitleIcon $variant={variant}>
            <Building2 size={13} />
          </TitleIcon>
          <TitleText $variant={variant}>
            {selectedLocation?.name || fallbackLabel}
          </TitleText>
          {canChange && (
            <TitleChevron $expanded={open}>
              <ChevronDown
                size={14}
                color={
                  variant === "sidebar"
                    ? theme.colors.sidebarTextMuted
                    : theme.colors.textSecondary
                }
              />
            </TitleChevron>
          )}
        </TitleButton>
      </TitleWrapper>

      {/* móvil: hoja desde abajo */}
      {open && canChange && isMobile && (
        <BranchSheet
          list={baseList}
          selectedLocation={selectedLocation}
          onSelect={handleSheetSelect}
          onClose={() => setOpen(false)}
        />
      )}

      {/* desktop: panel flotante */}
      {(open || closing) &&
        canChange &&
        !isMobile &&
        createPortal(
          <>
            <ClickCatcher onClick={close} />
            <BranchPanel
              $closing={closing}
              style={{
                position: "fixed",
                top: `${position.top}px`,
                left: `${position.left}px`,
              }}
            >
              <BranchSearch
                type="text"
                placeholder="Buscar sucursal..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <BranchList>
                {general.map((loc) => (
                  <div key={loc.id} style={{ borderTop: "none" }}>
                    {renderItem(loc)}
                  </div>
                ))}
                {warehouse.map(renderItem)}

                {branches.length > 0 && (
                  <BranchDropdownHeader>Sucursales</BranchDropdownHeader>
                )}
                {branches.map(renderItem)}
              </BranchList>
            </BranchPanel>
          </>,
          document.body
        )}
    </>
  );
}