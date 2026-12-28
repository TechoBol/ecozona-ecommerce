import { Link } from "react-router-dom";
import { Heart as HeartIcon, ImageIcon, Minus, Plus } from "lucide-react";

import {
  Card,
  Photo,
  PhotoButton,
  Heart,
  Tag,
  Name,
  PriceRow,
  Price,
  ListPrice,
  Meta,
  AddButton,
  Stepper,
} from "../ui/shop/Product.styles";
import { useShop } from "./ShopContext";
import { useImageUrl } from "../../hooks/useImageUrl";
import { currency, displayName } from "../../utils/publicStore";
import { formatDay, productPath } from "../../utils/shopCatalog";

/* ── Tarjeta de producto ──
   meta: qué mostrar debajo del precio:
   - "stock" (por defecto): "Últimas unidades" si queda poco;
   - "offer": "Quedan N unidades" (ofertas);
   - "arrival": "Llegó el 3 de diciembre" (novedades).
   showNew: etiqueta "Nuevo" si llegó hace poco. */

export function CartAction({ product }) {
  const { qtyOf, addToCart, increase, decrease } = useShop();
  const name = displayName(product.name);

  if (product.level === "out") {
    return (
      <AddButton type="button" disabled>
        Agotado
      </AddButton>
    );
  }

  const qty = qtyOf(product.id);
  if (qty) {
    return (
      <Stepper>
        <button type="button" aria-label={`Quitar uno de ${name}`} onClick={() => decrease(product.id)}>
          <Minus size={16} />
        </button>
        <strong aria-live="polite">{qty}</strong>
        <button type="button" aria-label={`Agregar otro ${name}`} onClick={() => increase(product)}>
          <Plus size={16} />
        </button>
      </Stepper>
    );
  }

  return (
    <AddButton type="button" onClick={() => addToCart(product)}>
      Agregar al carrito
    </AddButton>
  );
}

export function FavoriteButton({ product }) {
  const { isFavorite, toggleFavorite } = useShop();
  const on = isFavorite(product.id);
  const name = displayName(product.name);
  return (
    <Heart
      type="button"
      $on={on}
      aria-pressed={on}
      aria-label={on ? `Quitar ${name} de favoritos` : `Guardar ${name} en favoritos`}
      onClick={() => toggleFavorite(product.id)}
    >
      <HeartIcon size={18} strokeWidth={2.2} />
    </Heart>
  );
}

export default function ProductCard({ product, meta = "stock", showNew = false }) {
  const { openViewer } = useShop();
  const { url, onError } = useImageUrl(product.imageUrl);
  const name = displayName(product.name);
  const out = product.level === "out";

  let tag = null;
  if (out) tag = <Tag $tone="out">Agotado</Tag>;
  else if (product.onOffer) tag = <Tag $tone="offer">-{Math.round(product.discountPercent)}%</Tag>;
  else if (showNew && product.isNew) tag = <Tag $tone="new">Nuevo</Tag>;

  let metaText = null;
  if (!out) {
    if (meta === "arrival" && product.createdAtMs) metaText = `Llegó el ${formatDay(product.createdAtMs)}`;
    else if (meta === "offer" && product.stock <= 10) metaText = `Quedan ${product.stock} unidades`;
    else if (product.level === "low") metaText = "Últimas unidades";
  }

  return (
    <Card $muted={out}>
      <Photo>
        {tag}
        <FavoriteButton product={product} />
        <PhotoButton type="button" aria-label={`Ver ${name}`} onClick={() => openViewer(product.id)}>
          {url ? (
            <img src={url} alt="" loading="lazy" decoding="async" onError={onError} />
          ) : (
            <ImageIcon size={36} strokeWidth={1.4} aria-hidden="true" />
          )}
        </PhotoButton>
      </Photo>

      <Name title={name}>
        <Link to={productPath(product)}>{name}</Link>
      </Name>
      <PriceRow>
        <Price $offer={product.onOffer}>{currency(product.finalPrice)}</Price>
        {product.onOffer && <ListPrice aria-label={`antes ${currency(product.listPrice)}`}>{currency(product.listPrice)}</ListPrice>}
      </PriceRow>
      <Meta $warn={meta !== "arrival" && product.level === "low"}>{metaText}</Meta>

      <CartAction product={product} />
    </Card>
  );
}
