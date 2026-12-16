import { useState } from "react";
import useSWRInfinite from "swr/infinite";
import { Link, useNavigate } from "react-router-dom";
import { Bike, ChevronDown, Download, Mail, MessageCircle, Package, Store, UserRound, UserRoundPen } from "lucide-react";

import {
  CartLayout,
  Column,
  StickyColumn,
  Panel,
  PanelHead,
  EmptyBlock,
  PayButton,
  OutlineButton,
} from "../components/ui/PublicStore.styles";
import {
  AccountRows,
  AccountHint,
  OrderCard,
  OrderTop,
  OrderBadge,
  OrderWhere,
  OrderItems,
  OrderFoot,
  ReceiptButton,
  MoreButton,
  OrderSkeleton,
  Progress,
  OrderMessage,
  OrderList,
  OrderDetail,
  DetailToggle,
  DetailActions,
  HelpLink,
} from "../components/ui/ShopAccount.styles";
import { Main, Crumbs, PageHead as ShopPageHead, PageTitle as ShopPageTitle, PageLead } from "../components/ui/shop/Layout.styles";
import { useShopAuthStore } from "../components/store/shopAuthStore";
import { getMyOrderReceiptUrl, getMyOrders } from "../services/shopService";
import { errorToast } from "../services/toasts";
import { currency, displayName, downloadBlob } from "../utils/publicStore";
import { supportMailLink, whatsappLink } from "../utils/shopLegal";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

/* ── Ecommerce: mis pedidos ──
   Las compras hechas con la sesión iniciada, de la más nueva a la más
   vieja, de a 20. */

