import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import useInventory from "../hooks/useInventory";
import Beep from "../assets/sounds/Beep.mp3";
import { useBranchStore } from "../components/store/branchStore";
import { useCartStore } from "../components/store/cartStore";
import { useAmazonS3 } from "../hooks/useAmazonS3";
import BarcodeReader from "../components/Scanner/BarcodeReader";
import MultiBarCodeReader from "../components/Scanner/MultiBarCodeReader";
import { usePermissions } from "../hooks/usePermissions";
import { useMobileTopBar } from "../hooks/useMobileTopBar";
import { useIsMobile } from "../hooks/useIsMobile";
import { generarInventoryPDF } from "../components/pdf/generarInventoryPDF";
import { generarListaPreciosPDF } from "../components/pdf/generarListaPreciosPDF";
import MobileTopBarPortal from "../components/menus/MobileTopBarPortal";
import { ClickCatcher } from "../components/ui/components/Branchselector.styles";
import { getWholesalePrice } from "../utils/pricing";
import {
  Wrapper, PageCard, Header, PageTitleGroup, PageTitle, PageSubtitle,
  MobileSearchRow, ScrollArea, ProductsGrid, Card, ImageBox,
  ProductImage, SelectedCheck, OutOfStockTag, ProductInfo, ProductName,
  ProductCode, ProductFooter, Price, PriceGroup, WholesalePrice, Stock, BottomActions, BottomActionsInner,
  ScannerButton, SelectionLabel, AddToCartButton, CartCount, ScannerOverlay,
  ScanConfirmButton, RightActions, DetailButton, ActionsWrapper, ActionsTrigger,
  ActionsPanel, ActionsItem, ActionsItemPrimary, ActionsDivider, ActionsSheet,
  SheetHandle, SheetTitle, SheetItem, SheetIcon, SheetPrimary, FilterRowWrapper,
} from "../components/ui/Inventory";
import {
  SearchBar,
  SearchIcon,
  SearchInput,
  ScanButton,
} from "../components/ui/components/Searchbar.styles";
import {
  FilterRow,
  FilterChip,
  FilterChipActive,
  ChevronSep,
  ChipX,
} from "../components/ui/components/Filterpills.styles";
import {
  ScanLine,
  Plus,
  FileText,
  Share2,
  MoreVertical,
  DollarSign,
  Search,
  Check,
  X,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

function Inventory() {
  const navigate = useNavigate();
  const addToCart = useCartStore((state) => state.addToCart);
  const {
    products,
    allProducts,
    search,
    setSearch,
    onFilterTextBoxChanged,
    handleShare,
  } = useInventory();

  // ── Sucursal: ahora se lee del store global (se elige desde el Sidebar) ──
  const { selectedLocation } = useBranchStore();

  //Mobile
  const isMobile = useIsMobile();

  const [selectedProducts, setSelectedProducts] = useState([]);
  const [errorProductId, setErrorProductId] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [scanCartMode, setScanCartMode] = useState(false);
  const [scannedProducts, setScannedProducts] = useState([]);
  const [lastScanned, setLastScanned] = useState({ code: "", time: 0 });
  const [exportMenuOpen, setExportMenuOpen] = useState(false);

  // ── Refs separadas por instancia (mobile vs desktop) ──
  const desktopActionsTriggerRef = useRef(null);
  const mobileActionsTriggerRef = useRef(null);

  const [actionsPanelPosition, setActionsPanelPosition] = useState({
    top: 0,
    left: 0,
  });

  const openActionsPanel = (triggerRef) => {
    // Mobile: hoja inferior, no necesita posición
    if (isMobile) {
      setExportMenuOpen(true);
      return;
    }
    const rect = triggerRef.current.getBoundingClientRect();
    const panelWidth = 240; // debe coincidir con min-width de ActionsPanel
    const margin = 16;
    const left = Math.min(
      rect.right - panelWidth,
      window.innerWidth - panelWidth - margin,
    );

    setActionsPanelPosition({
      top: rect.bottom + 10,
      left: Math.max(margin, left),
    });
    setExportMenuOpen(true);
  };

  const savedState = JSON.parse(
    sessionStorage.getItem("inventoryState") || "{}",
  );

  const [selectedLine, setSelectedLine] = useState(
    savedState.selectedLine ?? null,
  );

  const [selectedBrand, setSelectedBrand] = useState(
    savedState.selectedBrand ?? null,
  );

  const permissions = usePermissions();
  const isWarehouse = selectedLocation?.type === "WAREHOUSE";
  const cartItems = useCartStore((state) => state.cartItems);

  ///////////////////////////////////////
  // BEEP
  ///////////////////////////////////////
  const beepRef = useRef(null);

  useEffect(() => {
    beepRef.current = new Audio(Beep);
  }, []);

  const playBeep = () => {
    if (!beepRef.current) return;
    beepRef.current.currentTime = 0;
    beepRef.current.play().catch(() => { });
  };

  ///////////////////////////////////////
  // LONG PRESS
  ///////////////////////////////////////
  const pressTimer = useRef(null);

  const handleMouseDown = (product) => {
    if (!permissions.canEditProduct) return;
    pressTimer.current = setTimeout(() => {
      navigate("/product/edit", {
        state: { product, locationId: selectedLocation?.id },
      });
    }, 700);
  };

  const handleMouseUp = () => clearTimeout(pressTimer.current);

  const handleTouchStart = (product) => {
    if (!permissions.canEditProduct) return;
    pressTimer.current = setTimeout(() => {
      navigate("/product/edit", {
        state: { product, locationId: selectedLocation?.id },
      });
    }, 700);
  };

  const handleTouchEnd = () => clearTimeout(pressTimer.current);
  const handleTouchMove = () => clearTimeout(pressTimer.current);

  ///////////////////////////////////////
  // STOCK
  ///////////////////////////////////////
  const getStock = (product) => {
    if (!selectedLocation) return 0;

    // General
    if (selectedLocation.id === 0) {
      return (
        product.inventories?.reduce(
          (total, inv) => total + (inv.quantity || 0),
          0,
        ) || 0
      );
    }

    const found = product.inventories?.find(
      (inv) => inv.locationId === selectedLocation.id,
    );

    return found?.quantity || 0;
  };

  ///////////////////////////////////////
  // CARRITO
  ///////////////////////////////////////
  const toggleSelect = (product) => {
    setSelectedProducts((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      return exists
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product];
    });
  };

  const handleClick = (product) => {
    if (!permissions.canSell) return;
    /*const stock = getStock(product);
    if (stock === 0) {
      setErrorProductId(product.id);
      setTimeout(() => setErrorProductId(null), 400);
      return;
    }*/
    toggleSelect(product);
  };

  const isSelected = (id) => selectedProducts.some((p) => p.id === id);

  const handleGoToCart = () => {
    selectedProducts.forEach((product) =>
      addToCart(product, selectedLocation?.id),
    );
    navigate("/cart");
  };

  ///////////////////////////////////////
  // IMÁGENES
  ///////////////////////////////////////
  const [imageUrls, setImageUrls] = useState({});
  const { getFileUrl } = useAmazonS3();

  useEffect(() => {
    if (!products.length) return;
    const loadImages = async () => {
      const newProducts = products.filter(
        (p) => p.imageUrl && !imageUrls[p.id],
      );
      if (!newProducts.length) return;
      const results = await Promise.all(
        newProducts.map(async (product) => {
          try {
            const url = await getFileUrl(product.imageUrl);
            return [product.id, url];
          } catch {
            return [product.id, null];
          }
        }),
      );
      setImageUrls((prev) => ({ ...prev, ...Object.fromEntries(results) }));
    };
    loadImages();
  }, [products]);

  ///////////////////////////////////////
  // FILTROS DINÁMICOS
  ///////////////////////////////////////
  const lines = [
    ...new Map(
      products.filter((p) => p.line).map((p) => [p.line.id, p.line]),
    ).values(),
  ];

  const brands = selectedLine?.brands || [];

  const visibleProducts = products
    .filter((product) => {
      if (selectedLine && product.lineId !== selectedLine.id) return false;
      if (selectedBrand && product.brandName !== selectedBrand) return false;
      return true;
    })
    .sort((a, b) => {
      const stockA = getStock(a);
      const stockB = getStock(b);
      if (stockB !== stockA) return stockB - stockA;
      return a.name.localeCompare(b.name);
    });

  const lastErrorRef = useRef({ code: "", time: 0 });

  ///////////////////////////////////////
  // SCANNER
  ///////////////////////////////////////
  const handleBarcodeDetected = (code) => {
    const cleanCode = code.trim();
    const now = Date.now();
    if (lastScanned.code === cleanCode && now - lastScanned.time < 1200) return;
    setLastScanned({ code: cleanCode, time: now });

    const found = allProducts.find(
      (p) => p.barcode?.toLowerCase() === cleanCode.toLowerCase(),
    );
    if (!found) return;

    playBeep();

    if (scanCartMode) {
      const stock = getStock(found);
      if (stock === 0) {
        const now = Date.now();
        if (
          lastErrorRef.current.code !== cleanCode ||
          now - lastErrorRef.current.time > 1500
        ) {
          lastErrorRef.current = { code: cleanCode, time: now };
        }
        setErrorProductId(found.id);
        setTimeout(() => setErrorProductId(null), 400);
        return;
      }
      setScannedProducts((prev) => {
        const exists = prev.find((p) => p.id === found.id);
        if (exists) {
          if ((exists.quantity || 1) >= stock) return prev;
          return prev.map((p) =>
            p.id === found.id ? { ...p, quantity: (p.quantity || 1) + 1 } : p,
          );
        }
        return [...prev, { ...found, quantity: 1 }];
      });
      return;
    }

    setSearch(cleanCode);
    setScanning(false);
  };

  const openSearchScanner = () => {
    setScanCartMode(false);
    setScanning(true);
  };
  const openCartScanner = () => {
    setScannedProducts([]);
    setScanCartMode(true);
    setScanning(true);
  };
  const closeScanner = () => {
    setScanning(false);
    setScanCartMode(false);
  };

  ///////////////////////////////////////
  // CONFIRMAR ESCANEO → CARRITO
  ///////////////////////////////////////
  const totalScannedUnits = scannedProducts.reduce(
    (sum, p) => sum + (p.quantity || 1),
    0,
  );

  const handleConfirmScanned = () => {
    scannedProducts.forEach((product) => {
      for (let i = 0; i < (product.quantity || 1); i++) {
        addToCart(product, selectedLocation?.id);
      }
    });
    setScannedProducts([]);
    closeScanner();
    navigate("/cart");
  };

  ///////////////////////////////////////
  // EXPORTAR
  ///////////////////////////////////////
  const getSortedProducts = () =>
    [...products].sort((a, b) => {
      const barcodeA = a.barcode?.toLowerCase() ?? "";
      const barcodeB = b.barcode?.toLowerCase() ?? "";
      return barcodeA.localeCompare(barcodeB);
    });

  const handleGeneratePDF = () => {
    if (!products?.length) return;
    generarInventoryPDF(getSortedProducts(), selectedLocation, getStock);
    setExportMenuOpen(false);
  };

  ///////////////////////////////////////
  // LEER EL CONTADOR DESDE CARTSTORE PARA MOSTRAR CANT PRODUCTOS CORRECTOS
  ///////////////////////////////////////
  const totalCartItems = useCartStore((state) =>
    state.cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0),
  );

  const newSelections = selectedProducts.filter(
    (sp) => !cartItems.some((ci) => ci.id === sp.id),
  ).length;

  ///////////////////////////////////////
  // RENDER
  ///////////////////////////////////////
  const STORAGE_KEY = "inventoryState";

  const scrollAreaRef = useRef(null);

  const handleScroll = (e) => {
    sessionStorage.setItem("inventoryScrollTop", e.target.scrollTop);
  };

  useEffect(() => {
    if (products.length && scrollAreaRef.current) {
      const saved = Number(sessionStorage.getItem("inventoryScrollTop")) || 0;
      scrollAreaRef.current.scrollTop = saved;
    }
  }, [products.length]);

  useEffect(() => {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        search,
        selectedLine: selectedLine ?? null,
        selectedBrand,
      }),
    );
  }, [search, selectedLine, selectedBrand]);

  useEffect(() => {
    if (!lines.length) return;

    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");

    if (saved.selectedLineId) {
      const line = lines.find((l) => l.id === saved.selectedLineId);

      if (line) {
        setSelectedLine(line);
      }
    }

    if (saved.selectedBrand) {
      setSelectedBrand(saved.selectedBrand);
    }
  }, [lines]);

  useEffect(() => {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "{}");

    if (saved.search) {
      setSearch(saved.search);
    }
  }, []);

  ///////////////////////////////////////
  // MENÚ DE ACCIONES (mismas acciones en panel desktop y hoja móvil)
  ///////////////////////////////////////
  const closeActions = () => setExportMenuOpen(false);

  const actions = [
    {
      key: "prices",
      icon: DollarSign,
      label: "Lista de precios",
      onClick: () => {
        generarListaPreciosPDF(products);
        closeActions();
      },
    },
    { key: "pdf", icon: FileText, label: "Exportar PDF", onClick: handleGeneratePDF },
    !permissions.isReadOnly && {
      key: "share",
      icon: Share2,
      label: "Compartir",
      onClick: () => {
        handleShare();
        closeActions();
      },
    },
  ].filter(Boolean);

  const canCreate = permissions.canCreateProduct && isWarehouse;

  const goToNewProduct = () => {
    closeActions();
    navigate("/product");
  };

  const renderActionsMenu = (triggerRef, { bare = false } = {}) => (
    <RightActions>
      <ActionsWrapper>
        <ActionsTrigger
          ref={triggerRef}
          type="button"
          aria-label="Más acciones"
          aria-expanded={exportMenuOpen}
          $bare={bare}
          $open={exportMenuOpen}
          onClick={() => {
            if (exportMenuOpen) {
              closeActions();
            } else {
              openActionsPanel(triggerRef);
            }
          }}
        >
          <MoreVertical size={20} />
        </ActionsTrigger>
      </ActionsWrapper>
    </RightActions>
  );

  const renderSearch = () => (
    <SearchBar>
      <SearchIcon>
        <Search size={18} />
      </SearchIcon>
      <SearchInput
        type="search"
        aria-label="Buscar producto"
        placeholder="Buscar por nombre o código..."
        value={search}
        onChange={onFilterTextBoxChanged}
      />
      <ScanButton
        type="button"
        aria-label="Escanear código para buscar"
        onClick={openSearchScanner}
      >
        <ScanLine size={18} />
      </ScanButton>
    </SearchBar>
  );

  const countLabel = `${visibleProducts.length} producto${visibleProducts.length !== 1 ? "s" : ""}`;

  // Móvil: sucursal y cantidad siempre visibles en la barra superior
  useMobileTopBar({ subtitle: `${selectedLocation?.name ?? ""} · ${countLabel}`, pinSubtitle: true });
  const selectedCount = selectedProducts.length;

  ///////////////////////////////////////
  // RENDER
  ///////////////////////////////////////
  return (
    <Wrapper>
      {/* ── Topbar mobile: el título lo pone la barra; acá solo los 3 puntos ── */}
      {isMobile && <MobileTopBarPortal>{renderActionsMenu(mobileActionsTriggerRef, { bare: true })}</MobileTopBarPortal>}

      <PageCard>
        {/* ── Header desktop: se oculta vía CSS en mobile ── */}
        <Header>
          <PageTitleGroup>
            <PageTitle>Inventario</PageTitle>
            <PageSubtitle>
              {selectedLocation?.name} · {countLabel}
            </PageSubtitle>
          </PageTitleGroup>

          {renderSearch()}

          {renderActionsMenu(desktopActionsTriggerRef)}
        </Header>

        {/* ── Búsqueda mobile ── */}
        <MobileSearchRow>{renderSearch()}</MobileSearchRow>

        {/* ── Filtros: Todas | línea ✕ › marcas ── */}
        <FilterRowWrapper>
          <FilterRow aria-label="Filtrar por línea y marca">
            {!selectedLine ? (
              <>
                <FilterChipActive type="button" aria-pressed="true">
                  Todas
                </FilterChipActive>
                {lines.map((line, i) => (
                  <FilterChip
                    key={line.id}
                    type="button"
                    style={{ animationDelay: `${i * 45}ms` }}
                    onClick={() => {
                      setSelectedLine(line);
                      setSelectedBrand(null);
                      setSearch("");
                    }}
                  >
                    {line.name}
                  </FilterChip>
                ))}
              </>
            ) : (
              <>
                <FilterChipActive
                  type="button"
                  $withClose
                  aria-label={`Quitar filtro ${selectedLine.name}`}
                  onClick={() => {
                    setSelectedLine(null);
                    setSelectedBrand(null);
                  }}
                >
                  {selectedLine.name}
                  <ChipX>
                    <X size={12} strokeWidth={3} />
                  </ChipX>
                </FilterChipActive>

                <ChevronSep aria-hidden="true">
                  <ChevronRight size={16} />
                </ChevronSep>

                {brands.map((brand, i) => {
                  const active = selectedBrand === brand;
                  return (
                    <FilterChip
                      key={brand}
                      type="button"
                      $active={active}
                      aria-pressed={active}
                      style={{ animationDelay: `${i * 45}ms` }}
                      onClick={() => setSelectedBrand(active ? null : brand)}
                    >
                      {brand}
                      {active && <X size={12} strokeWidth={3} />}
                    </FilterChip>
                  );
                })}
              </>
            )}
          </FilterRow>
        </FilterRowWrapper>

        {/* ── Grilla de productos ── */}
        <ScrollArea ref={scrollAreaRef} onScroll={handleScroll}>
          <ProductsGrid>
            {visibleProducts.map((product) => {
              const stock = getStock(product);
              const outOfStock = stock === 0;
              const selected = isSelected(product.id);
              const imageUrl = imageUrls[product.id];
              const wholesale = getWholesalePrice(product);

              return (
                <Card
                  key={product.id}
                  $selected={selected}
                  $error={errorProductId === product.id}
                  $outOfStock={outOfStock}
                  onMouseDown={() => handleMouseDown(product)}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                  onTouchStart={() => handleTouchStart(product)}
                  onTouchEnd={handleTouchEnd}
                  onTouchMove={handleTouchMove}
                  onClick={() => handleClick(product)}
                >
                  <ImageBox $out={outOfStock}>
                    {imageUrl ? (
                      <ProductImage
                        key={imageUrl}
                        src={imageUrl}
                        alt=""
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <ImageIcon size={30} strokeWidth={1.6} aria-hidden="true" />
                    )}

                    {selected && (
                      <SelectedCheck aria-hidden="true">
                        <Check size={15} strokeWidth={3} />
                      </SelectedCheck>
                    )}

                    {outOfStock && <OutOfStockTag>Sin stock</OutOfStockTag>}
                  </ImageBox>

                  <ProductInfo>
                    <ProductName>{product.name}</ProductName>
                    <ProductCode>{product.productCode}</ProductCode>
                    <ProductFooter>
                      <PriceGroup>
                        <Price>Bs {product.finalPrice}</Price>
                        {wholesale && (
                          <WholesalePrice title={`Precio mayorista`}>
                            <strong>Bs {wholesale}</strong> Precio mayorista
                          </WholesalePrice>
                        )}
                      </PriceGroup>
                      <Stock $out={outOfStock}>
                        {outOfStock ? "Agotado" : `${stock} uds.`}
                      </Stock>
                    </ProductFooter>
                  </ProductInfo>

                  {/* BOTÓN DETALLE */}
                  <DetailButton
                    type="button"
                    aria-label={`Ver detalle de ${product.name}`}
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/product/${product.id}`);
                    }}
                  >
                    <span>
                      <MoreVertical size={15} />
                    </span>
                  </DetailButton>
                </Card>
              );
            })}
          </ProductsGrid>
        </ScrollArea>
      </PageCard>

      {/* ── Barra inferior: escáner + carrito ── */}
      {permissions.canSell && (
        <BottomActions>
          <BottomActionsInner>
            <ScannerButton
              type="button"
              aria-label="Escanear productos al carrito"
              onClick={openCartScanner}
            >
              <ScanLine size={22} />
            </ScannerButton>

            <SelectionLabel>
              {selectedCount
                ? `${selectedCount} seleccionado${selectedCount !== 1 ? "s" : ""}`
                : "Toca un producto para agregarlo"}
            </SelectionLabel>

            <AddToCartButton type="button" onClick={handleGoToCart}>
              Ir al carrito
              <CartCount>{totalCartItems + newSelections}</CartCount>
            </AddToCartButton>
          </BottomActionsInner>
        </BottomActions>
      )}

      {/* ── Menú de acciones (portal a body) ──
          Desktop: panel flotante bajo el botón. Mobile: hoja inferior. */}
      {exportMenuOpen &&
        createPortal(
          <>
            <ClickCatcher onClick={closeActions} />

            {isMobile ? (
              <ActionsSheet role="dialog" aria-label="Acciones de inventario">
                <SheetHandle />
                <SheetTitle>Acciones</SheetTitle>

                {actions.map(({ key, icon: Icon, label, onClick }) => (
                  <SheetItem key={key} type="button" onClick={onClick}>
                    <SheetIcon>
                      <Icon size={18} />
                    </SheetIcon>
                    {label}
                  </SheetItem>
                ))}

                {canCreate && (
                  <SheetPrimary type="button" onClick={goToNewProduct}>
                    <Plus size={18} strokeWidth={2.4} />
                    Nuevo producto
                  </SheetPrimary>
                )}
              </ActionsSheet>
            ) : (
              <ActionsPanel
                style={{
                  position: "fixed",
                  top: `${actionsPanelPosition.top}px`,
                  left: `${actionsPanelPosition.left}px`,
                  right: "auto",
                }}
              >
                {actions.map(({ key, icon: Icon, label, onClick }) => (
                  <ActionsItem key={key} type="button" onClick={onClick}>
                    <Icon size={18} />
                    {label}
                  </ActionsItem>
                ))}

                {canCreate && (
                  <>
                    <ActionsDivider />
                    <ActionsItemPrimary type="button" onClick={goToNewProduct}>
                      <Plus size={18} />
                      Nuevo producto
                    </ActionsItemPrimary>
                  </>
                )}
              </ActionsPanel>
            )}
          </>,
          document.body,
        )}

      {/* ── Escáner (en el body: así queda por encima de la barra superior) ── */}
      {scanning &&
        createPortal(
          <ScannerOverlay>
            {scanCartMode ? (
              <>
                <MultiBarCodeReader
                  onDetected={handleBarcodeDetected}
                  onClose={closeScanner}
                />
                {scannedProducts.length > 0 && (
                  <ScanConfirmButton type="button" onClick={handleConfirmScanned}>
                    Añadir {totalScannedUnits} producto
                    {totalScannedUnits !== 1 ? "s" : ""} al carrito
                  </ScanConfirmButton>
                )}
              </>
            ) : (
              <BarcodeReader
                onDetected={handleBarcodeDetected}
                onClose={closeScanner}
              />
            )}
          </ScannerOverlay>,
          document.body,
        )}
    </Wrapper>
  );
}

export default Inventory;
