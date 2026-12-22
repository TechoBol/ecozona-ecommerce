/* ── Fotos en S3/R2 ──
   Las credenciales viven solo en el backend: la tienda pide URLs
   prefirmadas de descarga a /shop/download-urls. Se agrupan en un solo
   pedido por "tanda" y se guardan en caché hasta poco antes de vencer,
   así una lista de 300 productos hace 2 pedidos y no 300. */

const API = import.meta.env.VITE_API_DOMAIN;
const BATCH_SIZE = 200;
const CACHE_MARGIN_MS = 5 * 60 * 1000;

const urlCache = new Map<string, { url: string; expiresAt: number }>();

type Pending = { key: string; resolve: (url: string) => void; reject: (err: unknown) => void };
let queue: Pending[] = [];
let flushScheduled = false;

const fetchUrls = async (keys: string[]) => {
  const res = await fetch(`${API}/shop/download-urls`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ keys }),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "Error de almacenamiento");
  return data;
};

const flush = () => {
  flushScheduled = false;
  const items = queue;
  queue = [];

  for (let i = 0; i < items.length; i += BATCH_SIZE) {
    const chunk = items.slice(i, i + BATCH_SIZE);
    const keys = [...new Set(chunk.map((item) => item.key))];

    fetchUrls(keys)
      .then(({ urls, expiresAt }) => {
        for (const item of chunk) {
          const url = urls?.[item.key];
          if (url) {
            urlCache.set(item.key, { url, expiresAt: Number(expiresAt) || 0 });
            item.resolve(url);
          } else {
            item.reject(new Error("Archivo no disponible"));
          }
        }
      })
      .catch((err) => chunk.forEach((item) => item.reject(err)));
  }
};

/* URL firmada de un archivo (foto de producto u oferta) */
export const getFileUrl = (key: string): Promise<string> => {
  // URLs completas (imágenes viejas o externas) se usan tal cual
  if (/^https?:\/\//i.test(key)) return Promise.resolve(key);

  const cached = urlCache.get(key);
  if (cached && cached.expiresAt - CACHE_MARGIN_MS > Date.now()) {
    return Promise.resolve(cached.url);
  }

  return new Promise((resolve, reject) => {
    queue.push({ key, resolve, reject });
    if (!flushScheduled) {
      flushScheduled = true;
      setTimeout(flush, 0);
    }
  });
};