// corta, para que entre en una línea también en celular
const dateFormat = new Intl.DateTimeFormat("es-BO", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const timeFormat = new Intl.DateTimeFormat("es-BO", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

/* Estado de la entrega que ve el cliente (lo cambia la tienda desde EcoZona) */
const STATUS = {
  PENDING: { label: "Recibido", tone: "waiting" },
  PREPARING: { label: "Preparando", tone: "progress" },
  ON_THE_WAY: { label: "En camino", tone: "progress" },
  READY_FOR_PICKUP: { label: "Listo para retirar", tone: "progress" },
  DELIVERED: { label: "Entregado", tone: "paid" },
  FAILED: { label: "No se pudo entregar", tone: "cancelled" },
  CANCELLED: { label: "Cancelado", tone: "muted" },
};
const ACTIVE_FULFILLMENT = ["PENDING", "PREPARING", "ON_THE_WAY", "READY_FOR_PICKUP", "FAILED"];

function OrderProgress({ order, isDelivery, muted }) {
  const steps = isDelivery
    ? ["PENDING", "PREPARING", "ON_THE_WAY", "DELIVERED"]
    : ["PENDING", "PREPARING", "READY_FOR_PICKUP", "DELIVERED"];
  const labels = {
    PENDING: "Recibido",
    PREPARING: "Preparando",
    ON_THE_WAY: "En camino",
    READY_FOR_PICKUP: "Para retirar", // corto: todas las tarjetas miden lo mismo
    DELIVERED: "Entregado",
  };
  // última vez que pasó por cada paso
  const at = {};
  for (const e of order.fulfillmentEvents ?? []) at[e.status] = e.createdAt;
  // falló o se canceló: el avance queda en el último paso al que llegó
  const fs = order.fulfillmentStatus;
  const reached =
    fs === "FAILED" || fs === "CANCELLED" || !fs
      ? Math.max(0, ...steps.map((st, i) => (at[st] ? i : 0)))
      : steps.indexOf(fs);

  return (
    <Progress aria-label="Seguimiento del pedido" $muted={muted}>
      {steps.map((st, i) => (
        <li key={st} data-done={i <= reached} data-current={i === reached} aria-current={i === reached ? "step" : undefined}>
          {labels[st]}
          {i <= reached && (at[st] || (st === "PENDING" && order.date)) && (
            <small>{timeFormat.format(new Date(at[st] || order.date))}</small>
          )}
        </li>
      ))}
    </Progress>
  );
}

/* Una sola línea de estado, siempre presente (mismo alto en todas las tarjetas) */
function statusMessage(order, fs, cancelled, lastNote) {
  const where = order.location?.name;
  if (cancelled) return { tone: "muted", text: `Pedido anulado${lastNote ? `: ${lastNote}` : ""}.` };
  switch (fs) {
    case "PENDING":
      return { text: "Recibimos tu pedido. Lo empezamos a preparar en breve." };
    case "PREPARING":
      return { text: "Estamos preparando tu pedido." };
    case "ON_THE_WAY":
      return { text: "Tu pedido va en camino a tu dirección." };
    case "READY_FOR_PICKUP":
      return { text: `Ya puedes retirarlo en ${where}. Lleva el código ${order.code}.` };
    case "DELIVERED":
      return { tone: "ok", text: order.deliveryType === "DELIVERY" ? "Entregado en tu dirección." : `Retirado en ${where}.` };
    case "FAILED":
      return { tone: "error", text: `No pudimos entregarlo${lastNote ? `: ${lastNote}` : ""}. Te escribiremos por WhatsApp.` };
    case "CANCELLED":
      return { tone: "muted", text: `Pedido cancelado${lastNote ? `: ${lastNote}` : ""}.` };
    default:
      return { tone: "ok", text: "Pago confirmado." };
  }
}

function OrderItem({ order }) {
  const [downloading, setDownloading] = useState(false);
  const [open, setOpen] = useState(false);
  const itemCount = order.details.reduce((n, d) => n + d.quantity, 0);
  const cancelled = order.status === "CANCELLED";
  const isDelivery = order.deliveryType === "DELIVERY";
  const fs = order.fulfillmentStatus;
  const status = fs ? STATUS[fs] : null;
  const lastNote = cancelled
    ? order.cancelReason
    : [...(order.fulfillmentEvents ?? [])].reverse().find((e) => e.status === fs)?.note;
  const message = statusMessage(order, fs, cancelled, lastNote);

  const downloadReceipt = async () => {
    setDownloading(true);
    try {
      const url = await getMyOrderReceiptUrl(order.id);
      const res = await fetch(url);
      if (!res.ok) throw new Error();
      downloadBlob(await res.blob(), `recibo_${order.code}.pdf`);
    } catch {
      errorToast("No se pudo descargar el recibo, intenta de nuevo");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <OrderCard $cancelled={cancelled}>
      <OrderTop>
        <div>
          <strong>{order.code}</strong>
          <small>{dateFormat.format(new Date(order.date))}</small>
        </div>
        {cancelled ? (
          <OrderBadge $tone="cancelled">Anulado</OrderBadge>
        ) : status ? (
          <OrderBadge $tone={status.tone}>{status.label}</OrderBadge>
        ) : (
          <OrderBadge $tone="paid">Pagado</OrderBadge>
        )}
      </OrderTop>

      <OrderProgress order={order} isDelivery={isDelivery} muted={cancelled || fs === "CANCELLED"} />
      <OrderMessage $tone={message.tone} title={message.text}>
        {message.text}
      </OrderMessage>

      <OrderFoot>
        <div>
          Total
          <strong>{currency(order.total)}</strong>
        </div>
        <DetailToggle
          type="button"
          aria-expanded={open}
          aria-controls={`order-detail-${order.id}`}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Ocultar detalle" : `Ver detalle (${itemCount} ${itemCount === 1 ? "producto" : "productos"})`}
          <ChevronDown size={16} aria-hidden="true" />
        </DetailToggle>
      </OrderFoot>

      {/* detalle plegable: entrega, productos y recibo */}
      <OrderDetail id={`order-detail-${order.id}`} $open={open} inert={!open ? "" : undefined}>
        <div>
          <OrderWhere>
            {isDelivery ? <Bike size={18} aria-hidden="true" /> : <Store size={18} aria-hidden="true" />}
            <span>
              {isDelivery ? `Envío a domicilio desde ${order.location.name}` : `Retiro en ${order.location.name}`}
              {isDelivery && order.customerAddress && <small>{order.customerAddress}</small>}
            </span>
          </OrderWhere>

          <OrderItems>
            {order.details.map((d) => (
              <li key={d.id}>
                <span>
                  <b>{d.quantity}×</b>
                  {displayName(d.product.name)}
                </span>
                <span>{currency(d.quantity * d.price)}</span>
              </li>
            ))}
            {isDelivery && order.deliveryFee > 0 && (
              <li>
                <span>Envío</span>
                <span>{currency(order.deliveryFee)}</span>
              </li>
            )}
          </OrderItems>

          <DetailActions>
            {order.hasReceipt && (
              <ReceiptButton type="button" onClick={downloadReceipt} disabled={downloading}>
                <Download size={16} aria-hidden="true" />
                {downloading ? "Descargando…" : "Descargar recibo"}
              </ReceiptButton>
            )}
            <HelpLink
              href={whatsappLink(`Hola, necesito ayuda con mi pedido ${order.code}: `)}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" />
              Ayuda por WhatsApp
            </HelpLink>
            <HelpLink
              href={supportMailLink(`Pedido ${order.code}`, `Hola, necesito ayuda con mi pedido ${order.code}.\n\n`)}
            >
              <Mail size={16} aria-hidden="true" />
              Escribir a soporte
            </HelpLink>
          </DetailActions>
        </div>
      </OrderDetail>
    </OrderCard>
  );
}

export default function MyOrders() {
  useDocumentTitle("Mis pedidos · EcoZona");
  const navigate = useNavigate();
  const token = useShopAuthStore((s) => s.token);
  const account = useShopAuthStore((s) => s.account);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  const openProfile = useShopAuthStore((s) => s.openProfile);

  const { data, error, size, setSize, isLoading, isValidating } = useSWRInfinite(
    (index, previous) => {
      if (!token) return null;
      if (index === 0) return ["shop-orders", token, null];
      return previous?.nextBefore ? ["shop-orders", token, previous.nextBefore] : null;
    },
    ([, , before]) => getMyOrders(before),
    {
      revalidateOnFocus: true,
      // con un pedido en curso, el estado se actualiza solo cada minuto
      // (useSWRInfinite entrega todas las páginas cargadas)
      refreshInterval: (pages) =>
        (Array.isArray(pages) ? pages : [pages])
          .flatMap((p) => p?.orders ?? [])
          .some((o) => o.status !== "CANCELLED" && ACTIVE_FULFILLMENT.includes(o.fulfillmentStatus))
          ? 60000
          : 0,
    },
  );

  const orders = data?.flatMap((page) => page.orders) ?? [];
  const hasMore = Boolean(data?.[data.length - 1]?.nextBefore);
  const loadingMore = isValidating && size > (data?.length ?? 0);

  const goToCatalog = () => navigate("/");

  const subtitle = token && orders.length ? "De la más reciente a la más antigua" : "Las compras que hagas con tu cuenta";

  const crumbs = (
    <Crumbs aria-label="Estás en">
      <Link to="/">Inicio</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Mis pedidos</span>
    </Crumbs>
  );

  const pageHead = (
    <ShopPageHead>
      <div>
        <ShopPageTitle>Mis pedidos</ShopPageTitle>
        <PageLead>{subtitle}</PageLead>
      </div>
    </ShopPageHead>
  );

  /* Sin sesión: un solo bloque centrado, como el carrito vacío */
  if (!token) {
    return (
      <Main>
        {crumbs}
          {pageHead}
          <EmptyBlock>
            <span>
              <UserRound size={28} aria-hidden="true" />
            </span>
            <strong>Ingresa para ver tus pedidos</strong>
            <p>Te enviamos un código a tu correo, sin contraseñas.</p>
            <PayButton type="button" style={{ maxWidth: 260 }} onClick={() => openLogin()}>
              Ingresar
            </PayButton>
          </EmptyBlock>
      </Main>
    );
  }

  let list;
  if (isLoading) {
    list = (
      <>
        <OrderSkeleton />
        <OrderSkeleton />
      </>
    );
  } else if (error && !orders.length) {
    list = (
      <EmptyBlock>
        <strong>No se pudieron cargar tus pedidos</strong>
        <p>{error.message}</p>
        <PayButton type="button" style={{ maxWidth: 260 }} onClick={() => setSize(1)}>
          Reintentar
        </PayButton>
      </EmptyBlock>
    );
  } else if (!orders.length) {
    list = (
      <EmptyBlock>
        <span>
          <Package size={28} aria-hidden="true" />
        </span>
        <strong>Todavía no tienes pedidos</strong>
        <p>Las compras que hagas con tu sesión iniciada aparecen aquí.</p>
        <PayButton type="button" style={{ maxWidth: 260 }} onClick={goToCatalog}>
          Ir a la tienda
        </PayButton>
      </EmptyBlock>
    );
  } else {
    list = (
      <>
        <OrderList>
          {orders.map((order) => (
            <OrderItem key={order.id} order={order} />
          ))}
        </OrderList>
        {hasMore && (
          <MoreButton type="button" onClick={() => setSize(size + 1)} disabled={loadingMore}>
            {loadingMore ? "Cargando…" : "Ver pedidos anteriores"}
          </MoreButton>
        )}
      </>
    );
  }

  return (
    <Main>
      {crumbs}
        <CartLayout>
          <Column>
            {pageHead}
            {list}
          </Column>

          <StickyColumn>
            <Panel>
              <PanelHead>
                <h2>Tu cuenta</h2>
                <span>{account?.email}</span>
              </PanelHead>
              <AccountRows>
                <div>
                  <dt>Nombre</dt>
                  <dd>{account?.name || "—"}</dd>
                </div>
                <div>
                  <dt>Teléfono</dt>
                  <dd>{account?.phone ? `+591 ${account.phone}` : "—"}</dd>
                </div>
                {account?.businessName && (
                  <div>
                    <dt>Razón social</dt>
                    <dd>{account.businessName}</dd>
                  </div>
                )}
              </AccountRows>
              <AccountHint>Se completan solos en el carrito. Si compras con otros datos, se actualizan.</AccountHint>
              <ReceiptButton type="button" onClick={openProfile} style={{ alignSelf: "flex-start" }}>
                <UserRoundPen size={16} aria-hidden="true" />
                Editar perfil
              </ReceiptButton>
            </Panel>
            <OutlineButton type="button" onClick={goToCatalog}>
              Seguir comprando
            </OutlineButton>
          </StickyColumn>
        </CartLayout>
    </Main>
  );
}
