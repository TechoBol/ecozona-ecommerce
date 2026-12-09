import { useEffect, useState } from "react";
import {
  Trash2,
  Plus,
  Minus,
  ChevronLeft,
  ChevronDown,
  UserRound,
  ImageIcon,
  ShoppingCart,
  AlertTriangle,
  Search,
} from "lucide-react";

import {
  Wrapper,
  Header,
  BackButton,
  HeaderText,
  Title,
  Subtitle,
  Body,
  ProductList,
  ProductCard,
  ProductImageBox,
  ProductImage,
  ProductText,
  ProductName,
  ProductPrice,
  DeleteButton,
  LocationGroup,
  FieldLabel,
  SelectWrap,
  Select,
  StockInfo,
  QtyRow,
  QuantityControls,
  Button,
  QuantityText,
  LineTotal,
  EmptyState,
  EmptyIcon,
  EmptyTitle,
  EmptyText,
  EmptyButton,
  Aside,
  CustomerSection,
  ClientToggle,
  ClientIcon,
  SectionTitle,
  ClientChevron,
  ClientBody,
  TwoColumnRow,
  InputGroup,
  Label,
  Input,
  TextArea,
  PhoneField,
  PhonePrefix,
  SearchField,
  FieldSearchButton,
  SummaryCard,
  SummaryTitle,
  SummaryRow,
  DiscountField,
  DiscountPrefix,
  DiscountInput,
  SummaryDivider,
  Total,
  CheckoutButton,
  MobileCheckoutBar,
  MobileTotal,
  MobileCheckoutButton,
} from "../components/ui/Cart";

import { useCartStore } from "../components/store/cartStore";
import { useNavigate } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import { useAmazonS3 } from "../hooks/useAmazonS3";
import { showAlert } from "../services/alerts";
import socket from "../services/SocketIOConnection";
import { notificationToast } from "../services/toasts";
import { useCustomers } from "../hooks/useCustomers";
import { useBranchStore } from "../components/store/branchStore";
import ModalQR from "../components/modals/ModalQR";
import PaymentMethodModal from "../components/modals/PaymentMethodModal";
import { useQrSessionStore } from "../components/store/qrSessionStore";
import { useMobileTopBar } from "../hooks/useMobileTopBar";

