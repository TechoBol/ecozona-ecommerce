import { create } from "zustand";

/* Cobro QR en curso: código reservado (al regenerar el QR se reutiliza),
   claim (link público: para pedir la venta que registró el servidor) y si
   hay una pantalla de cobro abierta esperando ese pago. */
interface QrSessionState {
  reservedCode: string | null;
  locationId: number | null;
  claim: string | null;
  watching: boolean;
  setReserved: (code: string, locationId: number, claim?: string | null) => void;
  setWatching: (watching: boolean) => void;
  clear: () => void;
}

export const useQrSessionStore = create<QrSessionState>((set) => ({
  reservedCode: null,
  locationId: null,
  claim: null,
  watching: false,
  setReserved: (code, locationId, claim = null) =>
    set((s) => ({ reservedCode: code, locationId, claim: claim ?? (s.reservedCode === code ? s.claim : null) })),
  setWatching: (watching) => set({ watching }),
  clear: () => set({ reservedCode: null, locationId: null, claim: null }),
}));
