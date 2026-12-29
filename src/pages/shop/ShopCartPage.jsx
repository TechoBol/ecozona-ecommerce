import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, ChevronRight, ImageIcon, MapPin, Minus, Plus, QrCode, ShoppingCart, Trash2, UserRound } from "lucide-react";

import { Main, Crumbs, PageHead, PageTitle, PageLead, SectionHead, EmptyCard, EmptyActions, PrimaryLink, SecondaryLink } from "../../components/ui/shop/Layout.styles";
import {
  CartGrid,
  Stack,
  Notice,
  LineList,
  Line,
  LineThumb,
  LineInfo,
  Flag,
  QtyStepper,
  LineTotal,
  RemoveButton,
  BackLink,
  Summary,
  RadioCard,
  Row,
  TotalRow,
  CheckoutButton,
  Hint,
  Section,
  MapButton,
  FieldGrid,
  MobilePay,
  MobileSpacer,
} from "../../components/ui/shop/Cart.styles";
import { Field, Label, TextInput, TextArea, FieldError, AffixField } from "../../components/ui/components/Form.styles";
import { PhoneInput, PhonePrefix } from "../../components/ui/PublicStore.styles";
import { SessionNote, SessionAction } from "../../components/ui/ShopAccount.styles";
import { ProductGrid } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import ProductCard from "../../components/shop/ProductCard";
import { useImageUrl } from "../../hooks/useImageUrl";
import { useShopDelivery } from "../../hooks/useShopDelivery";
import { useShopCartStore, availableItems, cartUnits, cartTotal } from "../../components/store/shopCartStore";
import { useShopAuthStore } from "../../components/store/shopAuthStore";
import OrderDone from "../../components/public/OrderDone";
import CartCouponBox from "../../components/shop/CartCouponBox";
import { useCartCoupon } from "../../hooks/useCartCoupon";
import { useShopCouponsStore } from "../../components/store/shopCouponsStore";
import PublicQrSheet from "../../components/modals/PublicQrSheet";
import DeliveryMapPicker from "../../components/public/DeliveryMapPicker";
import { generarPDF } from "../../components/pdf/generarPDF";
import { createShopQrApi, createShopSale, uploadShopReceipt, putShopReceipt } from "../../services/shopService";
import { formatDistance } from "../../utils/nearestLocation";
import { errorToast, notificationToast } from "../../services/toasts";
import { currency, displayName, unitsLabel } from "../../utils/publicStore";
import { sortProducts } from "../../utils/shopCatalog";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { track } from "../../utils/analytics";

/* ── Carrito y compra en una sola página (plantillas "Carrito" y "Carrito vacío") ──
   Productos, entrega, datos y pago con QR juntos: de "Ver carrito" se
   pasa directo a "Pagar con QR", sin un paso intermedio. La venta la
   registra el backend a nombre de "Ventas Online" recién cuando el banco
   confirma el pago. Lo agotado queda en el carrito pero no se cobra. */

function CartLine({ item, product }) {
  const increase = useShopCartStore((s) => s.increase);
  const decrease = useShopCartStore((s) => s.decrease);
  const remove = useShopCartStore((s) => s.remove);
  const { url, onError } = useImageUrl(item.imageUrl);
  const name = displayName(item.name);
  const category = product?.categoryLabel;

  return (
    <Line $out={item.soldOut}>
      <LineThumb>
        {url ? <img src={url} alt="" loading="lazy" decoding="async" onError={onError} /> : <ImageIcon size={24} strokeWidth={1.5} aria-hidden="true" />}
      </LineThumb>
      <LineInfo>
        {category && <small>{category}</small>}
        <strong>{name}</strong>
        <span>
          {item.listPrice && !item.soldOut ? <s>{currency(item.listPrice)}</s> : null}
          {currency(item.finalPrice)} c/u
        </span>
        {item.soldOut ? (
          <Flag $tone="error">Agotado: no se cobrará</Flag>
        ) : item.prevPrice != null ? (
          <Flag>Precio actualizado (antes {currency(item.prevPrice)})</Flag>
        ) : item.adjustedTo != null ? (
          <Flag>Cantidad ajustada a {item.adjustedTo}</Flag>
        ) : null}
      </LineInfo>
      {item.soldOut ? (
        <span />
      ) : (
        <QtyStepper>
          <button type="button" aria-label={`Quitar uno de ${name}`} onClick={() => decrease(item.id)}>
            <Minus size={16} />
          </button>
          <strong aria-live="polite">{item.quantity}</strong>
          <button
            type="button"
            aria-label={`Agregar otro ${name}`}
            disabled={item.quantity >= item.stock}
            onClick={() => !increase(item.id) && notificationToast("No hay más unidades disponibles")}
          >
            <Plus size={16} />
          </button>
        </QtyStepper>
      )}
      <LineTotal>{item.soldOut ? "—" : currency(item.finalPrice * item.quantity)}</LineTotal>
      <RemoveButton type="button" aria-label={`Quitar ${name} del carrito`} onClick={() => remove(item.id)}>
        <Trash2 size={18} />
      </RemoveButton>
    </Line>
  );
}

