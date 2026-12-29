import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useSWR from "swr";
import { Ticket } from "lucide-react";

import { Main, Crumbs, PageHead, PageTitle, PageLead, EmptyCard, EmptyActions, PrimaryButton, SecondaryLink } from "../../components/ui/shop/Layout.styles";
import {
  CouponSection,
  ScratchGrid,
  ScratchItem,
  Won,
  CouponList,
  Ticket as TicketCard,
  TicketPrize,
  TicketBody,
  UseButton,
  QuietButton,
  CodeForm,
  FormError,
} from "../../components/ui/shop/Coupons.styles";
import ScratchCard from "../../components/shop/ScratchCard";
import { useShopAuthStore } from "../../components/store/shopAuthStore";
import { useShopCouponsStore, availableCoupons, pendingScratches } from "../../components/store/shopCouponsStore";
import { getCouponCampaigns } from "../../services/shopService";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { couponConditions, couponExpiry } from "../../utils/coupons";
import { displayLabel } from "../../utils/publicStore";
import { errorToast, successToast } from "../../services/toasts";

/* ── Mis cupones ──
   Raspaditas por raspar, cupones para usar (uno por compra), canjear un
   código, y los usados o vencidos. Todo pide cuenta: así cada persona recibe
   una sola raspadita y nadie la repite borrando el navegador. */

function ScratchOne({ coupon, onUse, onStarted }) {
  const scratch = useShopCouponsStore((s) => s.scratch);
  const [result, setResult] = useState(null);
  const [done, setDone] = useState(false);

  const start = async () => {
    onStarted(coupon.id);
    try {
      setResult(await scratch(coupon.id));
    } catch (err) {
      errorToast(err.message || "No se pudo raspar la tarjeta");
    }
  };

  const won = result && result.status === "available";
  return (
    <ScratchItem>
      <h3>{coupon.title}</h3>
      {coupon.description && <p>{coupon.description}</p>}
      <ScratchCard ready={Boolean(result)} onStart={start} onDone={() => setDone(true)} label={coupon.title}>
        {result &&
          (won ? (
            <Won>
              <span>Ganaste</span>
              <strong>{result.label}</strong>
              <span>{couponExpiry(result.expiresAt)}</span>
            </Won>
          ) : (
            <Won>
              <strong style={{ color: "inherit" }}>Esta vez no hubo premio</strong>
              <span>Se acabaron los premios de esta campaña. Gracias por participar</span>
            </Won>
          ))}
      </ScratchCard>
      {done && won && (
        <UseButton type="button" onClick={() => onUse(result)}>
          Usar en mi compra
        </UseButton>
      )}
    </ScratchItem>
  );
}

function CouponTicket({ coupon, selected, onUse }) {
  const live = coupon.status === "available";
  const conditions = couponConditions(coupon, displayLabel);
  return (
    <TicketCard $muted={!live} $selected={selected}>
      <TicketPrize $muted={!live}>
        <strong>{coupon.label}</strong>
        {coupon.code && <small>{coupon.code}</small>}
      </TicketPrize>
      <TicketBody>
        <h3>{coupon.title}</h3>
        {conditions && <p>{conditions}</p>}
        <p>
          {coupon.status === "used"
            ? "Ya lo usaste"
            : coupon.status === "expired"
              ? "Venció"
              : couponExpiry(coupon.expiresAt)}
        </p>
        {live && (
          <div>
            {selected ? (
              <QuietButton type="button" onClick={() => onUse(null)}>
                Quitar de mi compra
              </QuietButton>
            ) : (
              <UseButton type="button" onClick={() => onUse(coupon)}>
                Usar en mi compra
              </UseButton>
            )}
          </div>
        )}
      </TicketBody>
    </TicketCard>
  );
}

