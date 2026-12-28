import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import ScrollRow from "../../components/shop/ScrollRow";
import { Main, Crumbs, PageHead, PageTitle, PageLead, SectionHead, SortField, Chip, MoreButton, PrimaryLink } from "../../components/ui/shop/Layout.styles";
import { OfferBanners, SideBanners, FeaturedOffer, OfferPhoto, Countdown, OfferCta, SideOffer, Toolbar } from "../../components/ui/shop/Pages.styles";
import { ProductGrid } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate, { EmptyResults } from "../../components/shop/CatalogGate";
import ProductCard from "../../components/shop/ProductCard";
import { useImageUrl } from "../../hooks/useImageUrl";
import { SORTS, sortProducts } from "../../utils/shopCatalog";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Ofertas (plantilla "Ofertas") ──
   Las ofertas se cargan en el sistema interno (Ofertas). Arriba la
   destacada con cuenta regresiva y dos más; abajo todos los productos con
   descuento. Tocar una oferta filtra la lista a sus productos. */

const STEP = 12;
const OFFER_SORTS = ["descuento", "precio-asc", "precio-desc", "vendidos"];

const useNow = (everyMs) => {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(t);
  }, [everyMs]);
  return now;
};

function TimeLeft({ endsAt }) {
  const now = useNow(1000);
  const left = Math.max(0, new Date(endsAt).getTime() - now);
  const d = Math.floor(left / 86400000);
  const h = Math.floor(left / 3600000) % 24;
  const m = Math.floor(left / 60000) % 60;
  const s = Math.floor(left / 1000) % 60;
  const parts = d > 0 ? [[d, "días"], [h, "horas"], [m, "min"]] : [[h, "horas"], [m, "min"], [s, "seg"]];
  return (
    <Countdown aria-label={`Termina en ${d ? `${d} días, ` : ""}${h} horas y ${m} minutos`}>
      <span>Termina en</span>
      {parts.map(([v, label]) => (
        <b key={label} aria-hidden="true">
          {String(v).padStart(2, "0")}
          <small>{label}</small>
        </b>
      ))}
    </Countdown>
  );
}

function FeaturedBanner({ offer, count, onPick }) {
  const { url, onError } = useImageUrl(offer.imageUrl);
  return (
    <FeaturedOffer $withPhoto={Boolean(url)}>
      <div>
        <h2>{offer.title}</h2>
        <p>{offer.description || `Hasta ${Math.round(offer.discountPercent)}% de descuento en ${countLabel(count)}.`}</p>
        <TimeLeft endsAt={offer.endsAt} />
        <OfferCta type="button" onClick={onPick}>
          Ver productos
        </OfferCta>
      </div>
      {url && (
        <OfferPhoto>
          <img src={url} alt="" loading="lazy" decoding="async" onError={onError} />
        </OfferPhoto>
      )}
    </FeaturedOffer>
  );
}

const countLabel = (n) => `${n} ${n === 1 ? "producto" : "productos"}`;