const currency = (value) =>
  `Bs ${Number(value || 0).toLocaleString("es-BO", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const getUnitPrice = (item) => {
  const price = Number(item.finalPrice);
  return price;
};

// ── Un ítem tiene sucursal ESTRUCTURALMENTE válida solo si su
// locationId matchea una de sus propias inventories. Se usa para el
// placeholder del <Select> y para bloquear el checkout. NO se usa
// para decidir si hay que re-sincronizar con la sucursal activa del
// sidebar — esa es una pregunta distinta (ver useEffect abajo). ──
const hasValidLocation = (item) =>
  item.inventories?.some((inv) => inv.locationId === item.locationId);

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    removeItem,
    increaseQty,
    decreaseQty,
    clearCart,
    updateQuantity,
    changeLocation,
  } = useCartStore();

  const { createSale } = useCart();
  const [descuento, setDescuento] = useState("0");
  const { selectedLocation } = useBranchStore();
  const [quantityInputs, setQuantityInputs] = useState({});
  const subtotal = cartItems.reduce((total, item) => {
    const unitPrice = getUnitPrice(item);
    return total + unitPrice * item.quantity;
  }, 0);

  const discountValue = Number(descuento || 0);
  const total = Math.max(0, subtotal - discountValue);

  const [isProcessing, setIsProcessing] = useState(false);

  const getStockByLocation = (item, locationId) => {
    return (
      item.inventories.find((inv) => inv.locationId === Number(locationId))
        ?.quantity ?? 0
    );
  };

  // ── true si algún ítem del carrito no tiene una sucursal de salida
  // estructuralmente válida asignada. Se usa para bloquear el checkout. ──
  const hasInvalidLocation = cartItems.some((item) => !hasValidLocation(item));

  // ── true si algún ítem del carrito, en su sucursal de salida actual,
  // tiene stock 0 (o insuficiente para la cantidad pedida). Ninguna
  // venta puede confirmarse con esto en true. ──
  const hasZeroStockItems = cartItems.some(
    (item) => getStockByLocation(item, item.locationId) < (item.quantity || 1),
  );

  // ── ids de ítems cuya sucursal de salida fue elegida A MANO por el
  // usuario en el <Select> del producto. El auto-fix nunca los toca,
  // sin importar cuántas veces cambie la sucursal activa después. ──
  const [manuallySetIds, setManuallySetIds] = useState(new Set());

  const handleManualLocationChange = (item, newLocationId) => {
    setManuallySetIds((prev) => new Set(prev).add(item.id));
    changeLocation(item.id, item.locationId, newLocationId);
  };

  const [imageUrls, setImageUrls] = useState({});
  const { getFileUrl } = useAmazonS3();

  useEffect(() => {
    if (!cartItems.length) return;

    const loadImages = async () => {
      const urls = {};

      for (const item of cartItems) {
        if (!item.imageUrl) continue;
        if (imageUrls[item.id]) continue;

        const isS3Key = item.imageUrl.startsWith("ECOZONA/");

        if (!isS3Key) {
          urls[item.id] = null;
          continue;
        }

        try {
          const url = await getFileUrl(item.imageUrl);
          urls[item.id] = url;
        } catch {
          urls[item.id] = null;
        }
      }

      if (Object.keys(urls).length > 0) {
        setImageUrls((prev) => ({ ...prev, ...urls }));
      }
    };

    loadImages();
  }, [cartItems]);

  // ── Auto-corrección: ayuda, no garantía. Se re-sincroniza CADA VEZ
  // que cambia la sucursal activa (sidebar), salvo para los ítems que
  // el usuario ya fijó a mano en el <Select>. Sigue a la sucursal
  // activa aunque tenga stock 0 (Opción A) — el bloqueo de venta con
  // stock 0 se maneja aparte, con hasZeroStockItems. ──
  useEffect(() => {
    if (!selectedLocation || selectedLocation.id === 0) return;

    cartItems.forEach((item) => {
      if (manuallySetIds.has(item.id)) return; // el usuario ya eligió, no tocar
      if (item.locationId === selectedLocation.id) return; // ya coincide

      const existsHere = item.inventories?.some(
        (inv) => inv.locationId === selectedLocation.id,
      );

      if (existsHere) {
        changeLocation(item.id, item.locationId, selectedLocation.id);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLocation?.id, cartItems, manuallySetIds]);

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerDocument, setCustomerDocument] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  // No se emiten facturas: la razón social ya no se pide (se envía vacía)
  const customerBusinessName = "";

  const { data: customers } = useCustomers();

  const handleSearchCustomer = () => {
    const document = customerDocument.trim();

    if (!document) return;

    const customer = customers.find((c) =>
      c.nits.some((n) => n.number === document),
    );

    if (!customer) {
      notificationToast("Cliente no encontrado");

      setCustomerName("");
      setCustomerPhone("");
      setCustomerAddress("");
      return;
    }

    setCustomerName(customer.name);
    setCustomerPhone(customer.phone ?? "");
  };

  const handleIncrease = (item) => {
    const stock = getStockByLocation(item, item.locationId);
    const blocked = increaseQty(item.id, item.locationId);

    if (blocked) {
      notificationToast(`Solo hay ${stock} unidades disponibles`);
    }
  };

  const ensureSpecificBranch = () => {
    if (!selectedLocation || selectedLocation.id === 0) {
      showAlert({
        tone: "warning",
        title: "Selecciona una sucursal",
        message: "Estás en GENERAL (todas las sucursales). Elige una sucursal específica desde el menú para poder vender.",
      });
      return false;
    }
    return true;
  };

  const finalizarVenta = async ({
    metodoPago,
    codigoTransaccion,
    reservedSaleCode,
  }) => {
    if (isProcessing) return false;
    setIsProcessing(true);

    const payload = {
      products: cartItems.map((item) => ({
        productId: item.id,
        quantity: item.quantity,
        locationId: item.locationId,
      })),
      discount: Number(descuento),
      metodoPago,
      codigoTransaccion,
      reservedSaleCode,
      locationId: selectedLocation?.id,
      customerName,
      customerPhone,
      customerDocument,
      customerAddress,
      customerNote,
      customerBusinessName,
    };

    try {
      const result = await createSale(
        payload,
        cartItems,
        subtotal,
        Number(descuento),
        total,
      );
      clearCart();
      setDescuento("0");
      socket.emit("newCartProduct", result);
      navigate("/inventory", { replace: true });
      return true;
    } catch (err) {
      console.error(err);
      showAlert({
        tone: "danger",
        title: "No se pudo procesar la venta",
        message: err.message || "Ocurrió un error inesperado.",
      });
      return false;
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      showAlert({
        tone: "warning",
        title: "Carrito vacío",
        message: "Agrega productos antes de continuar.",
      });
      return;
    }

    // ── Ninguna venta puede confirmarse con una sucursal fantasma ──
    if (hasInvalidLocation) {
      showAlert({
        tone: "warning",
        title: "Selecciona la sucursal de salida",
        message: "Uno o más productos no tienen una sucursal de salida válida. Elige una en la lista antes de continuar.",
      });
      return;
    }

    // ── Ninguna venta puede confirmarse con stock insuficiente ──
    if (hasZeroStockItems) {
      showAlert({
        tone: "warning",
        title: "Stock insuficiente",
        message: "Uno o más productos no tienen stock disponible en la sucursal seleccionada. Ajusta la sucursal o la cantidad antes de continuar.",
      });
      return;
    }

    if (!ensureSpecificBranch()) return;

    // ── Abre el modal de método de pago ──
    setShowPaymentModal(true);
  };

  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const handleSelectPayment = async (metodo) => {
    if (metodo === "Qr") {
      setShowPaymentModal(false);
      setShowQrModal(true);
      return;
    }

    // Efectivo
    const success = await finalizarVenta({
      metodoPago: "Efectivo",
      codigoTransaccion: null,
    });
    setShowPaymentModal(false);

    if (success) {
      showAlert({
        tone: "success",
        title: "¡Venta realizada!",
        message: "Pago en efectivo registrado correctamente.",
      });
    }
  };

  const [showQrModal, setShowQrModal] = useState(false);
  const clearReservedQr = useQrSessionStore((s) => s.clear);

  // Carrito vacío (venta finalizada o vaciada a mano) = venta terminada,
  // se suelta el código para que la próxima venta pida uno nuevo.
  useEffect(() => {
    if (cartItems.length === 0) clearReservedQr();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cartItems.length]);
  // ── Datos del cliente plegables en móvil (en desktop siempre visibles) ──
  const [clientOpen, setClientOpen] = useState(true);

  const totalUnits = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);
  const unitsLabel = `${totalUnits} ${totalUnits === 1 ? "ítem" : "ítems"}`;
  const checkoutDisabled = isProcessing || hasInvalidLocation || hasZeroStockItems;
  const goBack = () => navigate("/inventory", { replace: true });

  // Móvil: la barra superior muestra "volver" + "Venta" y cuántos ítems hay
  useMobileTopBar({
    title: "Venta",
    subtitle: cartItems.length ? `${unitsLabel} en el carrito` : "Carrito vacío",
    onBack: goBack,
  });

  // imágenes que no cargaron → se muestra el ícono en lugar de la imagen rota
  const [brokenImages, setBrokenImages] = useState({});

  return (
    <Wrapper>
      <Header>
        <BackButton type="button" aria-label="Volver al inventario" onClick={goBack}>
          <ChevronLeft size={22} />
        </BackButton>
        <HeaderText>
          <Title>Venta</Title>
          <Subtitle>{unitsLabel} en el carrito</Subtitle>
        </HeaderText>
      </Header>

      <Body>
        {/* ================= PRODUCTOS ================= */}
        <ProductList aria-label="Productos de la venta">
          {cartItems.length === 0 ? (
            <EmptyState>
              <EmptyIcon>
                <ShoppingCart size={28} />
              </EmptyIcon>
              <EmptyTitle>El carrito está vacío</EmptyTitle>
              <EmptyText>Agrega productos desde el inventario.</EmptyText>
              <EmptyButton type="button" onClick={goBack}>
                Ir al inventario
              </EmptyButton>
            </EmptyState>
          ) : (
            cartItems.map((item) => {
              const stockHere = getStockByLocation(item, item.locationId);
              const insufficientStock = stockHere < (item.quantity || 1);
              const validLocation = hasValidLocation(item);
              const unitPrice = getUnitPrice(item);
              const selectId = `salida-${item.lineId ?? item.id}`;

              return (
                <ProductCard key={item.lineId} $warn={insufficientStock || !validLocation}>
                  <ProductImageBox>
                    {imageUrls[item.id] && !brokenImages[item.id] ? (
                      <ProductImage
                        src={imageUrls[item.id]}
                        alt=""
                        onError={() => setBrokenImages((prev) => ({ ...prev, [item.id]: true }))}
                      />
                    ) : (
                      <ImageIcon size={24} strokeWidth={1.6} aria-hidden="true" />
                    )}
                  </ProductImageBox>

                  <ProductText>
                    <ProductName>{item.name}</ProductName>
                    <ProductPrice>{currency(unitPrice)} c/u</ProductPrice>
                  </ProductText>

                  <DeleteButton
                    type="button"
                    aria-label={`Quitar ${item.name}`}
                    onClick={() => removeItem(item.id, item.locationId)}
                  >
                    <Trash2 size={18} />
                  </DeleteButton>

                  <LocationGroup>
                    <FieldLabel htmlFor={selectId}>Sale de</FieldLabel>
                    <SelectWrap>
                      <Select
                        id={selectId}
                        $invalid={!validLocation}
                        value={validLocation ? item.locationId : ""}
                        onChange={(e) =>
                          handleManualLocationChange(item, Number(e.target.value))
                        }
                      >
                        <option value="" disabled hidden>
                          Selecciona sucursal de salida...
                        </option>
                        {item.inventories.map((inv) => (
                          <option key={inv.locationId} value={inv.locationId}>
                            {inv.locationName}
                            {inv.quantity === 0 ? " (sin stock)" : ""}
                          </option>
                        ))}
                      </Select>
                      <ChevronDown size={16} aria-hidden="true" />
                    </SelectWrap>

                    <StockInfo $warn={insufficientStock}>
                      {insufficientStock && <AlertTriangle size={14} aria-hidden="true" />}
                      <span>
                        Stock disponible: <strong>{stockHere}</strong>
                        {insufficientStock && " · insuficiente para la cantidad pedida"}
                      </span>
                    </StockInfo>
                  </LocationGroup>

                  <QtyRow>
                    <QuantityControls>
                      <Button
                        type="button"
                        aria-label="Quitar una unidad"
                        onClick={() => decreaseQty(item.id, item.locationId)}
                      >
                        <Minus size={16} strokeWidth={2.4} />
                      </Button>
                      <QuantityText
                        type="number"
                        min={1}
                        inputMode="numeric"
                        aria-label="Cantidad"
                        value={quantityInputs[item.id] ?? String(item.quantity)}
                        onKeyDown={(e) => {
                          if (e.key === "-" || e.key === "e" || e.key === "E") {
                            e.preventDefault();
                          }
                        }}
                        onChange={(e) => {
                          const value = e.target.value;
                          if (value === "" || /^[0-9]+$/.test(value)) {
                            setQuantityInputs((prev) => ({
                              ...prev,
                              [item.id]: value,
                            }));
                          }
                        }}
                        onBlur={() => {
                          const value = Number(quantityInputs[item.id]);
                          updateQuantity(
                            item.id,
                            item.locationId,
                            isNaN(value) || value < 1 ? 1 : value,
                          );
                          setQuantityInputs((prev) => {
                            const copy = { ...prev };
                            delete copy[item.id];
                            return copy;
                          });
                        }}
                      />
                      <Button
                        type="button"
                        $dark
                        aria-label="Agregar una unidad"
                        onClick={() => handleIncrease(item)}
                      >
                        <Plus size={16} strokeWidth={2.4} />
                      </Button>
                    </QuantityControls>

                    <LineTotal>{currency(unitPrice * item.quantity)}</LineTotal>
                  </QtyRow>
                </ProductCard>
              );
            })
          )}
        </ProductList>

        {/* ================= CLIENTE + RESUMEN ================= */}
        <Aside>
          <CustomerSection>
            <ClientToggle
              type="button"
              aria-expanded={clientOpen}
              onClick={() => setClientOpen((v) => !v)}
            >
              <ClientIcon>
                <UserRound size={18} />
              </ClientIcon>
              <SectionTitle as="span">Datos del cliente</SectionTitle>
              <ClientChevron $open={clientOpen}>
                <ChevronDown size={20} />
              </ClientChevron>
            </ClientToggle>

            <ClientBody $open={clientOpen}>
              <TwoColumnRow>
                <InputGroup>
                  <Label htmlFor="cliente-doc">NIT / CI</Label>
                  <SearchField>
                    <input
                      id="cliente-doc"
                      inputMode="numeric"
                      enterKeyHint="search"
                      placeholder="Ej: 12345678"
                      value={customerDocument}
                      onChange={(e) => setCustomerDocument(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleSearchCustomer();
                        }
                      }}
                    />
                    {/* móvil: la lupa busca el cliente y completa sus datos */}
                    <FieldSearchButton
                      type="button"
                      aria-label="Buscar cliente por NIT o CI"
                      title="Buscar cliente"
                      disabled={!customerDocument.trim()}
                      onClick={handleSearchCustomer}
                    >
                      <Search size={17} strokeWidth={2.4} />
                    </FieldSearchButton>
                  </SearchField>
                </InputGroup>

                <InputGroup>
                  <Label htmlFor="cliente-tel">Teléfono</Label>
                  <PhoneField>
                    <PhonePrefix>+591</PhonePrefix>
                    <input
                      id="cliente-tel"
                      placeholder="7XXXXXXX"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      maxLength={8}
                      inputMode="tel"
                    />
                  </PhoneField>
                </InputGroup>
              </TwoColumnRow>

              <InputGroup>
                <Label htmlFor="cliente-nombre">Nombre completo</Label>
                <Input
                  id="cliente-nombre"
                  placeholder="Ej: Juan Pérez"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label htmlFor="cliente-dir">Dirección</Label>
                <Input
                  id="cliente-dir"
                  placeholder="Ej: Av. Ayacucho #123"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                />
              </InputGroup>

              <InputGroup>
                <Label htmlFor="cliente-glosa">Glosa</Label>
                <TextArea
                  id="cliente-glosa"
                  rows={2}
                  placeholder="Nota u observación de la venta"
                  value={customerNote}
                  onChange={(e) => setCustomerNote(e.target.value)}
                />
              </InputGroup>
            </ClientBody>
          </CustomerSection>

          <SummaryCard>
            <SummaryTitle>Resumen</SummaryTitle>

            <SummaryRow>
              <span>Subtotal ({unitsLabel})</span>
              <span>{currency(subtotal)}</span>
            </SummaryRow>

            <SummaryRow>
              <label htmlFor="venta-descuento">Descuento</label>
              <DiscountField>
                <DiscountPrefix>Bs</DiscountPrefix>
                <DiscountInput
                  id="venta-descuento"
                  type="number"
                  inputMode="decimal"
                  value={descuento}
                  onFocus={() => {
                    if (descuento === "0") setDescuento("");
                  }}
                  onBlur={() => {
                    if (descuento === "") setDescuento("0");
                  }}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (value === "") {
                      setDescuento("");
                      return;
                    }

                    const num = Number(value);

                    if (num > subtotal) {
                      setDescuento(String(subtotal));
                    } else {
                      setDescuento(value);
                    }
                  }}
                />
              </DiscountField>
            </SummaryRow>

            <SummaryDivider />

            <Total>
              <span>Total</span>
              <span>{currency(total)}</span>
            </Total>

            <CheckoutButton
              type="button"
              onClick={handleCheckout}
              disabled={checkoutDisabled}
            >
              {isProcessing ? "Procesando..." : "Finalizar venta"}
            </CheckoutButton>
          </SummaryCard>
        </Aside>
      </Body>

      {/* ── Barra inferior móvil: total + finalizar ── */}
      {cartItems.length > 0 && (
        <MobileCheckoutBar>
          <MobileTotal>
            <span>Total</span>
            <strong>{currency(total)}</strong>
          </MobileTotal>
          <MobileCheckoutButton
            type="button"
            onClick={handleCheckout}
            disabled={checkoutDisabled}
          >
            {isProcessing ? "Procesando..." : "Finalizar venta"}
          </MobileCheckoutButton>
        </MobileCheckoutBar>
      )}

      {/* ── Modal: método de pago ── */}
      <PaymentMethodModal
        open={showPaymentModal}
        total={total}
        isProcessing={isProcessing}
        onSelect={handleSelectPayment}
        onClose={() => setShowPaymentModal(false)}
      />

      {/* ── Modal: pago QR ── */}
      <ModalQR
        open={showQrModal}
        total={total}
        locationId={selectedLocation?.id}
        customerPhone={customerPhone}
        onConfirm={async ({ codigoTransaccion, reservedSaleCode }) => {
          return await finalizarVenta({
            metodoPago: "Qr",
            codigoTransaccion,
            reservedSaleCode,
          });
        }}
        onSuccess={() => setShowQrModal(false)}
        onClose={() => setShowQrModal(false)}
      />
    </Wrapper>
  );
};

export default Cart;