import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Ticket } from "lucide-react";

import { CartCoupon, CouponOption, InlineCode, LinkButton } from "../ui/shop/Coupons.styles";
import { FormError } from "../ui/shop/Coupons.styles";
import { useShopAuthStore } from "../store/shopAuthStore";
import { useShopCouponsStore, availableCoupons } from "../store/shopCouponsStore";
import { couponDiscount, couponExpiry } from "../../utils/coupons";
import { currency } from "../../utils/publicStore";

/* ── Cupón en el carrito: elegir uno de "Mis cupones" o escribir un código.
   El descuento lo calcula hooks/useCartCoupon (y otra vez el backend). */

export default function CartCouponBox({ lines, deliveryFee, applied }) {
  const token = useShopAuthStore((s) => s.token);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  const coupons = useShopCouponsStore((s) => s.coupons);
  const select = useShopCouponsStore((s) => s.select);
  const redeem = useShopCouponsStore((s) => s.redeem);
  const [typing, setTyping] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  if (!token) {
    return (
      <CartCoupon>
        <span>¿Tienes un cupón?</span>
        <LinkButton type="button" onClick={() => openLogin("/cart")}>
          Ingresa con tu correo para usarlo
        </LinkButton>
      </CartCoupon>
    );
  }

  const list = availableCoupons(coupons);

  const submit = async (e) => {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const coupon = await redeem(code.trim());
      select(coupon.id);
      setCode("");
      setTyping(false);
    } catch (err) {
      setError(err.message || "No se pudo canjear el código");
    } finally {
      setBusy(false);
    }
  };

  return (
    <CartCoupon>
      <strong>Cupón</strong>
      {list.map((c) => {
        const active = applied.coupon?.id === c.id;
        const problem = active ? applied.problem : couponDiscount(c, lines, deliveryFee).problem;
        return (
          <CouponOption
            key={c.id}
            type="button"
            $active={active}
            $warn={active && Boolean(problem)}
            aria-pressed={active}
            onClick={() => select(active ? null : c.id)}
          >
            <span>
              <b>{c.label}</b>
              <small>{problem || `${c.title} · ${couponExpiry(c.expiresAt)}`}</small>
            </span>
            {active ? <Check size={18} aria-hidden="true" /> : <Ticket size={18} aria-hidden="true" />}
          </CouponOption>
        );
      })}
      {applied.coupon && !applied.problem && <small>Descuenta {currency(applied.amount)} de tu compra</small>}

      {typing ? (
        <>
          <InlineCode onSubmit={submit}>
            <input
              aria-label="Código del cupón"
              placeholder="Escribe tu código"
              maxLength={30}
              autoComplete="off"
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\s+/g, ""))}
            />
            <button type="submit" disabled={busy || !code.trim()}>
              {busy ? "…" : "Aplicar"}
            </button>
          </InlineCode>
          {error && <FormError role="alert" style={{ margin: 0 }}>{error}</FormError>}
        </>
      ) : (
        <LinkButton type="button" onClick={() => setTyping(true)}>
          {list.length ? "Tengo otro código" : "Tengo un código"}
        </LinkButton>
      )}
      {!list.length && !typing && (
        <small>
          Tus cupones y raspaditas están en <Link to="/cupones">Mis cupones</Link>
        </small>
      )}
    </CartCoupon>
  );
}