function DeliveryChoice({ delivery, setDelivery, isDelivery, covered, deliveryFee, location }) {
  return (
    <div role="radiogroup" aria-label="Cómo lo recibes" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <RadioCard $on={isDelivery}>
        <input type="radio" name="delivery" checked={isDelivery} onChange={() => setDelivery({ type: "DELIVERY" })} />
        <span>
          <strong>Envío a domicilio</strong>
          <small>{delivery.point ? (covered ? "A tu dirección marcada" : "Tu dirección está fuera de alcance") : "Según la distancia"}</small>
        </span>
        <b>{covered ? currency(deliveryFee) : "—"}</b>
      </RadioCard>
      <RadioCard $on={!isDelivery}>
        <input type="radio" name="delivery" checked={!isDelivery} onChange={() => setDelivery({ type: "PICKUP" })} />
        <span>
          <strong>Retiro en tienda</strong>
          <small>{location ? location.name : "En la sucursal"}</small>
        </span>
        <b>Gratis</b>
      </RadioCard>
    </div>
  );
}

function EmptyCart({ suggestions, loading, crumbs }) {
  return (
    <Main>
      {crumbs}
      <EmptyCard>
        <span>
          <ShoppingCart size={38} aria-hidden="true" />
        </span>
        <h2>Tu carrito está vacío</h2>
        <p>Todavía no agregaste productos. Mira lo más vendido o las ofertas de la semana.</p>
        <EmptyActions>
          <PrimaryLink to="/tienda">Ir a la tienda</PrimaryLink>
          <SecondaryLink to="/ofertas">Ver ofertas</SecondaryLink>
        </EmptyActions>
      </EmptyCard>
      {!loading && suggestions.length > 0 && (
        <>
          <SectionHead>
            <h2>Más vendidos</h2>
          </SectionHead>
          <ProductGrid>
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ProductGrid>
        </>
      )}
    </Main>
  );
}

