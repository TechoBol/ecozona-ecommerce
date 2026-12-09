import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Banknote, QrCode, X } from "lucide-react";

import {
    PayOverlay,
    PayCard,
    PayHandle,
    PayClose,
    PayHeader,
    PayTitle,
    PaySubtitle,
    PayTotal,
    PayOptions,
    PayOption,
    PayOptionIcon,
    PayOptionText,
    PayCancel,
} from "../ui/Cart";

const currency = (value) =>
    `Bs ${Number(value || 0).toLocaleString("es-BO", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

/* Reemplaza al Swal "¿Confirmar venta?".
   Desktop: modal centrado. Móvil: hoja que sube desde abajo (vía CSS).
   onSelect recibe "Efectivo" o "Qr". */
export default function PaymentMethodModal({
    open,
    total,
    isProcessing = false,
    onSelect,
    onClose,
}) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => {
            if (e.key === "Escape" && !isProcessing) onClose();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open, isProcessing, onClose]);

    if (!open) return null;

    return createPortal(
        <PayOverlay onClick={() => !isProcessing && onClose()}>
            <PayCard
                role="dialog"
                aria-modal="true"
                aria-labelledby="pay-title"
                onClick={(e) => e.stopPropagation()}
            >
                <PayHandle aria-hidden="true" />

                <PayClose
                    type="button"
                    aria-label="Cerrar"
                    onClick={onClose}
                    disabled={isProcessing}
                >
                    <X size={18} />
                </PayClose>

                <PayHeader>
                    <PayTitle id="pay-title">Confirmar venta</PayTitle>
                    <PaySubtitle>Elige cómo paga el cliente</PaySubtitle>
                </PayHeader>

                <PayTotal>
                    <span>Total a cobrar</span>
                    <strong>{currency(total)}</strong>
                </PayTotal>

                <PayOptions>
                    <PayOption
                        type="button"
                        disabled={isProcessing}
                        onClick={() => onSelect("Efectivo")}
                    >
                        <PayOptionIcon>
                            <Banknote size={22} />
                        </PayOptionIcon>
                        <PayOptionText>
                            <strong>{isProcessing ? "Procesando..." : "Efectivo"}</strong>
                            <span>Cobro en caja</span>
                        </PayOptionText>
                    </PayOption>

                    <PayOption
                        type="button"
                        disabled={isProcessing}
                        onClick={() => onSelect("Qr")}
                    >
                        <PayOptionIcon $tone="dark">
                            <QrCode size={22} />
                        </PayOptionIcon>
                        <PayOptionText>
                            <strong>QR</strong>
                            <span>Genera el código de pago</span>
                        </PayOptionText>
                    </PayOption>
                </PayOptions>

                <PayCancel type="button" onClick={onClose} disabled={isProcessing}>
                    Cancelar
                </PayCancel>
            </PayCard>
        </PayOverlay>,
        document.body,
    );
}