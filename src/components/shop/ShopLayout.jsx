import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link, Outlet, useLocation, useNavigate, useNavigationType, useSearchParams } from "react-router-dom";
import { SOCIALS } from "./SocialIcons";
import useSWR, { mutate } from "swr";
import { ChevronDown, Heart, Menu, Moon, Search, ShoppingCart, Sun, X } from "lucide-react";
import { applyColorMode, useColorMode } from "../../utils/colorMode";

import {
  Page,
  HeaderBar,
  HeaderRow,
  Wordmark,
  SearchForm,
  SearchClear,
  SearchSubmit,
  DeliverTo,
  HeaderIcons,
  IconLink,
  IconButton,
  IconBadge,
  NavRow,
  NavLinks,
  CategoriesButton,
  NavLink,
  CategoryPanel,
  CategoryGroup,
  CategoryItem,
  Footer,
  FooterSocial,
  CartBar,
} from "../ui/shop/Layout.styles";
import { ShopContext } from "./ShopContext";
import ProductQuickView from "./ProductQuickView";
import ProfileMenu from "../public/ProfileMenu";
import LocationPicker from "../public/LocationPicker";
import { useShopLocation } from "../../hooks/useShopLocation";
import { getShopConfig, getShopOffers, getShopProducts } from "../../services/shopService";
import { useShopCartStore, cartUnits, cartTotal } from "../store/shopCartStore";
import { useShopFavoritesStore } from "../store/shopFavoritesStore";
import { useShopAuthStore } from "../store/shopAuthStore";
import { notificationToast } from "../../services/toasts";
import { currency, unitsLabel } from "../../utils/publicStore";
import { buildBrands, buildCategories, enrichProducts } from "../../utils/shopCatalog";

/* ── Tienda en línea: marco común ──
   Encabezado (buscador, sucursal, cuenta, favoritos, carrito), navegación,
   pie y todo lo que comparten las páginas (catálogo de la sucursal,
   ofertas, carrito, favoritos, vista rápida). */

const NAV = [
  { to: "/", label: "Inicio", end: true },
  { to: "/tienda", label: "Tienda" },
  { to: "/ofertas", label: "Ofertas" },
  { to: "/nuevos", label: "Nuevos productos" },
  { to: "/marcas", label: "Marcas" },
];

/* El buscador del encabezado: en /tienda filtra en vivo (?q=), en las
   demás páginas lleva a /tienda con lo buscado */
function HeaderSearch() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params, setParams] = useSearchParams();
  const onStore = pathname === "/tienda";
  const [value, setValue] = useState(onStore ? params.get("q") || "" : "");

  useEffect(() => {
    if (onStore) setValue(params.get("q") || "");
  }, [onStore, params]);

  const apply = (text) => {
    const next = new URLSearchParams(onStore ? params : undefined);
    if (text.trim()) next.set("q", text.trim());
    else next.delete("q");
    next.delete("pagina");
    if (onStore) setParams(next, { replace: true });
    else navigate(`/tienda?${next.toString()}`);
  };

  return (
    <SearchForm
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        apply(value);
        e.currentTarget.querySelector("input")?.blur();
      }}
    >
      <input
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        placeholder="Busca vajilla, vasos, ollas…"
        aria-label="Buscar productos"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (onStore) apply(e.target.value);
        }}
      />
      {value && (
        <SearchClear
          type="button"
          aria-label="Limpiar búsqueda"
          onClick={() => {
            setValue("");
            if (onStore) apply("");
          }}
        >
          <X size={16} />
        </SearchClear>
      )}
      <SearchSubmit type="submit" aria-label="Buscar">
        <Search size={20} />
      </SearchSubmit>
    </SearchForm>
  );
}

