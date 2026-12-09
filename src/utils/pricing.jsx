/* ── Precio mayorista ("Precio +5 unid." de Márgenes y utilidades) ──
   Solo informativo: el carrito NO lo aplica solo. */

export const WHOLESALE_MIN_QTY = 5;

// Mismo redondeo que Márgenes y utilidades (half up, sin decimales)
export const roundMoney = (value) => {
    const clean = Math.round(Number(value || 0) * 1e8) / 1e8;
    return Math.floor(clean + 0.5);
};

// Precio ejecutivo redondeado − descuento por cantidad.
// Devuelve null si el producto no tiene descuento (no se muestra nada).
export const getWholesalePrice = (product) => {
    const discount = Number(product?.quantityDiscount || 0);
    if (discount <= 0) return null;
    const price = roundMoney(product?.finalPrice) - discount;
    return price > 0 ? price : null;
};