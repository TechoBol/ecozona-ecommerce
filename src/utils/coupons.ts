import type { ShopCoupon } from "../services/shopService";

/* Mismas reglas que el backend (services/coupon.service.ts → couponDiscount):
   el carrito muestra el descuento y el backend lo vuelve a calcular al pagar.
   Si no coinciden, el backend avisa y no cobra un monto distinto. */

export type CouponCartLine = { price: number; quantity: number; category: string | null };

const round2 = (n: number) => Math.round(n * 100) / 100;

export const couponDiscount = (
  coupon: ShopCoupon,
  lines: CouponCartLine[],
  deliveryFee: number,
): { amount: number; problem: string | null } => {
  const subtotal = round2(lines.reduce((sum, l) => sum + l.price * l.quantity, 0));
  if (subtotal + 0.001 < coupon.minPurchase) {
    return { amount: 0, problem: `Es para compras desde Bs. ${coupon.minPurchase.toFixed(2)}` };
  }
  const eligible = coupon.categories.length
    ? round2(
        lines
          .filter((l) => l.category && coupon.categories.includes(l.category))
          .reduce((sum, l) => sum + l.price * l.quantity, 0),
      )
    : subtotal;

  if (coupon.kind === "FREE_SHIPPING") {
    return deliveryFee > 0
      ? { amount: round2(deliveryFee), problem: null }
      : { amount: 0, problem: "Es de envío gratis: elige envío a domicilio" };
  }
  if (!(eligible > 0)) return { amount: 0, problem: "No aplica a los productos de tu carrito" };
  if (coupon.kind === "PERCENT") {
    const amount = round2((eligible * Number(coupon.value)) / 100);
    return { amount: coupon.maxDiscount ? Math.min(amount, coupon.maxDiscount) : amount, problem: null };
  }
  if (coupon.kind === "AMOUNT") return { amount: Math.min(round2(Number(coupon.value)), eligible), problem: null };
  return { amount: 0, problem: "Este cupón no tiene premio" };
};

/* "Vence el 12 de enero" */
export const couponExpiry = (iso: string) =>
  `Vence el ${new Date(iso).toLocaleDateString("es-BO", { day: "numeric", month: "long" })}`;

/* Condiciones en una línea: "Desde Bs. 50 · Solo Vajilla, Vasos" */
export const couponConditions = (c: ShopCoupon, label: (name: string) => string = (n) => n) =>
  [
    c.minPurchase > 0 ? `Desde Bs. ${c.minPurchase.toFixed(2)}` : null,
    c.categories.length ? `Solo ${c.categories.map(label).join(", ")}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