function CategoryMenu({ categories, brands, onPick, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const onDown = (e) => {
      if (!ref.current?.contains(e.target) && !e.target.closest("[data-categories-toggle]")) onClose();
    };
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // categorías agrupadas por marca (como están en el sistema)
  const groups = brands
    .map((b) => ({ brand: b, items: categories.filter((c) => c.brand === b.name) }))
    .filter((g) => g.items.length);
  const loose = categories.filter((c) => !c.brand);

  return (
    <CategoryPanel ref={ref} role="menu" aria-label="Categorías">
      {groups.map(({ brand, items }) => (
        <CategoryGroup key={brand.name}>
          <strong>{brand.label}</strong>
          {items.map((c) => (
            <CategoryItem key={c.name} type="button" role="menuitem" onClick={() => onPick(c)}>
              {c.label}
              <small>{c.count}</small>
            </CategoryItem>
          ))}
        </CategoryGroup>
      ))}
      {loose.length > 0 && (
        <CategoryGroup>
          <strong>Otras</strong>
          {loose.map((c) => (
            <CategoryItem key={c.name} type="button" role="menuitem" onClick={() => onPick(c)}>
              {c.label}
              <small>{c.count}</small>
            </CategoryItem>
          ))}
        </CategoryGroup>
      )}
    </CategoryPanel>
  );
}

export default function ShopLayout() {
  // modo claro / oscuro (ver utils/colorMode)
  const { mode: colorMode, toggle: toggleColorMode } = useColorMode();
  useEffect(() => {
    applyColorMode(colorMode);
  }, [colorMode]);

  const navigate = useNavigate();
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  /* Al pasar a otra página (Ayuda → Términos, Inicio → Ofertas…) la vista
     empieza arriba. No en "atrás/adelante" (POP), donde el navegador
     devuelve la posición anterior, ni con #ancla. Solo depende de la ruta:
     los filtros de /tienda van en ?query y no deben mover la vista. */
  useLayoutEffect(() => {
    if (navigationType === "POP" || window.location.hash) return;
    window.scrollTo(0, 0);
  }, [pathname, navigationType]);

  /* ── Sucursal ── */
  const {
    location,
    locations,
    loadingLocations,
    locationsError,
    userCoords,
    locating,
    pickerOpen,
    openPicker,
    closePicker,
    selectLocation,
    locateNearest,
  } = useShopLocation();

  /* ── Catálogo, ofertas y tarifas (se actualizan por socket, ver App) ── */
  const {
    data: rawProducts,
    isLoading: productsLoading,
    error: productsError,
    mutate: reloadProducts,
  } = useSWR(location ? ["shop-products", location.id] : null, ([, id]) => getShopProducts(id), {
    // al volver a la pestaña se revisa stock y precios (como mucho cada 30 s)
    revalidateOnFocus: true,
    focusThrottleInterval: 30000,
    dedupingInterval: 30000,
  });
  const { data: offers = [] } = useSWR("shop-offers", getShopOffers, { revalidateOnFocus: true });
  const { data: shopConfig } = useSWR("shop-config", getShopConfig, { revalidateOnFocus: true });

  /* Cuando vence la primera oferta en pantalla se recargan precios. El
     servidor ya avisa por socket ("offersUpdated"); esto es el respaldo si el
     socket estaba desconectado en ese momento. */
  const nextOfferEnd = useMemo(() => {
    const times = [...(rawProducts ?? []).map((p) => p.offerEndsAt), ...offers.map((o) => o.endsAt)]
      .filter(Boolean)
      .map((d) => new Date(d).getTime())
      .filter((t) => t > Date.now());
    return times.length ? Math.min(...times) : null;
  }, [rawProducts, offers]);
  useEffect(() => {
    if (!nextOfferEnd) return;
    const wait = Math.min(nextOfferEnd - Date.now() + 1500, 2 ** 31 - 1);
    const id = setTimeout(() => {
      mutate("shop-offers");
      mutate((key) => Array.isArray(key) && key[0] === "shop-products");
    }, Math.max(wait, 0));
    return () => clearTimeout(id);
  }, [nextOfferEnd]);

  const products = useMemo(() => enrichProducts(rawProducts ?? []), [rawProducts]);
  const categories = useMemo(() => buildCategories(products), [products]);
  const brands = useMemo(() => buildBrands(products), [products]);
  const productById = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);

  /* ── Carrito ── */
  const items = useShopCartStore((s) => s.items);
  const add = useShopCartStore((s) => s.add);
  const inc = useShopCartStore((s) => s.increase);
  const decrease = useShopCartStore((s) => s.decrease);
  const bindLocation = useShopCartStore((s) => s.bindLocation);
  const syncWithCatalog = useShopCartStore((s) => s.syncWithCatalog);

  useEffect(() => {
    if (location?.id) bindLocation(location.id);
  }, [location?.id, bindLocation]);

  // precios y stock al día; en el carrito los avisos se ven en la página
  const onCartPage = pathname === "/cart" || pathname === "/checkout";
  useEffect(() => {
    if (!rawProducts?.length) return;
    const changed = syncWithCatalog(rawProducts);
    if (changed && !onCartPage) notificationToast("Revisamos tu carrito: hay cambios de precio o disponibilidad");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawProducts, syncWithCatalog]);

  const qtyById = useMemo(
    () => Object.fromEntries(items.filter((i) => !i.soldOut).map((i) => [i.id, i.quantity])),
    [items]
  );
  const units = cartUnits(items);
  const total = cartTotal(items);

  const addToCart = useCallback(
    (product) => {
      if (!add(product)) notificationToast("Este producto está agotado");
    },
    [add]
  );
  const increase = useCallback(
    (product) => {
      if (!inc(product.id)) notificationToast("No hay más unidades disponibles de este producto");
    },
    [inc]
  );

  /* ── Favoritos (con sesión, en la cuenta) ── */
  const favoriteIds = useShopFavoritesStore((s) => s.ids);
  const toggleFavorite = useShopFavoritesStore((s) => s.toggle);
  const syncedAccountId = useShopFavoritesStore((s) => s.syncedAccountId);
  const token = useShopAuthStore((s) => s.token);
  const accountId = useShopAuthStore((s) => s.account?.id);

  useEffect(() => {
    const favs = useShopFavoritesStore.getState();
    if (token && accountId && syncedAccountId !== accountId) favs.syncWithAccount(accountId);
    if (!token && syncedAccountId) favs.resetAfterLogout();
  }, [token, accountId, syncedAccountId]);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  /* ── Vista rápida ── */
  const [viewerId, setViewerId] = useState(null);
  const closeViewer = useCallback(() => setViewerId(null), []);
  const viewerProduct = viewerId != null ? productById.get(viewerId) : null;

  /* ── Menú de categorías ── */
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const goToCategory = (c) => {
    setMenuOpen(false);
    navigate(`/tienda?categoria=${encodeURIComponent(c.slug)}`);
  };

  const zones = shopConfig?.deliveryZones ?? [];
  const maxKm = zones.length ? Math.max(...zones.map((z) => Number(z.upToKm))) : null;

  const value = {
    location,
    locations,
    openPicker,
    loading: loadingLocations || (!location && locating) || Boolean(location && productsLoading),
    failed: Boolean(locationsError || productsError),
    noStores: !loadingLocations && !locations.length,
    products,
    productById,
    reloadProducts,
    categories,
    brands,
    offers,
    shopConfig,
    zones,
    maxKm,
    qtyOf: (id) => qtyById[id] || 0,
    addToCart,
    increase,
    decrease,
    isFavorite: (id) => favoriteSet.has(id),
    favoriteIds,
    toggleFavorite,
    openViewer: setViewerId,
  };

  const showCartBar = units > 0 && !onCartPage;

  return (
    <ShopContext.Provider value={value}>
      <Page $withBar={showCartBar}>
        <HeaderBar>
          <HeaderRow>
            <Wordmark to="/" aria-label="EcoZona, inicio">
              Eco<span>Zona</span>
            </Wordmark>

            <HeaderSearch />

            <DeliverTo
              type="button"
              onClick={locations.length > 1 ? openPicker : undefined}
              disabled={locations.length <= 1}
              aria-label={location ? `Sucursal: ${location.name}. Cambiar` : "Elegir sucursal"}
            >
              <small>Tu sucursal</small>
              <strong>
                {location?.name || "Elige tu sucursal"}
                {locations.length > 1 && <ChevronDown size={14} aria-hidden="true" />}
              </strong>
            </DeliverTo>

            <HeaderIcons>
              <IconButton
                type="button"
                onClick={toggleColorMode}
                aria-label={colorMode === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
                title={colorMode === "dark" ? "Modo claro" : "Modo oscuro"}
              >
                {colorMode === "dark" ? <Sun size={22} strokeWidth={1.8} /> : <Moon size={22} strokeWidth={1.8} />}
              </IconButton>
              <ProfileMenu iconOnly />
              <IconLink to="/favoritos" aria-label={`Favoritos (${favoriteIds.length})`} title="Favoritos">
                <Heart size={22} strokeWidth={1.8} />
                {favoriteIds.length > 0 && <IconBadge>{favoriteIds.length}</IconBadge>}
              </IconLink>
              <IconLink to="/cart" aria-label={`Carrito (${units})`} title="Carrito">
                <ShoppingCart size={22} strokeWidth={1.8} />
                {units > 0 && <IconBadge>{units}</IconBadge>}
              </IconLink>
            </HeaderIcons>
          </HeaderRow>

          <NavRow aria-label="Secciones de la tienda">
            <CategoriesButton
              type="button"
              data-categories-toggle
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((v) => !v)}
              disabled={!categories.length}
            >
              <Menu size={18} aria-hidden="true" />
              Categorías
            </CategoriesButton>
            <NavLinks>
              {NAV.map((item) => (
                <NavLink key={item.to} to={item.to} end={item.end}>
                  {item.label}
                </NavLink>
              ))}
            </NavLinks>
            {menuOpen && (
              <CategoryMenu categories={categories} brands={brands} onPick={goToCategory} onClose={closeMenu} />
            )}
          </NavRow>
        </HeaderBar>

        <Outlet />

        <Footer>
          <div>
            <span>© {new Date().getFullYear()} Todos los derechos reservados Ecozona </span>
            {SOCIALS.length > 0 && (
              <FooterSocial aria-label="Redes sociales">
                <span>Síguenos</span>
                {SOCIALS.map(({ key, label, url, Icon }) => (
                  <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={`EcoZona en ${label}`}>
                    <Icon size={18} />
                  </a>
                ))}
              </FooterSocial>
            )}
            <nav aria-label="Contacto e información legal">
              <Link to="/contacto">Contacto y ayuda</Link>
              <span>|</span>
              <Link to="/terminos">Términos y condiciones</Link>
              <span>|</span>
              <Link to="/privacidad">Política de privacidad</Link>
            </nav>
          </div>
        </Footer>

        {showCartBar && (
          <CartBar to="/cart">
            <ShoppingCart size={20} aria-hidden="true" />
            <span>
              <small>{unitsLabel(units)}</small>
              <strong>{currency(total)}</strong>
            </span>
            <b>Ver carrito</b>
          </CartBar>
        )}

        <ProductQuickView product={viewerProduct} onClose={closeViewer} />

        <LocationPicker
          open={pickerOpen}
          locations={locations}
          selectedId={location?.id}
          userCoords={userCoords}
          locating={locating}
          onLocate={locateNearest}
          onSelect={(l) => selectLocation(l, true)}
          onClose={closePicker}
          canClose={Boolean(location)}
        />
      </Page>
    </ShopContext.Provider>
  );
}
