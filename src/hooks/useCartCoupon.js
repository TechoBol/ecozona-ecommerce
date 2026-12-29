import { useEffect, useMemo } from "react";
import { useShopAuthStore } from "../components/store/shopAuthStore";
import { useShopCouponsStore, availableCoupons } from "../components/store/shopCouponsStore";
import { couponDiscount } from "../utils/coupons";

/* El cupón elegido y cuánto descuenta en este carrito. Mismas reglas que el
   backend, que lo vuelve a calcular al generar el QR. */
export function useCartCoupon(lines, deliveryFee) {
  const token = useShopAuthStore((s) => s.token);
  const coupons = useShopCouponsStore((s) => s.coupons);
  const selectedId = useShopCouponsStore((s) => s.selectedId);
  const load = useShopCouponsStore((s) => s.load);

  useEffect(() => {
    if (token) load();
  }, [token, load]);

  return useMemo(() => {
    const coupon = token ? availableCoupons(coupons).find((c) => c.id === selectedId) : null;
    if (!coupon) return { coupon: null, amount: 0, problem: null };
    const { amount, problem } = couponDiscount(coupon, lines, deliveryFee);
    return { coupon, amount: problem ? 0 : amount, problem };
  }, [token, coupons, selectedId, lines, deliveryFee]);
}
