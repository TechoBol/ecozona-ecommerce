import { useEffect, useState } from "react";
import { useAmazonS3 } from "./useAmazonS3";

/* ── URL firmada de una foto (producto u oferta) ──
   Las pide en lote junto con las demás tarjetas (ver useAmazonS3) y recuerda
   las que no cargan (no existen en el almacenamiento) para mostrar el ícono
   en todas las páginas sin volver a intentarlo. */

const broken = new Set<string>();

export const useImageUrl = (key?: string | null) => {
  const { getFileUrl } = useAmazonS3();
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    setUrl(null);
    if (!key || broken.has(key)) return undefined;
    let cancelled = false;
    getFileUrl(key)
      .then((u) => {
        if (!cancelled) setUrl(u);
      })
      .catch(() => {
        broken.add(key);
      });
    return () => {
      cancelled = true;
    };
  }, [key, getFileUrl]);

  const onError = () => {
    if (key) broken.add(key);
    setUrl(null);
  };

  return { url, onError };
};
