import type { ShopLocation } from "../services/shopService";

/* ── Sucursal más cercana al cliente ──
   Usa la ubicación del navegador (el cliente debe aceptar el permiso)
   y las coordenadas de cada sucursal (latitude/longitude en el backend). */

export type Coords = { latitude: number; longitude: number };

const toRad = (deg: number) => (deg * Math.PI) / 180;

/* Distancia en km entre dos puntos (fórmula del haversine) */
export const distanceKm = (a: Coords, b: Coords): number => {
  const R = 6371;
  const dLat = toRad(b.latitude - a.latitude);
  const dLon = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

export const hasCoords = (l: ShopLocation): l is ShopLocation & Coords =>
  typeof l.latitude === "number" && typeof l.longitude === "number";

/* Resuelve con la posición del cliente, o null si no la da (permiso negado,
   navegador sin GPS, tiempo agotado). Nunca rechaza. */
export const getUserCoords = (timeoutMs = 8000): Promise<Coords | null> =>
  new Promise((resolve) => {
    if (!("geolocation" in navigator)) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ latitude: coords.latitude, longitude: coords.longitude }),
      () => resolve(null),
      { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 10 * 60 * 1000 },
    );
  });

export const findNearest = (
  locations: ShopLocation[],
  user: Coords,
): (ShopLocation & { distance: number }) | null => {
  let best: (ShopLocation & { distance: number }) | null = null;
  for (const location of locations) {
    if (!hasCoords(location)) continue;
    const distance = distanceKm(user, location);
    if (!best || distance < best.distance) best = { ...location, distance };
  }
  return best;
};

export const formatDistance = (km: number): string =>
  km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
