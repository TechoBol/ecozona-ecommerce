/// <reference types="vite/client" />

/* Todo lo que empieza con VITE_ termina dentro del JS público.
   Acá van solo valores públicos: NUNCA claves, secretos ni tokens
   (las credenciales de S3 y el secreto JWT viven en el backend). */
interface ImportMetaEnv {
  readonly VITE_API_DOMAIN: string;
  readonly VITE_API_WITHOUT_API: string;
  readonly VITE_API_DOMAIN_TESORERIA: string;
  readonly VITE_FRONT_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
