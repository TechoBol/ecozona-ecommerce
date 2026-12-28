import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ImageIcon } from "lucide-react";

import ScrollRow from "../../components/shop/ScrollRow";
import { Main, Crumbs, PageHead, PageTitle, PageLead, SectionHead, SortField, Chip, MoreButton } from "../../components/ui/shop/Layout.styles";
import { FeaturedNew, FeaturedPhoto, FeaturedInfo, Toolbar } from "../../components/ui/shop/Pages.styles";
import { ProductGrid, PriceRow, BigPrice, ListPrice } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate, { EmptyResults } from "../../components/shop/CatalogGate";
import ProductCard, { CartAction } from "../../components/shop/ProductCard";
import { useImageUrl } from "../../hooks/useImageUrl";
import { NEW_DAYS, SORTS, formatDay, sortProducts } from "../../utils/shopCatalog";
import { currency, displayName } from "../../utils/publicStore";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Nuevos productos (plantilla "Nuevos productos") ──
   Por fecha de alta del producto. Si en los últimos 30 días no llegó nada,
   se muestran igual los más recientes (la página nunca queda vacía). */

const STEP = 12;
const DAY = 86400000;
const NEW_SORTS = ["recientes", "precio-asc", "precio-desc", "nombre"];

function Featured({ product }) {
  const { openViewer } = useShop();
  const { url, onError } = useImageUrl(product.imageUrl);
  const name = displayName(product.name);
  return (
    <FeaturedNew>
      <FeaturedPhoto type="button" aria-label={`Ver ${name}`} onClick={() => openViewer(product.id)}>
        {url ? <img src={url} alt="" loading="lazy" decoding="async" onError={onError} /> : <ImageIcon size={56} strokeWidth={1.2} aria-hidden="true" />}
      </FeaturedPhoto>
      <FeaturedInfo>
        <span>{product.isNew ? "Recién llegado" : "Lo más reciente"}</span>
        <h2>{name}</h2>
        <p>
          {[product.brandLabel, product.categoryLabel].filter(Boolean).join(" / ")}
          {product.createdAtMs ? `${product.brandLabel || product.categoryLabel ? ". " : ""}Llegó el ${formatDay(product.createdAtMs)}` : ""}
        </p>
        <PriceRow>
          <BigPrice $offer={product.onOffer}>{currency(product.finalPrice)}</BigPrice>
          {product.onOffer && <ListPrice>{currency(product.listPrice)}</ListPrice>}
        </PriceRow>
        <div>
          <CartAction product={product} />
        </div>
      </FeaturedInfo>
    </FeaturedNew>
  );
}

export default function ShopNew() {
  useDocumentTitle("Nuevos productos · EcoZona");
  const { products } = useShop();
  const [range, setRange] = useState("todos");
  const [sort, setSort] = useState("recientes");
  const [shown, setShown] = useState(STEP);

  const recent = useMemo(() => {
    const available = products.filter((p) => p.level !== "out" && p.createdAtMs);
    const fresh = available.filter((p) => p.isNew);
    // sin novedades del mes: los 24 más recientes
    return fresh.length ? fresh : sortProducts(available, "recientes").slice(0, 24);
  }, [products]);
  const anyNew = recent.some((p) => p.isNew);
  const featured = useMemo(() => sortProducts(recent, "recientes")[0], [recent]);

  const categories = useMemo(() => {
    const map = new Map();
    recent.forEach((p) => p.category && map.set(p.category, p.categoryLabel));
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1])).slice(0, 6);
  }, [recent]);

  const list = useMemo(() => {
    const now = Date.now();
    const filtered = recent.filter((p) => {
      if (range === "7") return now - p.createdAtMs <= 7 * DAY;
      if (range === "30") return now - p.createdAtMs <= 30 * DAY;
      if (range !== "todos") return p.category === range;
      return true;
    });
    return sortProducts(filtered, sort);
  }, [recent, range, sort]);

  useEffect(() => setShown(STEP), [range, sort]);

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Nuevos productos</span>
      </Crumbs>
      <PageHead>
        <div>
          <PageTitle>Nuevos productos</PageTitle>
          <PageLead>
            {anyNew ? `Lo que llegó a la tienda en los últimos ${NEW_DAYS} días.` : "Lo último que llegó a la tienda."}
          </PageLead>
        </div>
      </PageHead>

      <CatalogGate>
        {!recent.length ? (
          <EmptyResults title="Todavía no hay novedades" text="Cuando lleguen productos nuevos los verás aquí." />
        ) : (
          <>
            {featured && <Featured product={featured} />}

            <SectionHead>
              <h2>Todas las novedades</h2>
            </SectionHead>
            <Toolbar>
              <ScrollRow label="Filtrar novedades">
                <Chip type="button" $active={range === "todos"} onClick={() => setRange("todos")}>
                  Todos
                </Chip>
                {anyNew && (
                  <Chip type="button" $active={range === "7"} onClick={() => setRange("7")}>
                    Últimos 7 días
                  </Chip>
                )}
                {categories.map(([name, label]) => (
                  <Chip key={name} type="button" $active={range === name} onClick={() => setRange(name)}>
                    {label}
                  </Chip>
                ))}
              </ScrollRow>
              <SortField>
                <span>Ordenar por</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  {NEW_SORTS.map((k) => (
                    <option key={k} value={k}>
                      {SORTS[k].label}
                    </option>
                  ))}
                </select>
              </SortField>
            </Toolbar>

            {list.length ? (
              <ProductGrid>
                {list.slice(0, shown).map((p) => (
                  <ProductCard key={p.id} product={p} meta="arrival" showNew />
                ))}
              </ProductGrid>
            ) : (
              <EmptyResults title="Nada llegó en estos días" text="Prueba con otro filtro." />
            )}
            {list.length > shown && (
              <MoreButton type="button" onClick={() => setShown((n) => n + STEP)}>
                Ver más
              </MoreButton>
            )}
          </>
        )}
      </CatalogGate>
    </Main>
  );
}
