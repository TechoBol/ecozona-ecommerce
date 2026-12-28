import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import styled from "styled-components";
import { X } from "lucide-react";

import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { colors, radius, media, fonts, pressable, displayType } from "../ui/shop/tokens";
import { BigPrice, ListPrice, Tag } from "../ui/shop/Product.styles";
import ShareActions from "./ShareActions";
import { CartAction, FavoriteButton } from "./ProductCard";
import ProductGallery from "./ProductGallery";
import { currency, displayName } from "../../utils/publicStore";
import { formatDay, productPath } from "../../utils/shopCatalog";

/* ── Vista rápida de un producto (al tocar su foto) ──
   Fotos (hasta 5: flechas, miniaturas, deslizar o ← →), marca y categoría,
   precio, el mismo botón del carrito de la tarjeta y el link a su página.
   Se cierra con Esc, la ✕ o tocando afuera. */

const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  background: ${colors.overlay};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;

  ${media.tablet} {
    align-items: flex-end;
    padding: 0;
  }
`;

const Sheet = styled.div`
  position: relative;
  width: min(880px, 100%);
  max-height: calc(100dvh - 48px);
  overflow: auto;
  background: ${colors.surface};
  border-radius: 24px;
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  font-family: ${fonts.body};

  ${media.tablet} {
    grid-template-columns: 1fr;
    border-radius: 24px 24px 0 0;
    max-height: 92dvh;
  }
`;

const Info = styled.div`
  padding: 36px 32px 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  h2 {
    ${displayType}
    margin: 0;
    font-size: 28px;
    line-height: 1.15;
  }
  dl {
    margin: 4px 0 0;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 6px 16px;
    font-size: 14px;
  }
  dt {
    color: ${colors.textSecondary};
  }
  dd {
    margin: 0;
    font-weight: 500;
  }
  > div:last-child {
    margin-top: auto;
    padding-top: 12px;
  }

  ${media.tablet} {
    padding: 20px 18px 24px;

    h2 {
      font-size: 22px;
    }
  }
`;

const Close = styled.button`
  ${pressable}
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 2;
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 50%;
  background: ${colors.surface};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px ${colors.shadow};
`;

const Prices = styled.div`
  display: flex;
  align-items: baseline;
  gap: 10px;
`;

const Note = styled.p`
  margin: 0;
  font-size: 13.5px;
  color: ${({ $warn }) => ($warn ? colors.errorStrong : colors.textSecondary)};
`;

const FavSlot = styled.div`
  position: absolute;
  top: 14px;
  left: 14px;
  z-index: 2;

  > button {
    position: static;
  }
`;

/* "Ver detalles" y "Compartir", en una fila debajo del carrito */
const MoreActions = styled.div`
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;

  > div {
    margin: 0 -8px 0 0;
  }
`;

const DetailsLink = styled(Link)`
  ${pressable}
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.text};
  text-decoration: underline;
  text-decoration-color: ${colors.border};
  text-underline-offset: 4px;

  &:hover {
    text-decoration-color: ${colors.text};
  }
`;

const OfferTag = styled(Tag)`
  position: static;
  align-self: flex-start;
  border-radius: ${radius.pill};
`;

export default function ProductQuickView({ product, onClose }) {
  const closeRef = useRef(null);
  useLockBodyScroll(Boolean(product));

  useEffect(() => {
    if (!product) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);

  if (!product) return null;
  const name = displayName(product.name);

  return createPortal(
    <Backdrop onClick={onClose}>
      <Sheet role="dialog" aria-modal="true" aria-label={name} onClick={(e) => e.stopPropagation()}>
        <Close ref={closeRef} type="button" aria-label="Cerrar" onClick={onClose}>
          <X size={20} />
        </Close>

        <ProductGallery product={product} keyboard>
          <FavSlot>
            <FavoriteButton product={product} />
          </FavSlot>
        </ProductGallery>

        <Info>
          {product.onOffer && <OfferTag $tone="offer">-{Math.round(product.discountPercent)}% en oferta</OfferTag>}
          <h2>{name}</h2>
          <Prices>
            <BigPrice $offer={product.onOffer}>{currency(product.finalPrice)}</BigPrice>
            {product.onOffer && <ListPrice>{currency(product.listPrice)}</ListPrice>}
          </Prices>
          {product.onOffer && product.offerEndsAt && (
            <Note>Precio de oferta hasta el {formatDay(new Date(product.offerEndsAt).getTime())}</Note>
          )}
          {product.level === "low" && <Note $warn>Últimas unidades</Note>}

          <dl>
            {product.brandLabel && (
              <>
                <dt>Marca</dt>
                <dd>{product.brandLabel}</dd>
              </>
            )}
            {product.categoryLabel && (
              <>
                <dt>Categoría</dt>
                <dd>{product.categoryLabel}</dd>
              </>
            )}
            {product.productCode && (
              <>
                <dt>Código</dt>
                <dd>{product.productCode}</dd>
              </>
            )}
          </dl>

          <div>
            <CartAction product={product} />
            <MoreActions>
              <DetailsLink to={productPath(product)} onClick={onClose}>
                Ver detalles del producto
              </DetailsLink>
              <ShareActions product={product} compact />
            </MoreActions>
          </div>
        </Info>
      </Sheet>
    </Backdrop>,
    document.body,
  );
}
