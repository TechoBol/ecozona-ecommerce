import { useState } from "react";
import {
  ArrowRight,
  Bike,
  ChevronRight,
  CupSoda,
  Droplets,
  PackageCheck,
  QrCode,
  Shirt,
  Soup,
  Sparkles,
  Sprout,
  Store,
  Tag,
  Wine,
} from "lucide-react";

import DeliveryRings from "./DeliveryRings";
import { useDragScroll } from "../../hooks/useDragScroll";
import { displayLabel } from "../../utils/publicStore";
import {
  LineNav,
  LineNavInner,
  LineTab,
  Hero,
  HeroCopy,
  HeroTitle,
  HeroLead,
  HeroActions,
  HeroPrimary,
  HeroSecondary,
  HeroFacts,
  HeroArt,
  HeroBadge,
  HeroRingLegend,
  LineCards,
  LineCard,
  LineThumb,
  LineCardText,
  RedArrow,
  Perks,
} from "../ui/ShopLanding.styles";

/* ── Piezas de la portada del ecommerce ── */

/* "Bs 10" (sin decimales si es entero) */
const feeLabel = (fee) => `Bs ${Number(fee).toLocaleString("es-BO", { maximumFractionDigits: 2 })}`;

/* Ícono según el nombre de la línea (Ecocristal → copa, Ecotextil → polera…) */
const lineIcon = (name = "") => {
  const n = name.toLowerCase();
  if (n.includes("cristal")) return Wine;
  if (n.includes("porcel") || n.includes("ceram") || n.includes("sintet")) return Soup;
  if (n.includes("plast")) return CupSoda;
  if (n.includes("textil")) return Shirt;
  if (n.includes("agro")) return Sprout;
  if (n.includes("hidro")) return Droplets;
  if (n.includes("variedad")) return Sparkles;
  return Tag;
};

