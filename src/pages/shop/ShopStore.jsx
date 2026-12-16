import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";

import { Main, Crumbs, PageHead, PageTitle, PageLead, SortField, SecondaryButton } from "../../components/ui/shop/Layout.styles";
import {
  StoreLayout,
  Results,
  FilterCard,
  FilterBackdrop,
  FilterTitle,
  FilterGroup,
  CheckRow,
  ShowMore,
  PriceInputs,
  ApplyButton,
  ResultsBar,
  ActiveChip,
  MobileFilterButton,
} from "../../components/ui/shop/Store.styles";
import { ProductGrid } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate, { EmptyResults } from "../../components/shop/CatalogGate";
import ProductCard from "../../components/shop/ProductCard";
import Pagination from "../../components/shop/Pagination";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { SORTS, matchesSearch, sortProducts } from "../../utils/shopCatalog";
import { currency } from "../../utils/publicStore";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Tienda (plantilla "Tienda") ──
   Todo el catálogo de la sucursal con filtros. El estado vive en la URL
   (?q, categoria, marca, min, max, stock, oferta, orden, pagina) para que
   se pueda compartir o volver atrás sin perderlo. */

const PAGE_SIZE = 12;
const SHOWN_OPTIONS = 8;
const STORE_SORTS = ["vendidos", "recientes", "precio-asc", "precio-desc", "nombre"];

const listParam = (params, key) => (params.get(key) || "").split(",").filter(Boolean);

function CheckList({ legend, options, selected, onToggle }) {
  const [all, setAll] = useState(false);
  // lo elegido siempre a la vista, aunque esté más abajo de la lista
  const visible = all ? options : options.filter((o, i) => i < SHOWN_OPTIONS || selected.includes(o.slug));
  return (
    <FilterGroup>
      <legend>{legend}</legend>
      {visible.map((o) => (
        <CheckRow key={o.slug}>
          <input type="checkbox" checked={selected.includes(o.slug)} onChange={() => onToggle(o.slug)} />
          <span>{o.label}</span>
          <small>{o.count}</small>
        </CheckRow>
      ))}
      {options.length > SHOWN_OPTIONS && (
        <ShowMore type="button" onClick={() => setAll((v) => !v)}>
          {all ? "Ver menos" : `Ver todas (${options.length})`}
        </ShowMore>
      )}
    </FilterGroup>
  );
}

