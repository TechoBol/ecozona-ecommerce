import { displayLabel, getStockLevel } from "./publicStore";

/* ── Catálogo de la tienda: datos derivados ──
   Ojo con los nombres del sistema: Product.line es la MARCA (Ecocristal,
   Ecoplast...) y Product.brandName es la LÍNEA / categoría (Copas de
   vidrio, Vajilla de porcelana...). En la tienda se muestran como
   "Marca" y "Categoría". */

export const NEW_DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

export const normalize = (text: unknown) =>
  String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

export const slug = (text: unknown) =>
  normalize(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const enrichProducts = (products: any[], now = Date.now()) =>
  products.map((p) => {
    const createdAt = p.createdAt ? new Date(p.createdAt).getTime() : 0;
    return {
      ...p,
      level: getStockLevel(p),
      category: p.brandName || null,
      categoryLabel: p.brandName ? displayLabel(p.brandName) : null,
      brand: p.line?.name || null,
      brandLabel: p.line?.name ? displayLabel(p.line.name) : null,
      createdAtMs: createdAt,
      isNew: createdAt > 0 && now - createdAt <= NEW_DAYS * DAY,
      onOffer: p.discountPercent != null && p.listPrice != null,
    };
  });

export type Category = { name: string; label: string; slug: string; count: number; brand: string | null };
export type Brand = { name: string; label: string; slug: string; count: number; categories: string[] };

export const buildCategories = (products: any[]): Category[] => {
  const map = new Map<string, Category>();
  for (const p of products) {
    if (!p.category) continue;
    const c = map.get(p.category) ?? {
      name: p.category,
      label: p.categoryLabel,
      slug: slug(p.category),
      count: 0,
      brand: p.brand,
    };
    c.count += 1;
    map.set(p.category, c);
  }
  return [...map.values()].sort((a, b) => a.label.localeCompare(b.label));
};

export const buildBrands = (products: any[]): Brand[] => {
  const map = new Map<string, Brand & { set: Set<string> }>();
  for (const p of products) {
    if (!p.brand) continue;
    const b = map.get(p.brand) ?? {
      name: p.brand,
      label: p.brandLabel,
      slug: slug(p.brand),
      count: 0,
      categories: [],
      set: new Set<string>(),
    };
    b.count += 1;
    if (p.categoryLabel) b.set.add(p.categoryLabel);
    map.set(p.brand, b);
  }
  return [...map.values()]
    .map(({ set, ...b }) => ({ ...b, categories: [...set].sort() }))
    .sort((a, b) => a.label.localeCompare(b.label));
};

/* Orden: lo disponible primero, luego según el criterio */
const STOCK_ORDER: Record<string, number> = { ok: 0, low: 1, out: 2 };

export const SORTS = {
  vendidos: { label: "Más vendidos", fn: (a: any, b: any) => b.sold - a.sold || b.stock - a.stock },
  recientes: { label: "Más recientes", fn: (a: any, b: any) => b.createdAtMs - a.createdAtMs },
  "precio-asc": { label: "Menor precio", fn: (a: any, b: any) => a.finalPrice - b.finalPrice },
  "precio-desc": { label: "Mayor precio", fn: (a: any, b: any) => b.finalPrice - a.finalPrice },
  nombre: { label: "Nombre (A–Z)", fn: (a: any, b: any) => a.name.localeCompare(b.name) },
  descuento: { label: "Mayor descuento", fn: (a: any, b: any) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0) },
} as const;

export type SortKey = keyof typeof SORTS;

export const sortProducts = (products: any[], key: SortKey) => {
  const fn = (SORTS[key] ?? SORTS.vendidos).fn;
  return [...products].sort((a, b) => STOCK_ORDER[a.level] - STOCK_ORDER[b.level] || fn(a, b) || a.name.localeCompare(b.name));
};

export const matchesSearch = (p: any, term: string) => {
  const t = normalize(term.trim());
  if (!t) return true;
  return [p.name, p.productCode, p.barcode, p.category, p.brand].some((v) => normalize(v).includes(t));
};

export const formatDay = (ms: number) =>
  new Intl.DateTimeFormat("es-BO", { day: "numeric", month: "long" }).format(new Date(ms));

/* ── Página de cada producto: /producto/taza-de-ceramica-verde-123 ──
   El nombre va en la URL para que se entienda al compartirla y para Google;
   el número del final (el id) es lo único que se usa para encontrarlo, así
   el link sigue andando aunque se cambie el nombre del producto. */
export const productPath = (p: { id: number; name?: string }) =>
  `/producto/${slug(p.name) || "producto"}-${p.id}`;

export const productIdFromSlug = (value?: string) => {
  const match = /(\d+)$/.exec(value || "");
  return match ? Number(match[1]) : null;
};
