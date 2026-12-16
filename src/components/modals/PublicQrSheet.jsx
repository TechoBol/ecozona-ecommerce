import React from "react";
import { X, Download, QrCode, RefreshCw } from "lucide-react";

import { Overlay, Dialog, SheetHandle } from "../ui/components/Modal.styles";
import { CircleButton } from "../ui/components/Buttons.styles";
import {
  QrSheetHead,
  QrSheetBody,
  QrFrame,
  Spinner,
  QrAmount,
  QrState,
  QrNote,
  OutlineButton,
  TextLink,
} from "../ui/PublicStore.styles";
import { useQrPayment } from "../../hooks/useQrPayment";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { base64ToFile, currency, downloadBlob } from "../../utils/publicStore";

/* ── Hoja "Paga con QR" de la tienda pública ──
   Solo QR: se genera al abrir, el banco avisa por socket y la venta
   se crea sola. onConfirm({ codigoTransaccion, reservedSaleCode })
   debe devolver true cuando la venta quedó registrada. */

export default function PublicQrSheet({ open, total, locationId, accessToken, qrApi, order, onConfirm, onClose }) {
  useLockBodyScroll(open);

  const { qr, status, message, canVerify, expired, busy, verify, regenerate } =
    useQrPayment({ open, total, locationId, accessToken, qrApi, order, onConfirm });

  if (!open) return null;

  const handleClose = () => {
    if (status === "checking") return; // no cerrar mientras se registra la venta
    onClose?.();
  };

  const handleSave = () => {
    if (!qr?.qrImage) return;
    const file = base64ToFile(qr.qrImage, `qr-${qr.saleCode || qr.code || "pago"}.png`);
    downloadBlob(file, file.name);
  };

  const stateText =
    status === "generating"
      ? "Generando tu QR…"
      : status === "checking"
        ? "Confirmando tu pago…"
        : status === "error"
          ? message
          : "Esperando tu pago… se confirma solo";

  return (
    <Overlay $sheet>
      <Dialog
        $sheet
        $width="440px"
        role="dialog"
        aria-modal="true"
        aria-labelledby="public-qr-title"
        onClick={(e) => e.stopPropagation()}
      >
        <SheetHandle aria-hidden="true" />

        <QrSheetHead>
          <div>
            <strong id="public-qr-title">Paga con QR</strong>
            <small>Escanéalo con la app de tu banco</small>
          </div>
          <CircleButton
            type="button"
            aria-label="Cerrar"
            onClick={handleClose}
            disabled={status === "checking"}
          >
            <X size={18} />
          </CircleButton>
        </QrSheetHead>

        <QrSheetBody>
          <QrFrame>
            {qr?.qrImage && !expired ? (
              <img src={`data:image/png;base64,${qr.qrImage}`} alt="QR de pago" />
            ) : status === "generating" ? (
              <Spinner aria-hidden="true" />
            ) : (
              <QrCode size={64} strokeWidth={1.4} aria-hidden="true" />
            )}
          </QrFrame>

          <QrAmount>{currency(total)}</QrAmount>

          <QrState role="status" $tone={status === "error" ? "error" : "wait"}>
            <i aria-hidden="true" />
            {stateText}
          </QrState>

          {expired ? (
            <OutlineButton type="button" onClick={regenerate} disabled={busy}>
              <RefreshCw size={18} />
              Generar un QR nuevo
            </OutlineButton>
          ) : (
            <OutlineButton type="button" onClick={handleSave} disabled={!qr?.qrImage}>
              <Download size={18} />
              Guardar QR en la galería
            </OutlineButton>
          )}

          {canVerify && !expired && (
            <TextLink type="button" onClick={verify} disabled={busy}>
              ¿Ya pagaste? Verificar pago
            </TextLink>
          )}

          <QrNote>No cierres esta ventana hasta que se confirme tu pago.</QrNote>
        </QrSheetBody>
      </Dialog>
    </Overlay>
  );
}
