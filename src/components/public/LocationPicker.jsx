import { createPortal } from "react-dom";
import { Check, LocateFixed, MapPin, X } from "lucide-react";

import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CircleButton } from "../ui/components/Buttons.styles";
import {
  Overlay,
  Dialog,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogDescription,
  DialogBody,
  SheetHandle,
} from "../ui/components/Modal.styles";
import {
  LocationList,
  LocationOption,
  LocationText,
  LocationDistance,
  NearestButton,
} from "../ui/PublicStore.styles";
import { distanceKm, formatDistance, hasCoords } from "../../utils/nearestLocation";

/* ── Elegir sucursal (ecommerce) ──
   Lista las sucursales; si se conoce la ubicación del cliente, las ordena
   por distancia y la muestra. */

export default function LocationPicker({
  open,
  locations = [],
  selectedId,
  userCoords,
  locating,
  onLocate,
  onSelect,
  onClose,
  canClose = true,
}) {
  useLockBodyScroll(open);
  if (!open) return null;

  const withDistance = locations.map((l) => ({
    ...l,
    distance: userCoords && hasCoords(l) ? distanceKm(userCoords, l) : null,
  }));
  if (userCoords) {
    withDistance.sort((a, b) => (a.distance ?? Infinity) - (b.distance ?? Infinity));
  }

  const close = canClose ? onClose : undefined;

  return createPortal(
    <Overlay $sheet onClick={close}>
      <Dialog $sheet role="dialog" aria-modal="true" aria-label="Elegir sucursal" onClick={(e) => e.stopPropagation()}>
        <SheetHandle />
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle>¿Dónde quieres comprar?</DialogTitle>
            <DialogDescription>
              El catálogo y la disponibilidad cambian según la sucursal.
            </DialogDescription>
          </DialogTitleGroup>
          {canClose && (
            <CircleButton type="button" aria-label="Cerrar" onClick={onClose}>
              <X size={18} />
            </CircleButton>
          )}
        </DialogHeader>

        <DialogBody>
          {onLocate && (
            <NearestButton type="button" onClick={onLocate} disabled={locating}>
              <LocateFixed size={16} />
              {locating ? "Buscando tu ubicación…" : "Usar mi ubicación"}
            </NearestButton>
          )}

          <LocationList>
            {withDistance.map((location) => {
              const active = location.id === selectedId;
              const detail = [location.address, location.region?.name].filter(Boolean).join(" · ");
              return (
                <LocationOption
                  key={location.id}
                  type="button"
                  $active={active}
                  aria-pressed={active}
                  onClick={() => onSelect(location)}
                >
                  <span>{active ? <Check size={18} /> : <MapPin size={18} />}</span>
                  <LocationText>
                    <strong>{location.name}</strong>
                    {detail && <small>{detail}</small>}
                  </LocationText>
                  {location.distance != null && (
                    <LocationDistance>{formatDistance(location.distance)}</LocationDistance>
                  )}
                </LocationOption>
              );
            })}
          </LocationList>
        </DialogBody>
      </Dialog>
    </Overlay>,
    document.body,
  );
}
