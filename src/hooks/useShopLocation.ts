import { useCallback, useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { getShopLocations, type ShopLocation } from "../services/shopService";
import { useShopStore } from "../components/store/shopStore";
import { findNearest, getUserCoords, type Coords } from "../utils/nearestLocation";

/* ── Sucursal del ecommerce ──
   1. Si el cliente ya eligió (o se calculó antes) y sigue existiendo, se usa.
   2. Si hay una sola sucursal, esa.
   3. Si no, se pide la ubicación y se toma la más cercana.
   4. Sin ubicación (o sin sucursales con coordenadas): se abre el selector. */

export const useShopLocation = () => {
  const location = useShopStore((s) => s.location);
  const setLocation = useShopStore((s) => s.setLocation);
  const clearLocation = useShopStore((s) => s.clearLocation);

  const { data: locations = [], isLoading, error } = useSWR("shop-locations", getShopLocations, {
    revalidateOnFocus: false,
  });

  const [userCoords, setUserCoords] = useState<Coords | null>(null);
  const [locating, setLocating] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const resolved = useRef(false);

  const select = useCallback(
    (l: ShopLocation, chosenByUser = true) => {
      setLocation({ id: l.id, name: l.name }, chosenByUser);
      setPickerOpen(false);
    },
    [setLocation],
  );

  /* Pide la ubicación; devuelve la sucursal más cercana (o null) */
  const locate = useCallback(async () => {
    setLocating(true);
    const coords = await getUserCoords();
    setLocating(false);
    if (coords) setUserCoords(coords);
    return coords ? findNearest(locations, coords) : null;
  }, [locations]);

  useEffect(() => {
    if (resolved.current || isLoading || !locations.length) return;
    resolved.current = true;

    const current = location && locations.find((l) => l.id === location.id);
    if (current) {
      // el nombre pudo cambiar en el backend
      if (current.name !== location!.name) setLocation({ id: current.id, name: current.name }, useShopStore.getState().chosenByUser);
      return;
    }
    if (location) clearLocation(); // la sucursal guardada ya no existe

    if (locations.length === 1) {
      select(locations[0], false);
      return;
    }

    locate().then((nearest) => {
      if (nearest) select(nearest, false);
      else setPickerOpen(true);
    });
  }, [isLoading, locations, location, locate, select, setLocation, clearLocation]);

  /* Botón "Usar mi ubicación" del selector */
  const locateNearest = useCallback(async () => {
    const nearest = await locate();
    if (nearest) select(nearest, false);
  }, [locate, select]);

  return {
    location,
    locations,
    loadingLocations: isLoading,
    locationsError: error,
    userCoords,
    locating,
    pickerOpen,
    openPicker: () => setPickerOpen(true),
    closePicker: () => setPickerOpen(false),
    selectLocation: select,
    locateNearest,
  };
};