export default function ShopStore() {
  useDocumentTitle("Tienda · EcoZona");
  const { products, categories, brands } = useShop();
  const [params, setParams] = useSearchParams();

  const q = params.get("q") || "";
  const selCategories = listParam(params, "categoria");
  const selBrands = listParam(params, "marca");
  const min = params.get("min") || "";
  const max = params.get("max") || "";
  const onlyStock = params.get("stock") === "1";
  const onlyOffers = params.get("oferta") === "1";
  const sort = STORE_SORTS.includes(params.get("orden")) ? params.get("orden") : "vendidos";
  const page = Math.max(1, Number(params.get("pagina")) || 1);

  const update = (changes, { keepPage = false } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => {
      if (v == null || v === "" || (Array.isArray(v) && !v.length)) next.delete(k);
      else next.set(k, Array.isArray(v) ? v.join(",") : String(v));
    });
    if (!keepPage) next.delete("pagina");
    setParams(next, { replace: !("pagina" in changes) });
  };

  const toggleIn = (key, list, slug) =>
    update({ [key]: list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug] });

  /* precio: se aplica al salir del campo o con Enter */
  const [minDraft, setMinDraft] = useState(min);
  const [maxDraft, setMaxDraft] = useState(max);
  useEffect(() => setMinDraft(min), [min]);
  useEffect(() => setMaxDraft(max), [max]);
  const commitPrice = () => update({ min: minDraft.replace(/[^\d.]/g, ""), max: maxDraft.replace(/[^\d.]/g, "") });

  const results = useMemo(() => {
    const catSet = new Set(selCategories);
    const brandSet = new Set(selBrands);
    const catSlug = new Map(categories.map((c) => [c.name, c.slug]));
    const brandSlug = new Map(brands.map((b) => [b.name, b.slug]));
    const lo = Number(min) || 0;
    const hi = Number(max) || Infinity;
    const list = products.filter(
      (p) =>
        matchesSearch(p, q) &&
        (!catSet.size || catSet.has(catSlug.get(p.category))) &&
        (!brandSet.size || brandSet.has(brandSlug.get(p.brand))) &&
        p.finalPrice >= lo &&
        p.finalPrice <= hi &&
        (!onlyStock || p.level !== "out") &&
        (!onlyOffers || p.onOffer),
    );
    return sortProducts(list, sort);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, categories, brands, q, params]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const pageItems = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const goToPage = (p) => {
    update({ pagina: p > 1 ? p : null }, { keepPage: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* filtros activos (chips con ×) */
  const active = [
    ...(q ? [{ key: "q", label: `“${q}”`, clear: () => update({ q: null }) }] : []),
    ...selCategories.map((s) => ({
      key: `c-${s}`,
      label: categories.find((c) => c.slug === s)?.label ?? s,
      clear: () => toggleIn("categoria", selCategories, s),
    })),
    ...selBrands.map((s) => ({
      key: `b-${s}`,
      label: brands.find((b) => b.slug === s)?.label ?? s,
      clear: () => toggleIn("marca", selBrands, s),
    })),
    ...(min || max
      ? [
          {
            key: "price",
            label: `${min ? currency(min) : "Bs. 0"} – ${max ? currency(max) : "más"}`,
            clear: () => update({ min: null, max: null }),
          },
        ]
      : []),
    ...(onlyStock ? [{ key: "stock", label: "Solo en stock", clear: () => update({ stock: null }) }] : []),
    ...(onlyOffers ? [{ key: "oferta", label: "En oferta", clear: () => update({ oferta: null }) }] : []),
  ];
  const clearAll = () => setParams(new URLSearchParams(sort !== "vendidos" ? { orden: sort } : {}), { replace: true });

  const [sheetOpen, setSheetOpen] = useState(false);
  useLockBodyScroll(sheetOpen);

  const singleCategory = selCategories.length === 1 && !selBrands.length ? categories.find((c) => c.slug === selCategories[0]) : null;
  const singleBrand = selBrands.length === 1 && !selCategories.length ? brands.find((b) => b.slug === selBrands[0]) : null;
  const title = singleCategory?.label ?? singleBrand?.label ?? (q ? "Resultados" : "Tienda");

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        {title === "Tienda" ? (
          <span aria-current="page">Tienda</span>
        ) : (
          <>
            <Link to="/tienda">Tienda</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{title}</span>
          </>
        )}
      </Crumbs>

      <PageHead>
        <div>
          <PageTitle>{title}</PageTitle>
          <PageLead>
            {results.length} {results.length === 1 ? "producto" : "productos"}
          </PageLead>
        </div>
        <SortField>
          <span>Ordenar por</span>
          <select value={sort} onChange={(e) => update({ orden: e.target.value === "vendidos" ? null : e.target.value })}>
            {STORE_SORTS.map((k) => (
              <option key={k} value={k}>
                {SORTS[k].label}
              </option>
            ))}
          </select>
        </SortField>
      </PageHead>

      <CatalogGate skeleton={6} cols={3}>
        <StoreLayout>
          {sheetOpen && <FilterBackdrop onClick={() => setSheetOpen(false)} />}
          <FilterCard $open={sheetOpen} aria-label="Filtros">
            <FilterTitle>
              <strong>Filtros</strong>
              {active.length > 0 && (
                <button type="button" onClick={clearAll}>
                  Limpiar todo
                </button>
              )}
            </FilterTitle>

            {categories.length > 0 && (
              <CheckList
                legend="Categoría"
                options={categories}
                selected={selCategories}
                onToggle={(s) => toggleIn("categoria", selCategories, s)}
              />
            )}

            <FilterGroup>
              <legend>Precio (Bs.)</legend>
              <PriceInputs
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    commitPrice();
                  }
                }}
              >
                <input
                  inputMode="decimal"
                  placeholder="Mín"
                  aria-label="Precio mínimo"
                  value={minDraft}
                  onChange={(e) => setMinDraft(e.target.value)}
                  onBlur={commitPrice}
                />
                <span aria-hidden="true">–</span>
                <input
                  inputMode="decimal"
                  placeholder="Máx"
                  aria-label="Precio máximo"
                  value={maxDraft}
                  onChange={(e) => setMaxDraft(e.target.value)}
                  onBlur={commitPrice}
                />
              </PriceInputs>
            </FilterGroup>

            {brands.length > 0 && (
              <CheckList
                legend="Marca"
                options={brands}
                selected={selBrands}
                onToggle={(s) => toggleIn("marca", selBrands, s)}
              />
            )}

            <FilterGroup>
              <legend>Disponibilidad</legend>
              <CheckRow>
                <input type="checkbox" checked={onlyStock} onChange={() => update({ stock: onlyStock ? null : 1 })} />
                <span>Solo en stock</span>
              </CheckRow>
              <CheckRow>
                <input type="checkbox" checked={onlyOffers} onChange={() => update({ oferta: onlyOffers ? null : 1 })} />
                <span>En oferta</span>
              </CheckRow>
            </FilterGroup>

            <ApplyButton type="button" onClick={() => setSheetOpen(false)}>
              Ver {results.length} {results.length === 1 ? "resultado" : "resultados"}
            </ApplyButton>
          </FilterCard>

          <Results>
            <ResultsBar $empty={active.length === 0}>
              <MobileFilterButton type="button" onClick={() => setSheetOpen(true)}>
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filtros
                {active.length > 0 && <b>{active.length}</b>}
              </MobileFilterButton>
              {active.length > 0 && <span>Filtros activos:</span>}
              {active.map((f) => (
                <ActiveChip key={f.key} type="button" onClick={f.clear} aria-label={`Quitar filtro ${f.label}`}>
                  {f.label}
                  <X size={14} aria-hidden="true" />
                </ActiveChip>
              ))}
            </ResultsBar>

            {pageItems.length ? (
              <>
                <ProductGrid $cols={3}>
                  {pageItems.map((p) => (
                    <ProductCard key={p.id} product={p} showNew />
                  ))}
                </ProductGrid>
                <Pagination page={current} pages={pages} onChange={goToPage} />
              </>
            ) : (
              <EmptyResults
                text={q ? `Nada coincide con “${q}” y los filtros elegidos.` : "Ningún producto cumple con los filtros elegidos."}
                action={
                  active.length > 0 && (
                    <SecondaryButton type="button" onClick={clearAll}>
                      Quitar filtros
                    </SecondaryButton>
                  )
                }
              />
            )}
          </Results>
        </StoreLayout>
      </CatalogGate>
    </Main>
  );
}
