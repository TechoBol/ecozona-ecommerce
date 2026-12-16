import { PackageSearch, Store, WifiOff } from "lucide-react";
import { useShop } from "./ShopContext";
import { EmptyCard, PrimaryButton } from "../ui/shop/Layout.styles";
import { ProductGrid, Skeleton } from "../ui/shop/Product.styles";

/* ── Estados del catálogo ──
   Mientras carga: tarjetas vacías. Sin conexión, sin sucursales o sin
   sucursal elegida: un mensaje con qué hacer. Si todo está bien, children. */

export function SkeletonGrid({ count = 8, cols }) {
  return (
    <ProductGrid $cols={cols} aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} />
      ))}
    </ProductGrid>
  );
}

export function EmptyResults({ title = "No encontramos productos", text, action }) {
  return (
    <EmptyCard>
      <span>
        <PackageSearch size={34} aria-hidden="true" />
      </span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
      {action}
    </EmptyCard>
  );
}

export default function CatalogGate({ children, skeleton = 8, cols }) {
  const { loading, failed, noStores, location, openPicker } = useShop();

  if (failed) {
    return (
      <EmptyCard>
        <span>
          <WifiOff size={34} aria-hidden="true" />
        </span>
        <h2>No pudimos cargar la tienda</h2>
        <p>Revisa tu conexión e inténtalo de nuevo.</p>
        <PrimaryButton type="button" onClick={() => window.location.reload()}>
          Reintentar
        </PrimaryButton>
      </EmptyCard>
    );
  }
  if (noStores) {
    return (
      <EmptyCard>
        <span>
          <Store size={34} aria-hidden="true" />
        </span>
        <h2>Tienda no disponible</h2>
        <p>Por ahora no hay sucursales habilitadas para compras en línea.</p>
      </EmptyCard>
    );
  }
  if (loading) return <SkeletonGrid count={skeleton} cols={cols} />;
  if (!location) {
    return (
      <EmptyCard>
        <span>
          <Store size={34} aria-hidden="true" />
        </span>
        <h2>Elige una sucursal</h2>
        <p>Así te mostramos lo que hay disponible cerca de ti.</p>
        <PrimaryButton type="button" onClick={openPicker}>
          Elegir sucursal
        </PrimaryButton>
      </EmptyCard>
    );
  }
  return children;
}