/* Logo: la bolsa sonriente de EcoZona */
export function LogoBag() {
  return (
    <svg viewBox="0 0 30 36" aria-hidden="true">
      <path d="M10 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="#1A1A1A" strokeWidth="2.2" />
      <path d="M3 10h24l1.6 25H1.4z" fill="#1A1A1A" />
      <circle cx="11.2" cy="17.4" r="1.6" fill="#fff" />
      <circle cx="17.6" cy="19.2" r="1.6" fill="#fff" />
      <path d="M7.6 21.6c2.4 5.4 9.6 6.6 14.4 3.2" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/* Barra de líneas bajo el encabezado */
export function LineNavBar({ lines, activeId, onSelect }) {
  const scrollRef = useDragScroll();
  if (!lines.length) return null;
  return (
    <LineNav aria-label="Líneas de productos">
      <LineNavInner ref={scrollRef}>
        <LineTab type="button" $active={!activeId} aria-pressed={!activeId} onClick={() => onSelect(null)}>
          <Store size={17} aria-hidden="true" />
          Todo
        </LineTab>
        {lines.map((l) => {
          const Icon = lineIcon(l.name);
          const active = activeId === l.id;
          return (
            <LineTab key={l.id} type="button" $active={active} aria-pressed={active} onClick={() => onSelect(l)}>
              <Icon size={17} aria-hidden="true" />
              {displayLabel(l.name)}
            </LineTab>
          );
        })}
      </LineNavInner>
    </LineNav>
  );
}

/* Portada: título, datos de entrega y el bloque rojo con los anillos */
export function LandingHero({ storeName, zones, canChangeStore, onBrowse, onChangeStore }) {
  const minFee = zones.length ? Math.min(...zones.map((z) => Number(z.fee))) : null;
  const maxKm = zones.length ? Math.max(...zones.map((z) => Number(z.upToKm))) : null;

  return (
    <Hero aria-label="EcoZona">
      <HeroCopy>
        <HeroTitle>
          Todo para tu casa,
          <span>hasta tu puerta</span>
        </HeroTitle>
        <HeroLead>
          Vajilla, cristalería, plásticos y más, con el stock real de <strong>{storeName}</strong>. Pides aquí, pagas
          con QR y te lo llevamos.
        </HeroLead>
        <HeroActions>
          <HeroPrimary type="button" onClick={onBrowse}>
            Ver productos
            <ArrowRight size={18} aria-hidden="true" />
          </HeroPrimary>
          {canChangeStore && (
            <HeroSecondary type="button" onClick={onChangeStore}>
              <Store size={17} aria-hidden="true" />
              Cambiar sucursal
            </HeroSecondary>
          )}
        </HeroActions>
        <HeroFacts>
          {maxKm != null && (
            <li>
              <Bike size={17} aria-hidden="true" />
              Envío hasta {maxKm} km
            </li>
          )}
          <li>
            <Store size={17} aria-hidden="true" />
            Retiro gratis en tienda
          </li>
          <li>
            <QrCode size={17} aria-hidden="true" />
            Pago con QR
          </li>
        </HeroFacts>
      </HeroCopy>

      {zones.length > 0 && (
        <HeroArt>
          <DeliveryRings zones={zones} />
          {minFee != null && (
            <HeroBadge>
              <small>Envío desde</small>
              <strong>{feeLabel(minFee)}</strong>
              <i aria-hidden="true" />
            </HeroBadge>
          )}
          <HeroRingLegend aria-label="Costo de envío">
            {zones.map((z) => (
              <li key={z.upToKm}>
                hasta {z.upToKm} km
                <strong>{feeLabel(z.fee)}</strong>
              </li>
            ))}
          </HeroRingLegend>
        </HeroArt>
      )}
    </Hero>
  );
}

/* Tarjetas de líneas: foto del primer producto con foto, nombre y cantidad */
export function LineCardsRow({ lines, counts, thumbs, onSelect }) {
  // fotos que no cargan (no existen en el almacenamiento): queda el ícono
  const [broken, setBroken] = useState({});
  const scrollRef = useDragScroll();
  if (!lines.length) return null;
  return (
    <LineCards ref={scrollRef}>
      {lines.map((l) => {
        const Icon = lineIcon(l.name);
        const thumb = broken[l.id] ? null : thumbs[l.id];
        const count = counts[l.id] ?? 0;
        return (
          <LineCard key={l.id} type="button" onClick={() => onSelect(l)}>
            <LineThumb>
              {thumb ? (
                <img src={thumb} alt="" loading="lazy" onError={() => setBroken((b) => ({ ...b, [l.id]: true }))} />
              ) : (
                <Icon size={30} strokeWidth={1.7} />
              )}
            </LineThumb>
            <LineCardText>
              <strong>{displayLabel(l.name)}</strong>
              <small>
                {count} {count === 1 ? "producto" : "productos"}
              </small>
            </LineCardText>
            <RedArrow aria-hidden="true">
              <ChevronRight size={16} strokeWidth={2.6} />
            </RedArrow>
          </LineCard>
        );
      })}
    </LineCards>
  );
}

/* Franja de beneficios: solo cosas que la tienda cumple de verdad */
export function PerksStrip({ storeName, zones }) {
  const minFee = zones.length ? Math.min(...zones.map((z) => Number(z.fee))) : null;
  const maxKm = zones.length ? Math.max(...zones.map((z) => Number(z.upToKm))) : null;
  return (
    <Perks>
      <li>
        <Bike size={30} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <strong>Envío a domicilio</strong>
          <small>
            {minFee != null ? `Desde ${feeLabel(minFee)}, hasta ${maxKm} km de la tienda` : "Según la distancia"}
          </small>
        </span>
      </li>
      <li>
        <QrCode size={30} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <strong>Pago con QR</strong>
          <small>Pagas desde la app de tu banco</small>
        </span>
      </li>
      <li>
        <Store size={30} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <strong>Retiro en tienda</strong>
          <small>Sin costo{storeName ? ` en ${storeName}` : ""}</small>
        </span>
      </li>
      <li>
        <PackageCheck size={30} strokeWidth={1.6} aria-hidden="true" />
        <span>
          <strong>Stock real</strong>
          <small>Lo que ves está en tu sucursal</small>
        </span>
      </li>
    </Perks>
  );
}
