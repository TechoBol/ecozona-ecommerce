import { useMemo } from "react";
import { useLoginStore } from "../components/store/loginStore";
import { usePublicInventoryStore } from "../components/store/publicInventoryStore";
import { cerrarSesion } from "../services/CerrarSesion";

/* ── Archivos en S3/R2 ──
   Las credenciales viven solo en el backend: acá se piden URLs prefirmadas
   (subida y descarga) a /storage (empleado), /storagePublic (link de un
   vendedor) o /shop (ecommerce sin login: solo descargas de fotos).
   Las descargas se agrupan en un solo pedido por "tanda" y se guardan en
   caché hasta poco antes de vencer, así una lista de 300 productos hace
   2 pedidos y no 300. */

const API = import.meta.env.VITE_API_DOMAIN;
const BATCH_SIZE = 200;
const CACHE_MARGIN_MS = 5 * 60 * 1000;

type Mode = { token: string; isPublic: boolean };

/* Sin token: ecommerce sin login */
const basePath = ({ isPublic, token }: Mode) =>
  `${API}/${!token ? "shop" : isPublic ? "storagePublic" : "storage"}`;

const postJson = async (mode: Mode, path: string, body: unknown) => {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (mode.token) headers["x-access-token"] = mode.token;

  const res = await fetch(`${basePath(mode)}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  if (res.status === 401 && !mode.isPublic) cerrarSesion();

  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || "Error de almacenamiento");
  return data;
};

/* ── Descargas: caché + lotes ── */

const urlCache = new Map<string, { url: string; expiresAt: number }>();

type Pending = { key: string; resolve: (url: string) => void; reject: (err: unknown) => void };
const queues = new Map<string, { mode: Mode; items: Pending[] }>();
let flushScheduled = false;

const flush = () => {
  flushScheduled = false;
  const batches = [...queues.values()];
  queues.clear();

  for (const { mode, items } of batches) {
    for (let i = 0; i < items.length; i += BATCH_SIZE) {
      const chunk = items.slice(i, i + BATCH_SIZE);
      const keys = [...new Set(chunk.map((item) => item.key))];

      postJson(mode, "/download-urls", { keys })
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
  }
};

const requestDownloadUrl = (mode: Mode, key: string): Promise<string> => {
  // URLs completas (imágenes viejas o externas) se usan tal cual
  if (/^https?:\/\//i.test(key)) return Promise.resolve(key);

  const cached = urlCache.get(key);
  if (cached && cached.expiresAt - CACHE_MARGIN_MS > Date.now()) {
    return Promise.resolve(cached.url);
  }

  return new Promise((resolve, reject) => {
    const queueId = `${mode.isPublic ? "public" : "staff"}|${mode.token}`;
    const queue = queues.get(queueId) ?? { mode, items: [] };
    queue.items.push({ key, resolve, reject });
    queues.set(queueId, queue);

    if (!flushScheduled) {
      flushScheduled = true;
      setTimeout(flush, 0);
    }
  });
};

/* ── Subidas ── */

const uploadFile = async (mode: Mode, body: Record<string, unknown>, file: File, errorMessage: string) => {
  const { url, key, contentType } = await postJson(mode, "/upload-url", body);

  const response = await fetch(url, {
    method: "PUT",
    body: file,
    headers: { "Content-Type": contentType },
  });

  if (!response.ok) throw new Error(errorMessage);
  return key as string;
};

/* publicToken: token del link de la tienda pública. Sin él se usa la sesión
   del empleado (o, si no hay sesión, el token público guardado). */
export const useAmazonS3 = (publicToken?: string | null) => {
  const loginToken = useLoginStore((s) => s.token);
  const storedPublicToken = usePublicInventoryStore((s) => s.publicToken);

  const mode: Mode = useMemo(() => {
    if (publicToken) return { token: publicToken, isPublic: true };
    if (loginToken) return { token: loginToken, isPublic: false };
    // sin token ni sesión: ecommerce (isPublic, va a /shop)
    return { token: storedPublicToken || "", isPublic: true };
  }, [publicToken, loginToken, storedPublicToken]);

  return useMemo(() => {
    const uploadPdfOf = (kind: string, errorMessage: string) => (file: File, code: string) =>
      uploadFile(mode, { kind, code }, file, errorMessage);

    return {
      // la tienda pública solo puede subir el recibo de su propia venta
      uploadPDF: (file: File, code: string) =>
        mode.isPublic
          ? uploadFile(mode, { code }, file, "Error al subir el PDF")
          : uploadFile(mode, { kind: "sale", code }, file, "Error al subir el PDF"),
      uploadPDFCruce: uploadPdfOf("adjustment", "Error al subir el PDF"),
      uploadPDFTranfer: uploadPdfOf("transfer", "Error subiendo PDF"),
      uploadClosingReceipt: uploadPdfOf("closingReceipt", "Error al subir el recibo de egreso de caja"),
      uploadClosingCashBook: uploadPdfOf("closingCashBook", "Error al subir el libro de caja"),
      uploadClosingSales: uploadPdfOf("closingSales", "Error al subir el reporte de ventas y cobranzas"),
      uploadProductImage: (file: File, name: string) =>
        uploadFile(mode, { kind: "productImage", code: name, contentType: file.type }, file, "Error al subir la imagen"),
      getFileUrl: (key: string) => requestDownloadUrl(mode, key),
    };
  }, [mode]);
};
