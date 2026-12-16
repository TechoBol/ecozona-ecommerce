import React, { useLayoutEffect } from "react";
import { Check, Download, MapPin, Package } from "lucide-react";

import {
  DoneWrap,
  DoneIcon,
  DoneTitle,
  DoneCard,
  DoneCode,
  DoneRow,
  RoundIcon,
  SumDivider,
  SumRow,
  DoneTotal,
  DoneLong,
  DoneShort,
  DoneActions,
  OutlineButton,
  PayButton,
} from "../ui/PublicStore.styles";
import { currency, downloadBlob, unitsLabel } from "../../utils/publicStore";

/* ── "¡Pago recibido!" ──
   order: { code, total, units, storeName, receipt (File | null),
            delivery?: { address, fee } (ecommerce: envío a domicilio) }
   onOrders: con sesión iniciada, botón a "Mis pedidos" */

export default function OrderDone({ order, onContinue, onOrders }) {
  // el carrito suele quedar con scroll: se muestra el resultado desde arriba
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleDownload = () => {
    if (order.receipt) downloadBlob(order.receipt, order.receipt.name);
  };

  return (
    <DoneWrap>
      <DoneIcon>
        <Check size={30} strokeWidth={2.6} aria-hidden="true" />
      </DoneIcon>

      <DoneTitle>
        <h1>¡Pago recibido!</h1>
        <span>{order.delivery ? "Estamos preparando tu pedido para enviarlo" : "Tu compra está lista para recoger"}</span>
      </DoneTitle>

      <DoneCard>
        <DoneCode>
          <span>Código de tu compra</span>
          <strong>{order.code}</strong>
        </DoneCode>

        <SumDivider />

        <DoneRow>
          <RoundIcon>
            <MapPin size={18} aria-hidden="true" />
          </RoundIcon>
          <span>
            {order.delivery ? (
              <>
                <strong>Te lo llevamos a domicilio</strong>
                <small>{order.delivery.address}</small>
              </>
            ) : (
              <>
                <strong>
                  {order.storeName ? `Recógelo en ${order.storeName}` : "Recógelo en la tienda"}
                </strong>
                <small>Muestra este código o tu recibo en caja</small>
              </>
            )}
          </span>
        </DoneRow>

        {order.delivery && (
          <SumRow>
            <span>Envío</span>
            <span>{currency(order.delivery.fee)}</span>
          </SumRow>
        )}
        <SumRow>
          <span>{unitsLabel(order.units)}</span>
          <span>Pagado con QR</span>
        </SumRow>
        <DoneTotal>
          <span>Total pagado</span>
          <strong>{currency(order.total)}</strong>
        </DoneTotal>
      </DoneCard>

      <DoneActions>
        <PayButton type="button" onClick={onContinue}>
          Seguir comprando
        </PayButton>
        {order.receipt && (
          <OutlineButton type="button" onClick={handleDownload}>
            <Download size={18} aria-hidden="true" />
            <span>
              <DoneLong>Descargar recibo</DoneLong>
              <DoneShort>Recibo</DoneShort>
            </span>
          </OutlineButton>
        )}
        {onOrders && (
          <OutlineButton type="button" onClick={onOrders}>
            <Package size={18} aria-hidden="true" />
            Mis pedidos
          </OutlineButton>
        )}
      </DoneActions>
    </DoneWrap>
  );
}