export default function ShopCoupons() {
  useDocumentTitle("Mis cupones · EcoZona");
  const navigate = useNavigate();
  const token = useShopAuthStore((s) => s.token);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  const { coupons, loaded, load, redeem, select, selectedId } = useShopCouponsStore();
  const { data: campaigns = [] } = useSWR(token ? null : "shop-coupon-campaigns", getCouponCampaigns);

  const [code, setCode] = useState("");
  const [codeError, setCodeError] = useState(null);
  const [redeeming, setRedeeming] = useState(false);
  // raspaditas que se están raspando: siguen en su lugar aunque ya tengan premio
  const [revealing, setRevealing] = useState([]);
  const onStarted = (id) => setRevealing((ids) => (ids.includes(id) ? ids : [...ids, id]));

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  const applyCoupon = (coupon) => {
    select(coupon ? coupon.id : null);
    if (coupon) {
      successToast("Listo: se aplica en tu carrito");
      navigate("/cart");
    }
  };

  const submitCode = async (e) => {
    e.preventDefault();
    const clean = code.trim();
    if (!clean) return;
    setRedeeming(true);
    setCodeError(null);
    try {
      const coupon = await redeem(clean);
      setCode("");
      select(coupon.id);
      successToast(`Cupón guardado: ${coupon.label}`);
    } catch (err) {
      setCodeError(err.message || "No se pudo canjear el código");
    } finally {
      setRedeeming(false);
    }
  };

  const crumbs = (
    <Crumbs aria-label="Estás en">
      <Link to="/">Inicio</Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">Mis cupones</span>
    </Crumbs>
  );

  if (!token) {
    return (
      <Main>
        {crumbs}
        <EmptyCard>
          <span>
            <Ticket size={40} aria-hidden="true" />
          </span>
          <h1>{campaigns.length ? "Tienes una raspadita esperando" : "Tus cupones"}</h1>
          <p>
            {campaigns.length
              ? `${campaigns[0].title}. Ingresa con tu correo para rasparla y descubrir tu premio.`
              : "Ingresa con tu correo para ver tus cupones, canjear códigos y raspar las tarjetas de premios."}
          </p>
          <EmptyActions>
            <PrimaryButton type="button" onClick={() => openLogin("/cupones")}>
              Ingresar con mi correo
            </PrimaryButton>
            <SecondaryLink to="/tienda">Ir a la tienda</SecondaryLink>
          </EmptyActions>
        </EmptyCard>
      </Main>
    );
  }

  const scratches = [...pendingScratches(coupons), ...coupons.filter((c) => c.status !== "scratch" && revealing.includes(c.id))];
  const available = availableCoupons(coupons).filter((c) => !revealing.includes(c.id));
  const past = coupons.filter((c) => c.status === "used" || c.status === "expired");

  return (
    <Main>
      {crumbs}
      <PageHead>
        <div>
          <PageTitle>Mis cupones</PageTitle>
          <PageLead>Usa un cupón por compra. Se suma a las ofertas de la tienda.</PageLead>
        </div>
      </PageHead>

      {scratches.length > 0 && (
        <CouponSection aria-labelledby="cp-scratch">
          <h2 id="cp-scratch">{scratches.length === 1 ? "Tienes una raspadita" : `Tienes ${scratches.length} raspaditas`}</h2>
          <ScratchGrid>
            {scratches.map((c) => (
              <ScratchOne key={c.id} coupon={c} onUse={applyCoupon} onStarted={onStarted} />
            ))}
          </ScratchGrid>
        </CouponSection>
      )}

      <CouponSection aria-labelledby="cp-available">
        <h2 id="cp-available">Para usar</h2>
        {available.length ? (
          <CouponList>
            {available.map((c) => (
              <CouponTicket key={c.id} coupon={c} selected={c.id === selectedId} onUse={applyCoupon} />
            ))}
          </CouponList>
        ) : (
          <p>{loaded ? "No tienes cupones para usar ahora." : "Cargando…"}</p>
        )}
      </CouponSection>

      <CouponSection aria-labelledby="cp-code">
        <h2 id="cp-code">¿Tienes un código?</h2>
        <CodeForm onSubmit={submitCode}>
          <input
            aria-label="Código del cupón"
            placeholder="Escribe tu código"
            maxLength={30}
            autoComplete="off"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\s+/g, ""))}
          />
          <button type="submit" disabled={redeeming || !code.trim()}>
            {redeeming ? "Canjeando…" : "Canjear"}
          </button>
        </CodeForm>
        {codeError && <FormError role="alert">{codeError}</FormError>}
      </CouponSection>

      {past.length > 0 && (
        <CouponSection aria-labelledby="cp-past">
          <h2 id="cp-past">Usados y vencidos</h2>
          <CouponList>
            {past.map((c) => (
              <CouponTicket key={c.id} coupon={c} selected={false} onUse={applyCoupon} />
            ))}
          </CouponList>
        </CouponSection>
      )}
    </Main>
  );
}
