import { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

import { useImageUrl } from "../../hooks/useImageUrl";
import { colors, media, pressable } from "../ui/shop/tokens";
import { displayName } from "../../utils/publicStore";

/* ── Fotos de un producto (hasta 5) ──
   Foto grande, flechas, miniaturas y deslizar con el dedo. La usan la vista
   rápida y la página del producto. keyboard: ← → cambian de foto (solo en la
   vista rápida, donde no hay nada más que mover con las flechas).
   children: lo que va encima de la foto (el corazón de favoritos). */

/* La foto se ve entera (no se recorta) y el espacio que sobra a los
   costados se llena con la misma foto desenfocada, en vez de quedar blanco */
const PhotoBox = styled.div`
  position: relative;
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${({ $framed }) => ($framed ? "20px" : "0")};
  min-height: ${({ $framed }) => ($framed ? "0" : "100%")};

  > img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }
  > img[data-fill] {
    object-fit: cover;
    filter: blur(28px) saturate(1.2);
    transform: scale(1.25);
    opacity: 0.85;
  }
  > img[data-main] {
    object-fit: contain;
  }

  ${media.tablet} {
    min-height: 0;
    ${({ $framed }) => ($framed ? "border-radius: 16px;" : "aspect-ratio: auto; height: min(100vw, 52dvh);")}
  }
`;

const NavArrow = styled.button`
  ${pressable}
  position: absolute;
  top: 50%;
  ${({ $side }) => $side}: 12px;
  z-index: 2;
  width: 40px;
  height: 40px;
  margin-top: -20px;
  border: none;
  border-radius: 50%;
  background: ${colors.surface};
  color: ${colors.text};
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px ${colors.shadow};

  ${media.tablet} {
    width: 34px;
    height: 34px;
    margin-top: -17px;
  }
`;

const Thumbs = styled.div`
  position: absolute;
  left: 50%;
  bottom: 14px;
  z-index: 2;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  padding: 6px;
  border-radius: 14px;
  background: ${colors.surface};
  box-shadow: 0 2px 8px ${colors.shadow};
`;

const ThumbButton = styled.button`
  ${pressable}
  position: relative;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 2px solid ${({ $active }) => ($active ? colors.text : "transparent")};
  border-radius: 10px;
  overflow: hidden;
  background: ${colors.imagePlaceholder};
  color: ${colors.textDisabled};
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  ${media.tablet} {
    width: 38px;
    height: 38px;
  }
`;

/* Todas las fotos; un producto viejo (o un backend sin galería) solo trae imageUrl */
const photosOf = (product) =>
  product?.images?.length ? product.images : product?.imageUrl ? [product.imageUrl] : [];

function Thumb({ photoKey, index, active, onSelect }) {
  const { url, onError } = useImageUrl(photoKey);
  return (
    <ThumbButton
      type="button"
      $active={active}
      aria-label={`Ver foto ${index + 1}`}
      aria-current={active ? "true" : undefined}
      onClick={() => onSelect(index)}
    >
      {url ? <img src={url} alt="" loading="lazy" decoding="async" onError={onError} /> : <ImageIcon size={16} aria-hidden="true" />}
    </ThumbButton>
  );
}

export default function ProductGallery({ product, keyboard = false, framed = false, children }) {
  const photos = photosOf(product);
  const count = photos.length;
  const [index, setIndex] = useState(0);
  const current = Math.min(index, Math.max(count - 1, 0));
  const { url, onError } = useImageUrl(photos[current]);
  const touchX = useRef(null);
  const name = displayName(product?.name);

  const go = (step) => setIndex((i) => (Math.min(i, count - 1) + step + count) % count);

  // Otro producto: vuelve a la primera foto
  useEffect(() => {
    setIndex(0);
  }, [product?.id]);

  useEffect(() => {
    if (!keyboard || count < 2) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [keyboard, count]);

  const swipe = {
    onTouchStart: (e) => {
      touchX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      if (touchX.current == null || count < 2) return;
      const dx = e.changedTouches[0].clientX - touchX.current;
      touchX.current = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    },
  };

  return (
    <PhotoBox $framed={framed} {...swipe}>
      {children}
      {url ? (
        <>
          <img data-fill src={url} alt="" aria-hidden="true" />
          <img data-main src={url} alt={count > 1 ? `${name}, foto ${current + 1} de ${count}` : name} decoding="async" onError={onError} />
        </>
      ) : (
        <ImageIcon size={56} strokeWidth={1.2} aria-hidden="true" />
      )}

      {count > 1 && (
        <>
          <NavArrow type="button" $side="left" aria-label="Foto anterior" onClick={() => go(-1)}>
            <ChevronLeft size={20} />
          </NavArrow>
          <NavArrow type="button" $side="right" aria-label="Foto siguiente" onClick={() => go(1)}>
            <ChevronRight size={20} />
          </NavArrow>
          <Thumbs>
            {photos.map((key, i) => (
              <Thumb key={key} photoKey={key} index={i} active={i === current} onSelect={setIndex} />
            ))}
          </Thumbs>
        </>
      )}
    </PhotoBox>
  );
}
