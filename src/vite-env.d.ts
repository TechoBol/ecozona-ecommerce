/// <reference types="vite/client" />

/* Todo lo que empieza con VITE_ termina dentro del JS público.
   Acá van solo valores públicos: NUNCA claves, secretos ni tokens
   (las credenciales de S3 y el secreto JWT viven en el backend). */
interface ImportMetaEnv {
  readonly VITE_API_DOMAIN: string;
  readonly VITE_API_WITHOUT_API: string;
  readonly VITE_API_DOMAIN_TESORERIA: string;
  /* dirección pública de la tienda (vista previa al compartir, sitemap) */
  readonly VITE_FRONT_URL: string;
  /* estadísticas sin cookies (utils/analytics); vacío = desactivadas */
  readonly VITE_UMAMI_WEBSITE_ID?: string;
  readonly VITE_UMAMI_SRC?: string;
  readonly VITE_ANALYTICS_DOMAIN?: string;
  readonly VITE_ANALYTICS_SRC?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
