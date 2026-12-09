import React from "react";
import { Search, ShoppingCart, Store, X } from "lucide-react";

import {
  StoreHeader as Bar,
  Brand,
  StoreChip,
  StoreSearch,
  SearchClear,
  HeaderCart,
  CountDot,
} from "../ui/PublicStore.styles";

/* ── Encabezado de la tienda pública ──
   Logo · sucursal · buscador · carrito.
   En el carrito el buscador solo lleva de vuelta al catálogo (onSearchFocus).
   hideMobile: en el carrito móvil se usa la barra "‹ Tu pedido". */

export default function StoreHeader({
  storeName,
  search = "",
  onSearchChange,
  onSearchFocus,
  placeholder = "¿Qué estás buscando?",
  cartCount = 0,
  onCartClick,
  onBrandClick,
  hideMobile = false,
}) {
  const readOnly = !onSearchChange;

  return (
    <Bar $hideMobile={hideMobile}>
      <Brand type="button" onClick={onBrandClick} aria-label="Ir al catálogo">
        <b>Eco</b>Zona
      </Brand>

      {storeName && (
        <StoreChip>
          <Store size={14} aria-hidden="true" />
          {storeName}
        </StoreChip>
      )}

      <StoreSearch>
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          enterKeyHint="search"
          autoComplete="off"
          placeholder={placeholder}
          value={search}
          readOnly={readOnly}
          onFocus={readOnly ? onSearchFocus : undefined}
          onChange={(e) => onSearchChange?.(e.target.value)}
          aria-label="Buscar productos"
        />
        {search && onSearchChange && (
          <SearchClear type="button" aria-label="Limpiar búsqueda" onClick={() => onSearchChange("")}>
            <X size={16} />
          </SearchClear>
        )}
      </StoreSearch>

      <HeaderCart type="button" onClick={onCartClick} aria-label={`Ver pedido (${cartCount})`}>
        <ShoppingCart size={18} />
        {cartCount > 0 && <CountDot>{cartCount}</CountDot>}
      </HeaderCart>
    </Bar>
  );
}
