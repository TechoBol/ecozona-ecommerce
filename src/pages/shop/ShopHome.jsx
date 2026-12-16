import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, QrCode, Store, Truck } from "lucide-react";

import ScrollRow from "../../components/shop/ScrollRow";
import { Main, SectionHead, TextLink, SoftChip, PrimaryLink, SecondaryLink, SecondaryButton } from "../../components/ui/shop/Layout.styles";
import { Hero, HeroCopy, HeroActions, HeroArt, HeroTile, HeroRings, Perks, OfferStrip } from "../../components/ui/shop/Home.styles";
import { ProductGrid } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate from "../../components/shop/CatalogGate";
import ProductCard from "../../components/shop/ProductCard";
import DeliveryRings from "../../components/public/DeliveryRings";
import { useImageUrl } from "../../hooks/useImageUrl";
import { sortProducts } from "../../utils/shopCatalog";
import { currency } from "../../utils/publicStore";

/* ── Portada (plantilla "Inicio") ── */

/* Una foto del hero: avisa si cargó para armar el mosaico solo con fotos
   reales (muchas fotos del sistema todavía no existen) */
function HeroPhoto({ product, visible, onLoad }) {
  const { url, onError } = useImageUrl(product.imageUrl);
  if (!url) return null;
  return (
    <HeroTile $hidden={!visible} $tall={visible === "tall"}>
      <img src={url} alt="" onLoad={() => onLoad(product.id)} onError={onError} />
    </HeroTile>
  );
}

function HeroMosaic({ products, zones }) {
  const candidates = useMemo(() => products.filter((p) => p.imageUrl && p.level !== "out").slice(0, 12), [products]);
  const [loaded, setLoaded] = useState([]);
  const shown = loaded.slice(0, 3);

  return (
    <HeroArt aria-hidden="true">
      {candidates.map((p) => {
        const pos = shown.indexOf(p.id);
        return (
          <HeroPhoto
            key={p.id}
            product={p}
            // el mosaico se muestra recién con 3 fotos; antes, los anillos
            visible={pos === -1 || shown.length < 3 ? false : pos === 0 ? "tall" : true}
            onLoad={(id) => setLoaded((list) => (list.includes(id) ? list : [...list, id]))}
          />
        );
      })}
      {shown.length < 3 && (
        <HeroRings>
          <DeliveryRings zones={zones} />
          {zones.length > 0 && (
            <p>
              {zones.map((z) => (
                <span key={z.upToKm}>
                  {z.upToKm} km · {currency(z.fee)}
                </span>
              ))}
            </p>
          )}
        </HeroRings>
      )}
    </HeroArt>
  );
}

export default function ShopHome() {
  const { products, categories, offers, zones, maxKm, location, locations, openPicker } = useShop();

  const bestSellers = useMemo(
    () => sortProducts(products.filter((p) => p.level !== "out"), "vendidos").slice(0, 8),
    [products],
  );
  const topCategories = useMemo(
    () => [...categories].sort((a, b) => b.count - a.count).slice(0, 10),
    [categories],
  );
  // las más vendidas primero (las fotos que más se reconocen)
  const heroProducts = useMemo(() => sortProducts(products, "vendidos"), [products]);
  const featured = offers[0];
  const minFee = zones.length ? Math.min(...zones.map((z) => Number(z.fee))) : null;

  return (
    <Main>
      <Hero>
        <HeroCopy>
          <h1>
            Todo para tu casa,
            <span>hasta tu puerta</span>
          </h1>
          <p>Vajilla, cristalería, plásticos y más. Pides aquí, pagas con QR y te lo llevamos.</p>
          <HeroActions>
            <PrimaryLink to="/tienda">
              Ver productos <ArrowRight size={18} aria-hidden="true" />
            </PrimaryLink>
            {offers.length > 0 ? (
              <SecondaryLink to="/ofertas">Ver ofertas</SecondaryLink>
            ) : (
              locations.length > 1 && (
                <SecondaryButton type="button" onClick={openPicker}>
                  Cambiar sucursal
                </SecondaryButton>
              )
            )}
          </HeroActions>
        </HeroCopy>
        <HeroMosaic products={heroProducts} zones={zones} />
      </Hero>

      <Perks>
        <li>
          <span>
            <Truck size={20} aria-hidden="true" />
          </span>
          <div>
            <strong>{maxKm ? `Envío hasta ${maxKm} km` : "Envío a domicilio"}</strong>
            <small>{minFee != null ? `Desde ${currency(minFee)}, según la distancia` : "A domicilio en tu zona"}</small>
          </div>
        </li>
        <li>
          <span>
            <Store size={20} aria-hidden="true" />
          </span>
          <div>
            <strong>Retiro gratis en tienda</strong>
            <small>{location ? `En ${location.name}` : "Recoge cuando quieras"}</small>
          </div>
        </li>
        <li>
          <span>
            <QrCode size={20} aria-hidden="true" />
          </span>
          <div>
            <strong>Pago con QR</strong>
            <small>Desde la app de tu banco</small>
          </div>
        </li>
      </Perks>

      {featured && (
        <OfferStrip as={Link} to="/ofertas">
          <span>
            <strong>{featured.title}</strong>
            <small>
              Hasta {Math.round(featured.discountPercent)}% de descuento en {featured.productIds.length}{" "}
              {featured.productIds.length === 1 ? "producto" : "productos"}
            </small>
          </span>
          <b>Ver ofertas</b>
        </OfferStrip>
      )}

      <CatalogGate>
        {topCategories.length > 0 && (
          <>
            <SectionHead>
              <h2>Compra por categoría</h2>
            </SectionHead>
            <ScrollRow label="Categorías">
              {topCategories.map((c) => (
                <SoftChip key={c.name} to={`/tienda?categoria=${encodeURIComponent(c.slug)}`}>
                  {c.label}
                </SoftChip>
              ))}
            </ScrollRow>
          </>
        )}

        {bestSellers.length > 0 && (
          <>
            <SectionHead>
              <h2>Más vendidos</h2>
              <TextLink to="/tienda?orden=vendidos">
                Ver todo <ArrowRight size={16} aria-hidden="true" />
              </TextLink>
            </SectionHead>
            <ProductGrid>
              {bestSellers.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </ProductGrid>
          </>
        )}
      </CatalogGate>
    </Main>
  );
}
