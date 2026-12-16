import { useEffect, useRef } from "react";
import { useShopStore } from "../components/store/shopStore";
import { getDeliveryQuote } from "../services/shopService";
import { notificationToast } from "../services/toasts";
import { currency } from "../utils/publicStore";

/* ── Entrega del pedido (carrito y checkout) ──
   El envío sale SIEMPRE de la sucursal elegida (ahí está el stock del
   pedido). El costo se calcula con la tabla de tarifas vigente; al cobrar,
   el backend lo vuelve a calcular y es el que vale. */

export const useShopDelivery = ({ location, zones }) => {
  const delivery = useShopStore((s) => s.delivery);
  const setDelivery = useShopStore((s) => s.setDelivery);
  const isDelivery = delivery.type === "DELIVERY";

  const applyQuote = (quote, point) => setDelivery({ point, quote });

  // al entrar o al cambiar de sucursal se vuelve a cotizar el punto guardado
  useEffect(() => {
    if (!isDelivery || !delivery.point || !location?.id) return;
    getDeliveryQuote(delivery.point.latitude, delivery.point.longitude, location.id)
      .then((q) => applyQuote(q, delivery.point))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDelivery, location?.id]);

  /* Tarifas cambiadas en el sistema (socket, ver App): se vuelve a cotizar
     y se avisa si cambió el costo */
  const zonesKey = JSON.stringify(zones?.length ? zones : null);
  const prevZonesKey = useRef(zonesKey);
  useEffect(() => {
    const before = prevZonesKey.current;
    prevZonesKey.current = zonesKey;
    if (before === zonesKey || before === "null" || zonesKey === "null") return;

    if (!isDelivery || !delivery.point) {
      notificationToast("Se actualizaron las tarifas de envío");
      return;
    }
    const oldFee = delivery.quote?.covered ? delivery.quote.fee : null;
    getDeliveryQuote(delivery.point.latitude, delivery.point.longitude, location?.id)
      .then((q) => {
        applyQuote(q, delivery.point);
        if (!q.covered) notificationToast("Se actualizaron las zonas de entrega: tu dirección quedó fuera de cobertura");
        else if (q.fee !== oldFee) notificationToast(`Se actualizaron las tarifas: tu envío ahora cuesta ${currency(q.fee)}`);
        else notificationToast("Se actualizaron las tarifas de envío (tu costo no cambió)");
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zonesKey]);

  const quote = delivery.quote;
  const fee = (() => {
    if (!quote?.covered || quote.location?.id !== location?.id) return null;
    if (!zones?.length) return Number(quote.fee);
    const zone = zones.find((z) => Number(quote.distanceKm) <= Number(z.upToKm));
    return zone ? Number(zone.fee) : null;
  })();
  const covered = isDelivery && fee != null;

  return {
    delivery,
    setDelivery,
    isDelivery,
    quote,
    applyQuote,
    covered,
    deliveryFee: covered ? fee : 0,
  };
};
