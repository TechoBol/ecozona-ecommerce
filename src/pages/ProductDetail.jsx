import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate, useParams } from "react-router-dom";
import { ChevronLeft, Minus, Plus, ShoppingCart, ZoomIn, X, Package, ImageOff } from "lucide-react";

import { useProductDetail } from "../hooks/useProductDetail";
import { useCartStore } from "../components/store/cartStore";
import { useAmazonS3 } from "../hooks/useAmazonS3";
import { useMobileTopBar } from "../hooks/useMobileTopBar";
import { useLockBodyScroll } from "../hooks/useLockBodyScroll";
import { errorToast, notificationToast } from "../services/toasts";
import { getWholesalePrice, WHOLESALE_MIN_QTY } from "../utils/pricing";
import { IconButton, CircleButton } from "../components/ui/components/Buttons.styles";
import {
  DetailPage,
  DetailTop,
  DetailGrid,
  PhotoBox,
  Photo,
  PhotoEmpty,
  ZoomButton,
  InfoCard,
  InfoBody,
  TagRow,
  Tag,
  NameBlock,
  PriceLine,
  WholesaleNote,
  StockNote,
  DescriptionBlock,
  BuyBar,
  QtyStepper,
  QtyButton,
  DetailState,
  PhotoViewer,
} from "../components/ui/ProductDetail.styles";

const LOW_STOCK = 5;
// tienda pública: mismo límite que el catálogo ("Últimas unidades")
const PUBLIC_LOW_STOCK = 3;

