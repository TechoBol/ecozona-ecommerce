import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import { Main, Crumbs, PageHead, PageTitle, PageLead, EmptyCard, EmptyActions, PrimaryLink, SecondaryButton } from "../../components/ui/shop/Layout.styles";
import { ProductGrid } from "../../components/ui/shop/Product.styles";
import { useShop } from "../../components/shop/ShopContext";
import CatalogGate from "../../components/shop/CatalogGate";
import ProductCard from "../../components/shop/ProductCard";
import { useShopAuthStore } from "../../components/store/shopAuthStore";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Favoritos ──
   Con sesión se guardan en la cuenta; sin sesión, en este navegador. */

export default function ShopFavorites() {
  useDocumentTitle("Favoritos · EcoZona");
  const { favoriteIds, productById } = useShop();
  const token = useShopAuthStore((s) => s.token);
  const openLogin = useShopAuthStore((s) => s.openLogin);

  // en el orden en que se guardaron (lo último primero); los que esta
  // sucursal no tiene no se muestran
  const list = useMemo(() => favoriteIds.map((id) => productById.get(id)).filter(Boolean), [favoriteIds, productById]);
  const missing = favoriteIds.length - list.length;

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Favoritos</span>
      </Crumbs>
      <PageHead>
        <div>
          <PageTitle>Favoritos</PageTitle>
          <PageLead>
            {token ? "Guardados en tu cuenta." : "Guardados en este dispositivo. Ingresa para tenerlos en tu cuenta."}
            {missing > 0 && ` ${missing} no ${missing === 1 ? "está disponible" : "están disponibles"} en esta sucursal.`}
          </PageLead>
        </div>
      </PageHead>

      <CatalogGate>
        {list.length ? (
          <ProductGrid>
            {list.map((p) => (
              <ProductCard key={p.id} product={p} showNew />
            ))}
          </ProductGrid>
        ) : (
          <EmptyCard>
            <span>
              <Heart size={34} aria-hidden="true" />
            </span>
            <h2>Aún no guardaste favoritos</h2>
            <p>Toca el corazón de un producto para guardarlo aquí y encontrarlo rápido.</p>
            <EmptyActions>
              <PrimaryLink to="/tienda">Ir a la tienda</PrimaryLink>
              {!token && (
                <SecondaryButton type="button" onClick={() => openLogin("/favoritos")}>
                  Ingresar
                </SecondaryButton>
              )}
            </EmptyActions>
          </EmptyCard>
        )}
      </CatalogGate>
    </Main>
  );
}
