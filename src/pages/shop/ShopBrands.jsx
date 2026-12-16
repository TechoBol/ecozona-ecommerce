import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";

import { Main, Crumbs, PageHead, PageTitle, PageLead, SectionHead } from "../../components/ui/shop/Layout.styles";
import { BrandSearch, FeaturedBrands, BrandFeature, Monogram, LetterBar, BrandGrid, BrandTile } from "../../components/ui/shop/Pages.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate, { EmptyResults } from "../../components/shop/CatalogGate";
import { normalize } from "../../utils/shopCatalog";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Marcas (plantilla "Marcas") ──
   Las marcas son las del sistema (Ecocristal, Ecoplast...). Arriba las
   tres con más productos; abajo todas, con filtro por letra. Cada una
   lleva a la tienda filtrada por esa marca. */

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const TONES = ["red", "dark", null];

const initials = (label) =>
  label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const productsLabel = (n) => `${n} ${n === 1 ? "producto" : "productos"}`;
const brandUrl = (b) => `/tienda?marca=${encodeURIComponent(b.slug)}`;

export default function ShopBrands() {
  useDocumentTitle("Marcas · EcoZona");
  const { brands } = useShop();
  const [term, setTerm] = useState("");
  const [letter, setLetter] = useState(null);

  const top = useMemo(() => [...brands].sort((a, b) => b.count - a.count).slice(0, 3), [brands]);
  const letters = useMemo(() => new Set(brands.map((b) => normalize(b.label)[0]?.toUpperCase())), [brands]);

  const list = brands.filter(
    (b) =>
      (!term.trim() || normalize(b.label).includes(normalize(term.trim()))) &&
      (!letter || normalize(b.label)[0]?.toUpperCase() === letter),
  );

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Marcas</span>
      </Crumbs>
      <PageHead>
        <div>
          <PageTitle>Marcas</PageTitle>
          <PageLead>Elige una marca para ver todos sus productos.</PageLead>
        </div>
        <BrandSearch>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            placeholder="Buscar marca"
            aria-label="Buscar marca"
            value={term}
            onChange={(e) => {
              setTerm(e.target.value);
              setLetter(null);
            }}
          />
        </BrandSearch>
      </PageHead>

      <CatalogGate skeleton={3} cols={3}>
        {!brands.length ? (
          <EmptyResults title="Sin marcas por ahora" />
        ) : (
          <>
            {!term && !letter && top.length > 1 && (
              <>
                <SectionHead>
                  <h2>Las más elegidas</h2>
                </SectionHead>
                <FeaturedBrands>
                  {top.map((b, i) => (
                    <BrandFeature key={b.name} to={brandUrl(b)}>
                      <Monogram $tone={TONES[i]}>{initials(b.label)}</Monogram>
                      <strong>{b.label}</strong>
                      {b.categories.length > 0 && <p>{b.categories.join(", ")}</p>}
                      <small>Ver {productsLabel(b.count)}</small>
                    </BrandFeature>
                  ))}
                </FeaturedBrands>
              </>
            )}

            <SectionHead>
              <h2>Todas las marcas</h2>
            </SectionHead>
            <LetterBar role="group" aria-label="Filtrar por letra">
              <button type="button" aria-pressed={!letter} onClick={() => setLetter(null)}>
                Todas
              </button>
              {LETTERS.map((l) => (
                <button
                  key={l}
                  type="button"
                  aria-pressed={letter === l}
                  disabled={!letters.has(l)}
                  onClick={() => {
                    setLetter(letter === l ? null : l);
                    setTerm("");
                  }}
                >
                  {l}
                </button>
              ))}
            </LetterBar>

            {list.length ? (
              <BrandGrid>
                {list.map((b) => (
                  <BrandTile key={b.name} to={brandUrl(b)}>
                    <Monogram $size={48}>{initials(b.label)}</Monogram>
                    <div>
                      <strong>{b.label}</strong>
                      <small>{productsLabel(b.count)}</small>
                    </div>
                  </BrandTile>
                ))}
              </BrandGrid>
            ) : (
              <EmptyResults title="No encontramos esa marca" text="Revisa cómo la escribiste o mira la lista completa." />
            )}
          </>
        )}
      </CatalogGate>
    </Main>
  );
}
