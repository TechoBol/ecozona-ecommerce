import { useState } from "react";

export const useProductSearch = (inventory: any[]) => {
  const [results, setResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  const searchProducts = async (query: string) => {
    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    try {
      setSearching(true);
      const all = inventory;
      const q = query.toLowerCase();
      const filtered = all.filter(
        (p: any) =>
          (p.name || "").toLowerCase().includes(q) ||
          (p.productCode || "").toLowerCase().includes(q)
      );
      setResults(filtered);
    } catch {
      setResults([]);
    } finally {
      setSearching(false);
    }
  };

  const clearResults = () => setResults([]);

  return { searchProducts, results, searching, clearResults };
};