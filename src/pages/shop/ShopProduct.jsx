import { useMemo } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Store, Truck } from "lucide-react";

import { Main, Crumbs, SectionHead, TextLink, PrimaryLink } from "../../components/ui/shop/Layout.styles";
import { ProductGrid, BigPrice, ListPrice, Tag } from "../../components/ui/shop/Product.styles";
import { ProductLayout, ProductInfo, ProductFacts, Delivery, Description, FavSlot } from "../../components/ui/shop/ProductPage.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate, { EmptyResults } from "../../components/shop/CatalogGate";
import ProductCard, { CartAction, FavoriteButton } from "../../components/shop/ProductCard";
import ProductGallery from "../../components/shop/ProductGallery";
import ShareActions from "../../components/shop/ShareActions";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { usePageMeta } from "../../hooks/usePageMeta";
import { currency, displayName } from "../../utils/publicStore";
import { formatDay, normalize, productIdFromSlug, productPath, slug, sortProducts } from "../../utils/shopCatalog";

/* ── Página de un producto: /producto/<nombre>-<id> ──
   Todas sus fotos, precio, cómo llega y otros de la misma categoría. Sale
   del catálogo que ya cargó la tienda (no hace otra petición). Si el nombre
   de la URL ya no coincide (se renombró el producto), se corrige solo. */

const RELATED = 4;

/* Muchas descripciones del sistema son el mismo nombre en mayúsculas: esas no se muestran */
const usefulDescription = (product) => {
  const text = product.description?.trim();
  if (!text) return null;
  return normalize(text).replace(/\W+/g, "") === normalize(product.name).replace(/\W+/g, "") ? null : text;
};

function ProductDetail({ product }) {
  const { products, zones, maxKm, location } = useShop();
  const name = displayName(product.name);
  const minFee = zones.length ? Math.min(...zones.map((z) => Number(z.fee))) : null;

  const related = useMemo(() => {
    const same = products.filter((p) => p.id !== product.id && p.level !== "out" && p.category === product.category);
    return sortProducts(same, "vendidos").slice(0, RELATED);
  }, [products, product]);

  const description = usefulDescription(product);

  return (
    <>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <Link to="/tienda">Tienda</Link>
        {product.categoryLabel && (
          <>
            <span aria-hidden="true">/</span>
            <Link to={`/tienda?categoria=${encodeURIComponent(slug(product.category))}`}>{product.categoryLabel}</Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span aria-current="page">{name}</span>
      </Crumbs>

      <ProductLayout>
        <ProductGallery product={product} framed>
          <FavSlot>
            <FavoriteButton product={product} />
          </FavSlot>
        </ProductGallery>

        <ProductInfo>
          {product.onOffer && <Tag $tone="offer">-{Math.round(product.discountPercent)}% en oferta</Tag>}
          <h1>{name}</h1>
          <div data-prices>
            <BigPrice $offer={product.onOffer}>{currency(product.finalPrice)}</BigPrice>
            {product.onOffer && <ListPrice aria-label={`antes ${currency(product.listPrice)}`}>{currency(product.listPrice)}</ListPrice>}
          </div>
          {product.onOffer && product.offerEndsAt && (
            <p>Precio de oferta hasta el {formatDay(new Date(product.offerEndsAt).getTime())}</p>
          )}
          {product.level === "low" && <p data-warn>Últimas unidades</p>}

          <div data-cart>
            <CartAction product={product} />
          </div>
          <ShareActions product={product} />

          <Delivery>
            {minFee != null && (
              <li>
                <Truck size={20} aria-hidden="true" />
                <span>
                  <strong>Envío a domicilio</strong>
                  <small>
                    Desde {currency(minFee)} según la distancia, hasta {maxKm} km
                  </small>
                </span>
              </li>
            )}
            <li>
              <Store size={20} aria-hidden="true" />
              <span>
                <strong>Retiro gratis en tienda</strong>
                <small>{location?.name ? `Sucursal ${location.name}` : "En la sucursal que elijas"}</small>
              </span>
            </li>
          </Delivery>

          <ProductFacts>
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
          </ProductFacts>

          {description && (
            <Description>
              <h2>Descripción</h2>
              <p>{description}</p>
            </Description>
          )}
        </ProductInfo>
      </ProductLayout>

      {related.length > 0 && (
        <>
          <SectionHead>
            <h2>Más de {product.categoryLabel}</h2>
            <TextLink to={`/tienda?categoria=${encodeURIComponent(slug(product.category))}`}>Ver todo</TextLink>
          </SectionHead>
          <ProductGrid>
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ProductGrid>
        </>
      )}
    </>
  );
}

export default function ShopProduct() {
  const { slug: param } = useParams();
  const { products, loading } = useShop();
  const id = productIdFromSlug(param);
  const product = useMemo(() => products.find((p) => p.id === id) || null, [products, id]);
  const name = product ? displayName(product.name) : null;

  useDocumentTitle(name ? `${name} · EcoZona` : "Producto · EcoZona");
  usePageMeta({
    title: name ? `${name} | EcoZona` : undefined,
    description: product
      ? `${name}${product.categoryLabel ? `, ${product.categoryLabel.toLowerCase()}` : ""} a ${currency(product.finalPrice)} en EcoZona. Pide en línea, paga con QR y te lo llevamos en Cochabamba.`
      : undefined,
    path: product ? productPath(product) : undefined,
    jsonLd: product
      ? {
          "@context": "https://schema.org",
          "@type": "Product",
          name,
          sku: product.productCode || undefined,
          brand: product.brandLabel ? { "@type": "Brand", name: product.brandLabel } : undefined,
          category: product.categoryLabel || undefined,
          description: usefulDescription(product) || undefined,
          offers: {
            "@type": "Offer",
            price: Number(product.finalPrice).toFixed(2),
            priceCurrency: "BOB",
            availability: product.level === "out" ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
            url: `${window.location.origin}${productPath(product)}`,
          },
        }
      : null,
  });

  // El nombre de la URL quedó viejo (se renombró): a la URL buena, sin dejar la vieja en el historial
  if (product && param !== productPath(product).slice("/producto/".length)) {
    return <Navigate to={productPath(product)} replace />;
  }

  return (
    <Main>
      <CatalogGate skeleton={4}>
        {product ? (
          <ProductDetail product={product} />
        ) : (
          !loading && (
            <EmptyResults
              title="Este producto ya no está en la tienda"
              text="Puede que se haya agotado o que ya no lo vendamos. Mira los demás productos."
              action={<PrimaryLink to="/tienda">Ir a la tienda</PrimaryLink>}
            />
          )
        )}
      </CatalogGate>
    </Main>
  );
}
