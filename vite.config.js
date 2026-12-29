import process from "node:process";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import basicSsl from "@vitejs/plugin-basic-ssl";

/* ── SEO de la tienda ──
   Con la dirección pública de la tienda (VITE_FRONT_URL en el .env):
   - en index.html se completan las URL absolutas (vista previa al compartir
     por WhatsApp/Facebook: og:url, og:image, canonical);
   - al compilar se generan robots.txt y sitemap.xml con las páginas públicas;
     los productos van en /producto/sitemap.xml, que arma el backend en vivo.
   Las páginas privadas (carrito, pedidos, favoritos, sistema interno) no se
   indexan. */
const PUBLIC_PAGES = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/tienda", priority: "0.9", changefreq: "daily" },
  { path: "/ofertas", priority: "0.9", changefreq: "daily" },
  { path: "/nuevos", priority: "0.8", changefreq: "weekly" },
  { path: "/marcas", priority: "0.6", changefreq: "weekly" },
  { path: "/contacto", priority: "0.5", changefreq: "monthly" },
  { path: "/terminos", priority: "0.2", changefreq: "yearly" },
  { path: "/privacidad", priority: "0.2", changefreq: "yearly" },
];
const PRIVATE_PATHS = ["/cart", "/checkout", "/pedidos", "/cupones", "/favoritos", "/login", "/inventory", "/product/"];

const shopSeo = (siteUrl) => ({
  name: "ecozona-shop-seo",
  transformIndexHtml(html) {
    return html.replaceAll("%SITE_URL%", siteUrl);
  },
  generateBundle() {
    const robots = [
      "User-agent: *",
      ...PRIVATE_PATHS.map((p) => `Disallow: ${p}`),
      ...(siteUrl
        ? ["", `Sitemap: ${siteUrl}/sitemap.xml`, `Sitemap: ${siteUrl}/producto/sitemap.xml`]
        : []),
      "",
    ].join("\n");
    this.emitFile({ type: "asset", fileName: "robots.txt", source: robots });

    if (!siteUrl) return;
    const today = new Date().toISOString().slice(0, 10);
    const urls = PUBLIC_PAGES.map(
      (p) =>
        `  <url><loc>${siteUrl}${p.path}</loc><lastmod>${today}</lastmod><changefreq>${p.changefreq}</changefreq><priority>${p.priority}</priority></url>`,
    ).join("\n");
    this.emitFile({
      type: "asset",
      fileName: "sitemap.xml",
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = String(env.VITE_FRONT_URL || "").trim().replace(/\/+$/, "");
  return {
    plugins: [react(), basicSsl(), shopSeo(siteUrl)],
  };
});
