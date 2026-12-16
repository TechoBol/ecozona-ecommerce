import { useEffect, useState } from "react";
import useSWR from "swr";
import { useLoginStore } from "../components/store/loginStore";
import { getProducts } from "../services/InventoryService";
import socket from "../services/SocketIOConnection";
import { useInventoryStore } from "../components/store/inventoryStore";
import { useNavigate } from "react-router-dom";

const fetcher = ([_, token]: [string, string]) => getProducts(token);

const useInventory = () => {
  const { token } = useLoginStore();
  const { setProducts } = useInventoryStore();
  const navigate = useNavigate();

  const [filteredProducts, setFilteredProducts] = useState<any[]>([]);
  const savedState = JSON.parse(
    sessionStorage.getItem("inventoryState") || "{}",
  );

  const [search, setSearch] = useState(savedState.search || "");
  const [scannerBuffer, setScannerBuffer] = useState("");

  //////////////////////////////
  // SWR
  //////////////////////////////
  const {
    data: allProducts = [],
    isLoading,
    mutate,
  } = useSWR(
    token ? ["products", token] : null, // null = no fetches si no hay token
    fetcher,
    {
      revalidateOnFocus: false, // No refetch al cambiar de pestaña
      dedupingInterval: 5000, // Evita requests duplicados en 5s
      onSuccess: (data) => {
        setProducts(data); // Sincroniza tu store global igual que antes
      },
    },
  );

  //////////////////////////////
  // FILTRO
  //////////////////////////////
  useEffect(() => {
    if (!search) {
      setFilteredProducts(allProducts);
      return;
    }

    const filtered = allProducts.filter(
      (product: { name: any; barcode: any; productCode: any }) =>
        (product.name || "").toLowerCase().includes(search.toLowerCase()) ||
        (product.barcode || "").toLowerCase().includes(search.toLowerCase()) ||
        (product.productCode || "")
          .toLowerCase()
          .includes(search.toLowerCase()),
    );

    setFilteredProducts(filtered);
  }, [search, allProducts]);

  //////////////////////////////
  // INPUT
  //////////////////////////////
  const onFilterTextBoxChanged = (e: any) => {
    setSearch(e.target.value);
  };

  const goToInventory = () => navigate("/inventory");
  const goToMargin = () => navigate("/margin-profit");
  const goToMarginSimulator = () => navigate("/margin-profit-simulator");

  //////////////////////////////
  // SCANNER GLOBAL
  //////////////////////////////
  useEffect(() => {
    let timeout: any;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Shift" || e.key === "Control" || e.key === "Alt") return;

      if (e.key === "Enter") {
        if (scannerBuffer) {
          setSearch(scannerBuffer);
        }
        setScannerBuffer("");
        return;
      }

      setScannerBuffer((prev) => prev + e.key);
      clearTimeout(timeout);
      timeout = setTimeout(() => setScannerBuffer(""), 100);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [scannerBuffer, allProducts]);

  //////////////////////////////
  // SOCKET — usa mutate en vez de fetchProducts
  //////////////////////////////
  useEffect(() => {
    const handleRefresh = () => mutate();

    // el aviso (toast + punto en el menú) lo muestra el Sidebar, una sola vez
    const handleTransfer = () => mutate();

    socket.on("newProduct", handleRefresh);
    socket.on("cartProduct", handleRefresh);
    socket.on("transfer", handleTransfer);
    const onUpdateProductMargin = () => {
      mutate();
    };
    socket.on("updateProductMargin", onUpdateProductMargin);
    return () => {
      socket.off("newProduct", handleRefresh);
      socket.off("cartProduct", handleRefresh);
      socket.off("transfer", handleTransfer);
      socket.off("updateProductMargin", onUpdateProductMargin);
    };
  }, [mutate]);

  return {
    products: filteredProducts,
    allProducts,
    search,
    setSearch,
    isLoading,
    onFilterTextBoxChanged,
    refresh: mutate,
    goToInventory,
    goToMargin,
    goToMarginSimulator,
  };
};

export default useInventory;
