import React from "react";
import { Check, Download, MapPin } from "lucide-react";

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
  DoneSpacer,
  DoneActions,
  OutlineButton,
  PayButton,
} from "../ui/PublicStore.styles";
import { currency, downloadBlob, unitsLabel } from "../../utils/publicStore";

/* ── "¡Pago recibido!" ──
   order: { code, total, units, storeName, receipt (File | null) } */

export default function OrderDone({ order, onContinue }) {
  const handleDownload = () => {
    if (order.receipt) downloadBlob(order.receipt, order.receipt.name);
  };

  return (
    <DoneWrap>
      <DoneIcon>
        <Check size={34} strokeWidth={2.6} aria-hidden="true" />
      </DoneIcon>

      <DoneTitle>
        <h1>¡Pago recibido!</h1>
        <span>Tu compra está lista para recoger</span>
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
            <strong>
              {order.storeName ? `Recógelo en ${order.storeName}` : "Recógelo en la tienda"}
            </strong>
            <small>Muestra este código o tu recibo en caja</small>
          </span>
        </DoneRow>

        <SumRow>
          <span>{unitsLabel(order.units)} · QR</span>
          <span>{currency(order.total)}</span>
        </SumRow>
      </DoneCard>

      <DoneSpacer />

      <DoneActions>
        {order.receipt && (
          <OutlineButton type="button" onClick={handleDownload}>
            <Download size={18} />
            Descargar recibo
          </OutlineButton>
        )}
        <PayButton type="button" onClick={onContinue}>
          Seguir comprando
        </PayButton>
      </DoneActions>
    </DoneWrap>
  );
}