export default function ShopCartPage() {
  useDocumentTitle("Carrito · EcoZona");
  const navigate = useNavigate();
  const { location, locations, zones, products, productById, loading, shopConfig, reloadProducts } = useShop();
  const allItems = useShopCartStore((s) => s.items);
  const notices = useShopCartStore((s) => s.notices);
  const dismissNotices = useShopCartStore((s) => s.dismissNotices);
  const clearPurchased = useShopCartStore((s) => s.clearPurchased);
  const setPaying = useShopCartStore((s) => s.setPaying);
  const items = useMemo(() => availableItems(allItems), [allItems]); // lo que se cobra

  const { delivery, setDelivery, isDelivery, quote, applyQuote, covered, deliveryFee } = useShopDelivery({ location, zones });
  const [mapOpen, setMapOpen] = useState(false);

  const units = cartUnits(allItems);
  const productsTotal = cartTotal(allItems);
  const shippingFee = isDelivery && covered ? deliveryFee : 0;

  // cupón: se calcula con los precios de oferta (se suma a las ofertas)
  const couponLines = useMemo(
    () => items.map((i) => ({ price: i.finalPrice, quantity: i.quantity, category: productById.get(i.id)?.category ?? null })),
    [items, productById],
  );
  const applied = useCartCoupon(couponLines, shippingFee);
  const couponCut = applied.problem ? 0 : applied.amount;
  const couponGrantId = applied.coupon && !applied.problem ? applied.coupon.id : null;

  const total = Math.round((productsTotal + (isDelivery ? deliveryFee : 0) - couponCut) * 100) / 100;
  const storeName = location?.name;

  // sugerencias: de las mismas categorías, que no estén en el carrito
  const suggestions = useMemo(() => {
    const inCart = new Set(allItems.map((i) => i.id));
    const cats = new Set(allItems.map((i) => productById.get(i.id)?.category).filter(Boolean));
    const pool = products.filter((p) => !inCart.has(p.id) && p.level !== "out");
    const related = pool.filter((p) => cats.has(p.category));
    return sortProducts(related.length >= 4 ? related : pool, "vendidos").slice(0, 4);
  }, [allItems, products, productById]);

  /* ── Datos del cliente (con sesión se completan solos) ── */
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerDocument, setCustomerDocument] = useState("");
  const [customerNote, setCustomerNote] = useState("");
  const [editData, setEditData] = useState(false);
  const shopToken = useShopAuthStore((s) => s.token);
  const shopAccount = useShopAuthStore((s) => s.account);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  useEffect(() => {
    if (!shopAccount) return;
    setCustomerName((v) => v || shopAccount.name || "");
    setCustomerPhone((v) => v || (shopAccount.phone || "").replace(/\D/g, "").slice(0, 8));
    setCustomerDocument((v) => v || shopAccount.document || "");
  }, [shopAccount]);
  const [showErrors, setShowErrors] = useState(false);

  const errors = {
    name: customerName.trim().length < 3 ? "Escribe tu nombre para preparar el pedido" : null,
    phone: !/^\d{7,8}$/.test(customerPhone) ? "Escribe un número de 7 u 8 dígitos" : null,
  };
  // con cuenta y datos completos, los datos se muestran resumidos (un toque para cambiarlos)
  const dataReady = Boolean(shopToken) && !errors.name && !errors.phone;
  const showDataForm = !dataReady || editData;
  if (isDelivery) {
    errors.point = !delivery.point
      ? "Marca en el mapa dónde entregamos tu pedido"
      : !covered
        ? `Esa dirección está fuera del alcance de ${storeName || "la sucursal"}`
        : null;
    errors.address =
      delivery.address.trim().length < 5 ? "Escribe una referencia: calle, número, color de la casa…" : null;
  }
  const isValid = Object.values(errors).every((e) => !e);

  const deliveryPayload = isDelivery
    ? { type: "DELIVERY", latitude: delivery.point?.latitude, longitude: delivery.point?.longitude, address: delivery.address.trim() }
    : { type: "PICKUP" };

  /* ── Pago: solo QR ── */
  const [showQr, setShowQr] = useState(false);
  const [order, setOrder] = useState(null);

  /* Lo que se está pagando, fijo desde que se abre el QR: aunque el catálogo
     cambie (p. ej. baja el stock por esta misma compra), el pedido, el total
     y el recibo son los del QR. */
  const [checkout, setCheckout] = useState(null);
  const pay = checkout ?? { items, total, productsTotal, units, deliveryPayload, couponGrantId };

  const qrApi = useMemo(
    () =>
      location
        ? createShopQrApi(
            location.id,
            pay.items.map((i) => ({ productId: i.id, quantity: i.quantity })),
            pay.total,
            pay.deliveryPayload,
            pay.couponGrantId,
          )
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [location, pay.items, pay.total, checkout, delivery],
  );

  const startCheckout = () => {
    setPaying(true);
    setCheckout({ items, total, productsTotal, units, deliveryPayload, couponGrantId });
  };
  const endCheckout = () => {
    setPaying(false);
    setCheckout(null);
    // lo que cambió durante el pago se aplica ahora (o con la recarga)
    if (products.length) useShopCartStore.getState().syncWithCatalog(products);
  };
  // al salir de la página con el QR abierto
  useEffect(() => () => setPaying(false), [setPaying]);

  /* Modo prueba (solo backend local): compra directa, sin QR ni pago */
  const testMode = Boolean(shopConfig?.testMode);
  const [buying, setBuying] = useState(false);
  const lastSaleError = useRef(null);

  /* Datos del cliente que viajan con el QR: el servidor registra el pedido
     apenas el banco confirma, aunque se cierre la página */
  const qrOrder = useMemo(
    () => ({
      customerName: customerName.trim(),
      customerPhone,
      customerDocument: customerDocument.trim(),
      customerNote: customerNote.trim(),
    }),
    [customerName, customerPhone, customerDocument, customerNote],
  );

  const finalizarVenta = async ({ codigoTransaccion, reservedSaleCode, qrClaim }) => {
    const lines = pay.items;
    const payload = {
      locationId: location.id,
      products: lines.map((i) => ({ productId: i.id, quantity: i.quantity })),
      discount: 0,
      metodoPago: "Qr",
      codigoTransaccion,
      reservedSaleCode,
      qrClaim,
      customerName: customerName.trim(),
      customerPhone,
      customerDocument: customerDocument.trim(),
      customerAddress: "",
      customerNote: customerNote.trim(),
      delivery: pay.deliveryPayload,
      // solo lo usa el modo de prueba: con QR, el backend toma el cupón del pedido guardado
      ...(pay.couponGrantId ? { couponGrantId: pay.couponGrantId } : {}),
    };

    let sale;
    let receiptUpload = null;
    try {
      ({ sale, receiptUpload } = await createShopSale(payload));
    } catch (err) {
      console.error(err);
      lastSaleError.current = err?.message;
      return false;
    }

    // Recibo: si falla, la venta YA existe; no es un error de la compra
    let receipt = null;
    try {
      const employee = sale.employee ? `${sale.employee.name ?? ""} ${sale.employee.lastName ?? ""}`.trim() : "";
      const pdfBlob = generarPDF(sale, employee, lines, Number(sale.subtotal ?? pay.productsTotal), Number(sale.discount ?? 0), Number(sale.total ?? pay.total));
      receipt = new File([pdfBlob], `recibo_${sale.code}.pdf`, { type: "application/pdf" });
      if (receiptUpload?.url) await putShopReceipt(receipt, receiptUpload.url, receiptUpload.contentType);
      else if (codigoTransaccion) await uploadShopReceipt(receipt, sale.code, location.id, codigoTransaccion, qrClaim);
    } catch (err) {
      console.error("No se pudo generar o subir el recibo", err);
    }

    setOrder({
      code: sale.code,
      total: Number(sale.total ?? pay.total),
      units: pay.units,
      storeName,
      receipt,
      delivery: isDelivery ? { address: delivery.address.trim(), fee: Number(sale.deliveryFee ?? deliveryFee) } : null,
      saved: Boolean(sale.shopAccountId),
    });
    track("Compra", { entrega: isDelivery ? "Domicilio" : "Retiro", total: String(Number(sale.total ?? pay.total)) });
    clearPurchased(lines.map((i) => i.id));
    if (pay.couponGrantId) {
      // el cupón ya se usó: deja de estar elegido y "Mis cupones" se actualiza
      useShopCouponsStore.getState().select(null);
      useShopCouponsStore.getState().load();
    }
    setShowQr(false);
    setPaying(false);
    setCheckout(null);
    reloadProducts();
    window.scrollTo(0, 0);
    return true;
  };

  const handlePay = async () => {
    if (!items.length || !location || buying) return;
    if (!isValid) {
      setShowErrors(true);
      if (errors.name || errors.phone) setEditData(true);
      const target = errors.point || errors.address ? "cart-delivery" : "cart-customer";
      document.getElementById(target)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (!testMode) {
      track("Iniciar pago", { entrega: isDelivery ? "Domicilio" : "Retiro", total: String(total) });
      startCheckout();
      setShowQr(true);
      return;
    }
    setBuying(true);
    const ok = await finalizarVenta({ codigoTransaccion: null, reservedSaleCode: null });
    setBuying(false);
    if (!ok) errorToast(lastSaleError.current || "No se pudo registrar la compra de prueba");
  };
  const payLabel = testMode ? "Comprar (prueba)" : "Pagar con QR";

  const closeQr = () => {
    setShowQr(false);
    endCheckout();
    reloadProducts(); // por si el QR falló porque cambió un precio o el stock
    useShopCouponsStore.getState().load(); // o porque el cupón ya no vale
  };

  const crumbs = (
    <Crumbs aria-label="Estás en">
      <Link to="/">Inicio</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Carrito</span>
    </Crumbs>
  );

  if (order) {
    return (
      <Main>
        <OrderDone order={order} onContinue={() => navigate("/")} onOrders={order.saved ? () => navigate("/pedidos") : undefined} />
      </Main>
    );
  }
  if (!allItems.length) return <EmptyCart suggestions={suggestions} loading={loading} crumbs={crumbs} />;

  const byKind = (kind) => notices.filter((n) => n.kind === kind);
  const outs = byKind("out");
  const changes = [...byKind("price"), ...byKind("qty")];
  const payable = items.length > 0;

  return (
    <Main>
      {crumbs}
      <PageHead>
        <div>
          <PageTitle>Tu carrito</PageTitle>
          <PageLead>
            {unitsLabel(units)}
            {storeName ? ` · Sucursal ${storeName}` : ""}. Revisa, dinos cómo lo recibes y paga con QR.
          </PageLead>
        </div>
      </PageHead>

      <CartGrid>
        <Stack>
          {changes.length > 0 && (
            <Notice role="status">
              <AlertTriangle size={20} aria-hidden="true" />
              <div>
                <strong>Actualizamos tu carrito</strong>
                <ul>
                  {changes.map((n) => (
                    <li key={n.key}>
                      {displayName(n.name)}:{" "}
                      {n.kind === "price"
                        ? `el precio pasó de ${currency(n.before)} a ${currency(n.after)}`
                        : `solo quedan ${n.after}, ajustamos la cantidad`}
                    </li>
                  ))}
                </ul>
              </div>
              <button type="button" onClick={dismissNotices}>
                Entendido
              </button>
            </Notice>
          )}
          {outs.length > 0 && (
            <Notice $tone="error" role="status">
              <AlertTriangle size={20} aria-hidden="true" />
              <div>
                <strong>{outs.length === 1 ? "Un producto se agotó" : `${outs.length} productos se agotaron`}</strong>
                <div>Quedan en tu carrito por si vuelven, pero no se cobran.</div>
              </div>
            </Notice>
          )}

          <LineList>
            {allItems.map((item) => (
              <CartLine key={item.id} item={item} product={productById.get(item.id)} />
            ))}
          </LineList>

          <Section id="cart-delivery">
            <h2>Entrega</h2>
            <DeliveryChoice
              delivery={delivery}
              setDelivery={setDelivery}
              isDelivery={isDelivery}
              covered={covered}
              deliveryFee={deliveryFee}
              location={location}
            />
            {isDelivery && (
              <>
                <MapButton
                  type="button"
                  $empty={!delivery.point}
                  $invalid={showErrors && !!errors.point}
                  onClick={() => setMapOpen(true)}
                >
                  <span>
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    {!delivery.point ? (
                      <>
                        <strong>Marcar dirección en el mapa</strong>
                        <small>El costo de envío depende de la distancia</small>
                      </>
                    ) : covered ? (
                      <>
                        <strong>Envío {currency(deliveryFee)}</strong>
                        <small>A {formatDistance(quote.distanceKm)} de {quote.location.name}. Toca para cambiar</small>
                      </>
                    ) : (
                      <>
                        <strong>
                          {quote?.noLocation
                            ? `${storeName || "Esta sucursal"} no hace envíos a domicilio`
                            : `Fuera del alcance de ${storeName || "la sucursal"}`}
                        </strong>
                        <small>Toca para elegir otra dirección o elige retiro en tienda</small>
                      </>
                    )}
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </MapButton>
                {showErrors && errors.point && <FieldError>{errors.point}</FieldError>}
                <Field>
                  <Label htmlFor="co-address">Referencia de la dirección</Label>
                  <TextInput
                    id="co-address"
                    placeholder="Ej: Av. Blanco Galindo #123, portón negro"
                    autoComplete="street-address"
                    maxLength={300}
                    value={delivery.address}
                    $invalid={showErrors && !!errors.address}
                    onChange={(e) => setDelivery({ address: e.target.value })}
                  />
                  {showErrors && errors.address && <FieldError>{errors.address}</FieldError>}
                </Field>
              </>
            )}
          </Section>

          <Section id="cart-customer">
            <h2>Tus datos</h2>
            {showDataForm ? (
              <>
                {!shopToken && (
                  <SessionNote>
                    <UserRound size={18} aria-hidden="true" />
                    <span>Ingresa con tu correo para no volver a llenar tus datos y ver el pedido en Mis pedidos.</span>
                    <SessionAction type="button" onClick={() => openLogin("/cart")}>
                      Ingresar
                    </SessionAction>
                  </SessionNote>
                )}
                <FieldGrid>
                  <Field>
                    <Label htmlFor="co-name">Nombre completo</Label>
                    <TextInput
                      id="co-name"
                      placeholder="Ej: Juan Pérez"
                      autoComplete="name"
                      value={customerName}
                      $invalid={showErrors && !!errors.name}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                    {showErrors && errors.name && <FieldError>{errors.name}</FieldError>}
                  </Field>
                  <Field>
                    <Label htmlFor="co-phone">Teléfono (WhatsApp)</Label>
                    <AffixField $form $invalid={showErrors && !!errors.phone}>
                      <PhonePrefix>+591</PhonePrefix>
                      <PhoneInput
                        id="co-phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        maxLength={8}
                        placeholder="7XXXXXXX"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, "").slice(0, 8))}
                      />
                    </AffixField>
                    {showErrors && errors.phone && <FieldError>{errors.phone}</FieldError>}
                  </Field>
                </FieldGrid>
              </>
            ) : (
              <SessionNote>
                <UserRound size={18} aria-hidden="true" />
                <span>
                  <strong>{customerName.trim()}</strong> · +591 {customerPhone}
                  {customerDocument.trim() ? ` · CI/NIT ${customerDocument.trim()}` : ""}
                </span>
                <SessionAction type="button" onClick={() => setEditData(true)}>
                  Cambiar
                </SessionAction>
              </SessionNote>
            )}
            <Field>
              <Label htmlFor="co-note">Nota (opcional)</Label>
              <TextArea
                id="co-note"
                rows={2}
                maxLength={300}
                placeholder="Ej: llamar antes de llegar, dejar en portería"
                autoComplete="off"
                value={customerNote}
                onChange={(e) => setCustomerNote(e.target.value)}
              />
            </Field>
          </Section>

          <BackLink type="button" onClick={() => navigate("/tienda")}>
            <ArrowLeft size={18} aria-hidden="true" />
            Seguir comprando
          </BackLink>
        </Stack>

        <Summary aria-label="Resumen del pedido">
          <h2>Resumen</h2>
          <Row $muted>
            <span>Subtotal ({unitsLabel(units)})</span>
            <span>{currency(productsTotal)}</span>
          </Row>
          <Row $muted>
            <span>Envío</span>
            <span>{isDelivery ? (covered ? currency(deliveryFee) : "Marca tu dirección") : "Gratis"}</span>
          </Row>
          {couponCut > 0 && (
            <Row $muted>
              <span>Cupón</span>
              <span>−{currency(couponCut)}</span>
            </Row>
          )}
          <CartCouponBox lines={couponLines} deliveryFee={shippingFee} applied={applied} />
          <TotalRow>
            <span>Total</span>
            <strong>{currency(total)}</strong>
          </TotalRow>
          {testMode && (
            <Row $muted>
              <span>⚠ Modo prueba</span>
              <span>sin QR ni pago</span>
            </Row>
          )}
          <CheckoutButton type="button" $desktopOnly onClick={handlePay} disabled={!payable || buying}>
            <QrCode size={18} aria-hidden="true" />
            {payLabel}
          </CheckoutButton>
          <Hint>
            Escaneas el QR con la app de tu banco. El pedido se registra cuando el banco confirma el pago. Al
            pagar aceptas los <Link to="/terminos">Términos y condiciones</Link> y la{" "}
            <Link to="/privacidad">Política de privacidad</Link>.
          </Hint>
        </Summary>
      </CartGrid>

      {suggestions.length > 0 && (
        <>
          <SectionHead>
            <h2>Quizás también te interese</h2>
          </SectionHead>
          <ProductGrid>
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ProductGrid>
        </>
      )}

      <MobileSpacer />
      <MobilePay>
        <span>
          <small>Total</small>
          <strong>{currency(total)}</strong>
        </span>
        <CheckoutButton type="button" onClick={handlePay} disabled={!payable || buying}>
          <QrCode size={18} aria-hidden="true" />
          {payLabel}
        </CheckoutButton>
      </MobilePay>

      <DeliveryMapPicker
        open={mapOpen}
        initialPoint={delivery.point}
        locations={locations.filter((l) => l.id === location?.id)}
        locationId={location?.id}
        zones={zones}
        onClose={() => setMapOpen(false)}
        onConfirm={({ point, quote: q }) => {
          applyQuote(q, point);
          setMapOpen(false);
        }}
      />

      <PublicQrSheet
        open={showQr}
        total={Math.round(pay.total * 100) / 100}
        locationId={location?.id}
        qrApi={qrApi}
        order={qrOrder}
        onConfirm={finalizarVenta}
        onClose={closeQr}
      />
    </Main>
  );
}
