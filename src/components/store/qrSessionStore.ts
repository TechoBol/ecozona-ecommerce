import { create } from "zustand";

interface QrSessionState {
  reservedCode: string | null;
  locationId: number | null;
  setReserved: (code: string, locationId: number) => void;
  clear: () => void;
}

export const useQrSessionStore = create<QrSessionState>((set) => ({
  reservedCode: null,
  locationId: null,
  setReserved: (code, locationId) => set({ reservedCode: code, locationId }),
  clear: () => set({ reservedCode: null, locationId: null }),
}));