export default function ShopOffers() {
  useDocumentTitle("Ofertas · EcoZona");
  const { products, offers } = useShop();
  const [offerId, setOfferId] = useState(null);
  const [category, setCategory] = useState(null);
  const [sort, setSort] = useState("descuento");
  const [shown, setShown] = useState(STEP);
  const listRef = useRef(null);

  const onOffer = useMemo(() => products.filter((p) => p.onOffer), [products]);
  // productos de cada oferta (los que esta sucursal tiene)
  const offerCounts = useMemo(() => {
    const ids = new Set(onOffer.map((p) => p.id));
    return new Map(offers.map((o) => [o.id, o.productIds.filter((id) => ids.has(id)).length]));
  }, [offers, onOffer]);
  const visibleOffers = offers.filter((o) => offerCounts.get(o.id));
  const featured = visibleOffers.find((o) => o.featured) ?? visibleOffers[0];
  const others = visibleOffers.filter((o) => o !== featured).slice(0, 2);
  const selected = offers.find((o) => o.id === offerId);

  const base = useMemo(() => {
    if (!selected) return onOffer;
    const ids = new Set(selected.productIds);
    return onOffer.filter((p) => ids.has(p.id));
  }, [onOffer, selected]);

  const categories = useMemo(() => {
    const map = new Map();
    base.forEach((p) => p.category && map.set(p.category, p.categoryLabel));
    return [...map.entries()].sort((a, b) => a[1].localeCompare(b[1]));
  }, [base]);

  const list = useMemo(
    () => sortProducts(category ? base.filter((p) => p.category === category) : base, sort),
    [base, category, sort],
  );

  useEffect(() => setShown(STEP), [offerId, category, sort]);

  const pickOffer = (id) => {
    setOfferId(id);
    setCategory(null);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Ofertas</span>
      </Crumbs>
      <PageHead>
        <div>
          <PageTitle>Ofertas</PageTitle>
          <PageLead>Precios rebajados por tiempo limitado. El descuento ya está aplicado.</PageLead>
        </div>
      </PageHead>

      <CatalogGate>
        {!onOffer.length ? (
          <EmptyResults
            title="Por ahora no hay ofertas"
            text="Vuelve pronto: aquí aparecen los descuentos apenas empiezan."
            action={<PrimaryLink to="/tienda">Ir a la tienda</PrimaryLink>}
          />
        ) : (
          <>
            {featured && (
              <OfferBanners>
                <FeaturedBanner offer={featured} count={offerCounts.get(featured.id)} onPick={() => pickOffer(featured.id)} />
                {others.length > 0 && (
                  <SideBanners>
                    {others.map((o, i) => (
                      <SideOffer key={o.id} type="button" $dark={i === 1} onClick={() => pickOffer(o.id)}>
                        <em>-{Math.round(o.discountPercent)}%</em>
                        <strong>{o.title}</strong>
                        <small>{countLabel(offerCounts.get(o.id))}</small>
                      </SideOffer>
                    ))}
                  </SideBanners>
                )}
              </OfferBanners>
            )}

            <div ref={listRef} style={{ scrollMarginTop: 16 }} />
            <SectionHead>
              <h2>{selected ? selected.title : "Productos en oferta"}</h2>
              <PageLead as="span">{countLabel(list.length)}</PageLead>
            </SectionHead>
            <Toolbar>
              <ScrollRow label="Filtrar ofertas">
                {visibleOffers.length > 1 && (
                  <Chip type="button" $active={!offerId} onClick={() => setOfferId(null)}>
                    Todas las ofertas
                  </Chip>
                )}
                {visibleOffers.length > 1 &&
                  visibleOffers.map((o) => (
                    <Chip key={o.id} type="button" $active={offerId === o.id} onClick={() => setOfferId(o.id)}>
                      {o.title}
                    </Chip>
                  ))}
                {visibleOffers.length <= 1 && (
                  <Chip type="button" $active={!category} onClick={() => setCategory(null)}>
                    Todas
                  </Chip>
                )}
                {categories.map(([name, label]) => (
                  <Chip key={name} type="button" $active={category === name} onClick={() => setCategory(category === name ? null : name)}>
                    {label}
                  </Chip>
                ))}
              </ScrollRow>
              <SortField>
                <span>Ordenar por</span>
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  {OFFER_SORTS.map((k) => (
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
                  <ProductCard key={p.id} product={p} meta="offer" />
                ))}
              </ProductGrid>
            ) : (
              <EmptyResults title="Sin productos en esta categoría" />
            )}
            {list.length > shown && (
              <MoreButton type="button" onClick={() => setShown((n) => n + STEP)}>
                Ver más ofertas
              </MoreButton>
            )}
          </>
        )}
      </CatalogGate>
    </Main>
  );
}