const formatBs = (n) =>
  `Bs. ${Number(n || 0).toLocaleString("es-BO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const ProductDetail = () => {
  const { id, token } = useParams();
  const navigate = useNavigate();
  const { product, loading, error, fetchProductDetail } = useProductDetail(token);

  // Dos rutas usan esta página (App.jsx):
  //   /product/:id/:token → tienda pública (cliente sin sesión)
  //   /product/:id        → vendedor con sesión
  const isPublic = Boolean(token);
  const { addToCartWithQuantity } = useCartStore();
  const { getFileUrl } = useAmazonS3(token);

  const [quantity, setQuantity] = useState(1);
  const [imageUrl, setImageUrl] = useState(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  useLockBodyScroll(zoomOpen);

  useEffect(() => {
    if (id) fetchProductDetail(Number(id)).catch(() => { });
  }, [id, token]);

  useEffect(() => {
    if (!product?.imageUrl) return;
    setImageFailed(false);

    const loadImage = async () => {
      const isS3Key = product.imageUrl.startsWith("ECOZONA/");
      if (!isS3Key) {
        setImageUrl(product.imageUrl);
        return;
      }
      try {
        setImageUrl(await getFileUrl(product.imageUrl));
      } catch (err) {
        console.error("Error al obtener imagen desde S3:", err);
        setImageUrl(null);
      }
    };

    loadImage();
  }, [product]);

  // Escape cierra la foto en grande
  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e) => e.key === "Escape" && setZoomOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const handleBack = () => {
    if (isPublic) navigate(`/inventory/${token}`);
    else navigate(-1);
  };

  // Móvil: la barra superior muestra "volver" + el nombre
  useMobileTopBar({ title: product?.name || "Producto", onBack: handleBack });

  const stock = Number(product?.stock ?? 0);

  const handleAddToCart = () => {
    if (!product) return;
    if (quantity > stock) {
      // al cliente no se le muestra el stock exacto
      errorToast(
        isPublic
          ? "No hay tantas unidades disponibles de este producto."
          : `Solo hay ${stock} ${stock === 1 ? "unidad disponible" : "unidades disponibles"}.`,
      );
      return;
    }
    addToCartWithQuantity({ ...product, inventories: [{ quantity: stock }] }, quantity);

    // Tienda pública: /added-to-cart es una ruta con sesión (manda al login).
    // El cliente vuelve al catálogo, donde ve su pedido en la barra de abajo.
    if (isPublic) {
      notificationToast(`${product.name} se añadió a tu pedido`);
      navigate(`/inventory/${token}`);
      return;
    }
    navigate("/added-to-cart", { state: { product, quantity, imageUrl, token } });
  };

  /* ---------- estados de carga ---------- */

  const top = (name) => (
    <DetailTop $public={isPublic} aria-label="Ruta">
      <CircleButton type="button" $variant="surface" aria-label="Volver" title="Volver" onClick={handleBack}>
        <ChevronLeft size={20} />
      </CircleButton>
      <span>
        Inventario{name && " / "}
        {name && <strong>{name}</strong>}
      </span>
    </DetailTop>
  );

  if (loading) {
    return (
      <DetailPage>
        {top()}
        <DetailState>Cargando producto...</DetailState>
      </DetailPage>
    );
  }

  if (error || !product) {
    return (
      <DetailPage>
        {top()}
        <DetailState>
          <strong>No se pudo cargar el producto</strong>
          Puede que ya no esté disponible.
        </DetailState>
      </DetailPage>
    );
  }

  /* ---------- datos ---------- */

  const price = Number(product.finalPrice || 0);
  // precio mayorista: solo lo ve el vendedor (no en la tienda pública)
  const wholesale = isPublic ? null : getWholesalePrice(product);
  const noStock = stock <= 0;
  // en la tienda pública se usa el mismo límite que el catálogo
  const lowStock = !noStock && stock <= (isPublic ? PUBLIC_LOW_STOCK : LOW_STOCK);
  const showPhoto = imageUrl && !imageFailed;
  const code = product.productCode || product.code;

  return (
    <DetailPage>
      {top(product.name)}

      <DetailGrid>
        {/* ── Foto: siempre completa, nunca agranda la página ── */}
        <PhotoBox>
          {showPhoto ? (
            <>
              <Photo src={imageUrl} alt={product.name} onError={() => setImageFailed(true)} />
              <ZoomButton type="button" aria-label="Ver imagen en grande" title="Ver en grande" onClick={() => setZoomOpen(true)}>
                <ZoomIn size={18} />
              </ZoomButton>
            </>
          ) : (
            <PhotoEmpty>
              <ImageOff size={36} strokeWidth={1.6} aria-hidden="true" />
              Sin imagen
            </PhotoEmpty>
          )}
        </PhotoBox>

        {/* ── Información ── */}
        <InfoCard>
          <InfoBody>
            {(product.line?.name || product.brandName) && (
              <TagRow>
                {product.line?.name && <Tag>{product.line.name}</Tag>}
                {product.brandName && <Tag $dark>{product.brandName}</Tag>}
              </TagRow>
            )}

            <NameBlock>
              <h1>{product.name}</h1>
              {code && <span>Código {code}</span>}
            </NameBlock>

            <PriceLine>
              <strong>{formatBs(price)}</strong>
              <span>por unidad</span>
            </PriceLine>

            {wholesale && (
              <WholesaleNote>
                <b>Precio mayorista</b>
                <span>
                  <strong>{formatBs(wholesale)}</strong> c/u desde {WHOLESALE_MIN_QTY} unidades
                </span>
              </WholesaleNote>
            )}

            <StockNote $empty={noStock} $low={lowStock} role="status">
              <Package size={16} aria-hidden="true" />
              <span>
                {noStock ? (
                  <strong>{isPublic ? "Agotado" : "Sin stock"}</strong>
                ) : isPublic ? (
                  // el cliente solo ve avisos, no el stock exacto
                  <strong>{lowStock ? "Últimas unidades" : "Disponible"}</strong>
                ) : (
                  <>
                    <strong>
                      {stock} {stock === 1 ? "disponible" : "disponibles"}
                    </strong>
                    {lowStock && " · quedan pocas"}
                  </>
                )}
              </span>
            </StockNote>

            {/* la descripción solo si dice algo más que el nombre */}
            {product.description && product.description.trim() !== product.name?.trim() && (
              <DescriptionBlock>
                <span>Descripción</span>
                <p>{product.description}</p>
              </DescriptionBlock>
            )}
          </InfoBody>

          {/* ── Cantidad + añadir ── */}
          <BuyBar>
            <QtyStepper>
              <QtyButton
                type="button"
                aria-label="Quitar uno"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1 || noStock}
              >
                <Minus size={18} />
              </QtyButton>
              <span aria-live="polite">{quantity}</span>
              <QtyButton
                type="button"
                $dark
                aria-label="Agregar uno"
                onClick={() => setQuantity((q) => Math.min(stock, q + 1))}
                disabled={quantity >= stock || noStock}
              >
                <Plus size={18} />
              </QtyButton>
            </QtyStepper>

            <IconButton type="button" $variant="primary" $size="lg" $fill onClick={handleAddToCart} disabled={noStock}>
              {noStock ? (
                isPublic ? "Agotado" : "Sin stock"
              ) : (
                <>
                  <ShoppingCart size={18} aria-hidden="true" />
                  Añadir · {formatBs(price * quantity)}
                </>
              )}
            </IconButton>
          </BuyBar>
        </InfoCard>
      </DetailGrid>

      {/* ── Foto en grande ── */}
      {zoomOpen &&
        createPortal(
          <PhotoViewer role="dialog" aria-modal="true" aria-label={product.name} onClick={() => setZoomOpen(false)}>
            <img src={imageUrl} alt={product.name} />
            <CircleButton type="button" aria-label="Cerrar" title="Cerrar" onClick={() => setZoomOpen(false)}>
              <X size={18} />
            </CircleButton>
          </PhotoViewer>,
          document.body,
        )}
    </DetailPage>
  );
};

export default ProductDetail;