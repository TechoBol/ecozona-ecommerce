import { create } from "zustand";
import { persist } from "zustand/middleware";

interface BranchStore {
  selectedLocation: any | null;
  setSelectedLocation: (location: any | null) => void;
  // limpia la selección; se debe llamar SIEMPRE al cerrar sesión,
  // para que no quede una sucursal de un usuario anterior en localStorage
  resetBranch: () => void;
}

export const useBranchStore = create<BranchStore>()(
  persist(
    (set) => ({
      selectedLocation: null,
      setSelectedLocation: (location) => set({ selectedLocation: location }),
      resetBranch: () => set({ selectedLocation: null }),
    }),
    {
      name: "branch-storage",
    }
  )
);