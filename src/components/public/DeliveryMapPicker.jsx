import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Bike, Check, LocateFixed, MapPinOff, MousePointerClick, X } from "lucide-react";

import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CircleButton } from "../ui/components/Buttons.styles";
import {
  Overlay,
  Dialog,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogDescription,
  SheetHandle,
} from "../ui/components/Modal.styles";
import { MapBox, MapFooter, MapLocateButton, MapQuote, MapConfirmButton, ZoneLegend } from "../ui/PublicStore.styles";
import { theme } from "../ui/Theme";
import { getDeliveryQuote } from "../../services/shopService";
import { getUserCoords, hasCoords, formatDistance } from "../../utils/nearestLocation";
import { currency } from "../../utils/publicStore";

/* ── ¿Dónde te entregamos? ──
   Mapa (OpenStreetMap) con un pin que el cliente arrastra o mueve tocando
   el mapa. Muestra SOLO la sucursal del pedido (de ahí sale el envío, ahí
   está el stock) con sus anillos, y cotiza en vivo desde ella.
   onConfirm({ point, quote }) solo se habilita si el punto tiene cobertura. */

const pinIcon = L.divIcon({
  className: "",
  html: `<div style="width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${theme.colors.primary};border:3px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.35)"></div>`,
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

const storeIcon = L.divIcon({
  className: "",
  html: `<div style="width:16px;height:16px;border-radius:50%;background:${theme.colors.sidebarBg};border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35)"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

// colores de los anillos de entrega (Leaflet necesita el color real, no una variable CSS)
const ZONE_COLORS = [theme.palette.success, theme.palette.amber, theme.palette.primary, theme.palette.purple];

export default function DeliveryMapPicker({
  open,
  initialPoint,
  locations = [],
  locationId,
  zones = [],
  onConfirm,
  onClose,
}) {
  useLockBodyScroll(open);

  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const ringsRef = useRef(null);
  const [point, setPoint] = useState(initialPoint || null);
  const [quote, setQuote] = useState(null);
  const [quoting, setQuoting] = useState(false);
  const [locating, setLocating] = useState(false);

  const branches = locations.filter(hasCoords);

  /* Mueve el pin (y opcionalmente centra el mapa) */
  const placePin = (lat, lng, center = false) => {
    const map = mapRef.current;
    if (!map) return;
    if (!markerRef.current) {
      markerRef.current = L.marker([lat, lng], { icon: pinIcon, draggable: true }).addTo(map);
      markerRef.current.on("dragend", () => {
        const { lat: la, lng: lo } = markerRef.current.getLatLng();
        setPoint({ latitude: la, longitude: lo });
      });
    } else {
      markerRef.current.setLatLng([lat, lng]);
    }
    if (center) map.setView([lat, lng], Math.max(map.getZoom(), 15));
    setPoint({ latitude: lat, longitude: lng });
  };

  const locateMe = async () => {
    setLocating(true);
    const coords = await getUserCoords();
    setLocating(false);
    if (coords) placePin(coords.latitude, coords.longitude, true);
  };

  /* Crear el mapa al abrir; destruirlo al cerrar */
  useEffect(() => {
    if (!open || !containerRef.current) return;

    const start = initialPoint || (branches[0] && { latitude: branches[0].latitude, longitude: branches[0].longitude });
    const map = L.map(containerRef.current, { zoomControl: true }).setView(
      start ? [start.latitude, start.longitude] : [-17.3895, -66.1568],
      initialPoint ? 16 : 12,
    );
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // anillos de cobertura: capa aparte, se redibuja si cambian las tarifas
    ringsRef.current = L.layerGroup().addTo(map);

    for (const b of branches) {
      L.marker([b.latitude, b.longitude], { icon: storeIcon, interactive: false }).addTo(map);
    }

    map.on("click", (e) => placePin(e.latlng.lat, e.latlng.lng));

    if (initialPoint) placePin(initialPoint.latitude, initialPoint.longitude);
    else locateMe();

    // el modal anima su tamaño (y en el celular gira la pantalla o aparece
    // el teclado): Leaflet recalcula cada vez que cambia el tamaño de la caja
    const t = setTimeout(() => map.invalidateSize(), 250);
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(containerRef.current);

    return () => {
      clearTimeout(t);
      resize.disconnect();
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
      ringsRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  /* Anillos (de afuera hacia adentro) alrededor de cada sucursal.
     Se redibujan si las tarifas cambian con el mapa abierto (socket). */
  const zonesKey = JSON.stringify(zones);
  useEffect(() => {
    const layer = ringsRef.current;
    if (!open || !layer) return;
    layer.clearLayers();
    for (const b of branches) {
      [...zones].reverse().forEach((zone, i) => {
        const color = ZONE_COLORS[(zones.length - 1 - i) % ZONE_COLORS.length];
        L.circle([b.latitude, b.longitude], {
          radius: zone.upToKm * 1000,
          color,
          weight: 1,
          fillColor: color,
          fillOpacity: 0.06,
          interactive: false,
        }).addTo(layer);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, zonesKey, locations]);

  /* Cotizar el punto (con una pequeña espera mientras se arrastra) */
  useEffect(() => {
    if (!open || !point) return;
    let cancelled = false;
    setQuoting(true);
    const t = setTimeout(() => {
      getDeliveryQuote(point.latitude, point.longitude, locationId)
        .then((q) => !cancelled && setQuote(q))
        .catch(() => !cancelled && setQuote(null))
        .finally(() => !cancelled && setQuoting(false));
    }, 350);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
    // zonesKey: si cambian las tarifas, se vuelve a cotizar el mismo punto
  }, [open, point, zonesKey, locationId]);

  if (!open) return null;

  /* Estado de la cotización: tono, ícono, título y detalle */
  const quoteView = (() => {
    if (!point) {
      return { tone: "idle", Icon: MousePointerClick, title: "Marca tu dirección", detail: "Toca el mapa o arrastra el pin" };
    }
    if (quoting || !quote) {
      return { tone: "idle", Icon: Bike, title: "Calculando envío…", detail: "Un momento" };
    }
    if (!quote.covered) {
      const branch = branches[0]?.name || "La sucursal";
      return {
        tone: "out",
        Icon: MapPinOff,
        title: quote.noLocation ? `${branch} no hace envíos a domicilio` : `Fuera del alcance de ${branch}`,
        detail: quote.noLocation
          ? "Elige retiro en tienda u otra sucursal"
          : `Llega hasta ${quote.maxDeliveryKm} km${
              quote.nearest ? ` · tu dirección está a ${formatDistance(quote.nearest.distanceKm)}` : ""
            }`,
      };
    }
    return {
      tone: "ok",
      Icon: Bike,
      title: `Envío ${currency(quote.fee)}`,
      detail: `A ${formatDistance(quote.distanceKm)} de ${quote.location.name}`,
    };
  })();
  const QuoteIcon = quoteView.Icon;

  return createPortal(
    <Overlay $sheet onClick={onClose}>
      <Dialog
        $sheet
        $width="720px"
        role="dialog"
        aria-modal="true"
        aria-label="Elegir dirección de entrega"
        // respaldo para pantallas muy bajas: la hoja scrollea en vez de cortar el botón
        style={{ overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <SheetHandle />
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle>¿Dónde te entregamos?</DialogTitle>
            <DialogDescription>
              Mueve el pin hasta la puerta de tu casa. Tu pedido sale de{" "}
              <strong>{branches[0]?.name || "la sucursal elegida"}</strong>; el costo depende de la distancia.
            </DialogDescription>
          </DialogTitleGroup>
          <CircleButton type="button" aria-label="Cerrar" onClick={onClose}>
            <X size={18} />
          </CircleButton>
        </DialogHeader>

        <MapBox>
          <div ref={containerRef} />
          <MapLocateButton type="button" onClick={locateMe} disabled={locating} aria-label="Ir a mi ubicación">
            <LocateFixed size={18} />
            {locating ? "Buscando…" : "Mi ubicación"}
          </MapLocateButton>
        </MapBox>

        {zones.length > 0 && (
          <ZoneLegend aria-label="Costo de envío por distancia">
            {zones.map((zone, i) => (
              <span key={zone.upToKm}>
                <i style={{ background: ZONE_COLORS[i % ZONE_COLORS.length] }} />
                hasta {zone.upToKm} km · <b>{currency(zone.fee)}</b>
              </span>
            ))}
          </ZoneLegend>
        )}

        <MapFooter>
          <MapQuote $tone={quoteView.tone} aria-live="polite">
            <span>
              <QuoteIcon size={18} aria-hidden="true" />
            </span>
            <div>
              <strong>{quoteView.title}</strong>
              <small>{quoteView.detail}</small>
            </div>
          </MapQuote>
          <MapConfirmButton
            type="button"
            disabled={!point || quoting || !quote?.covered}
            onClick={() => onConfirm({ point, quote })}
          >
            <Check size={18} />
            Confirmar
          </MapConfirmButton>
        </MapFooter>
      </Dialog>
    </Overlay>,
    document.body,
  );
}
