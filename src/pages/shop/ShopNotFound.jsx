import { Link, useLocation } from "react-router-dom";
import { SearchX } from "lucide-react";
import {
  Main,
  Crumbs,
  EmptyCard,
  EmptyActions,
  PrimaryLink,
  SecondaryLink,
} from "../../components/ui/shop/Layout.styles";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

/* ── Página no encontrada (404) ──
   Antes una dirección que no existe mandaba al inicio sin avisar. Ahora se
   dice qué pasó y se ofrecen los caminos más útiles. */

export default function ShopNotFound() {
  useDocumentTitle("Página no encontrada · EcoZona");
  const { pathname } = useLocation();

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Página no encontrada</span>
      </Crumbs>

      <EmptyCard>
        <span>
          <SearchX size={34} aria-hidden="true" />
        </span>
        <h1>No encontramos esta página</h1>
        <p>
          La dirección <b>{pathname}</b> no existe o cambió. Puede que el enlace esté incompleto: busca lo que
          necesitas en la tienda o mira las ofertas de hoy.
        </p>
        <EmptyActions>
          <PrimaryLink to="/tienda">Ir a la tienda</PrimaryLink>
          <SecondaryLink to="/ofertas">Ver ofertas</SecondaryLink>
          <SecondaryLink to="/contacto">Contacto y ayuda</SecondaryLink>
        </EmptyActions>
      </EmptyCard>
    </Main>
  );
}
