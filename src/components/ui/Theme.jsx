/* ── Colores de EcoZona ──
   lightColors: los colores de siempre (modo claro).
   darkColors: los mismos nombres para el modo oscuro de la tienda.

   theme.colors no guarda el color directo sino una variable CSS
   (var(--ez-text, #1A1A1A)), así un mismo estilo cambia de claro a oscuro
   sin volver a dibujar la página. Las variables se definen en GlobalStyle
   y el modo oscuro se activa con <html data-theme="dark">.

   Si necesitas el color "real" (PDF, canvas, librerías que no entienden
   variables CSS) usa theme.palette, que siempre es el modo claro. */

export const lightColors = {
  // ─────────────────────────────────────────────
  // Marca
  // ─────────────────────────────────────────────
  primary: "#F20505",
  primaryHover: "#D90404",
  primaryLight: "#F29999",

  secondary: "#F24949",

  // ─────────────────────────────────────────────
  // Fondos
  // ─────────────────────────────────────────────
  background: "#F2F2F2",
  surface: "#FFFFFF",
  surfaceHover: "#FAFAFA",

  // ─────────────────────────────────────────────
  // Texto
  // ─────────────────────────────────────────────
  text: "#1A1A1A",
  textSecondary: "#666666",
  textDisabled: "#9A9A9A",

  // ─────────────────────────────────────────────
  // Estados
  // ─────────────────────────────────────────────
  success: "#2E7D32",
  successBg: "#E8F5E9",

  error: "#F20505",
  errorBg: "#FDEAEA",

  warning: "#F9A825",
  warningBg: "#FFF8E1",

  info: "#F20505",
  infoBg: "#E3F2FD",

  // ─────────────────────────────────────────────
  // Bordes
  // ─────────────────────────────────────────────
  border: "#DDDDDD",
  divider: "#EAEAEA",

  // ─────────────────────────────────────────────
  // Sidebar
  // ─────────────────────────────────────────────
  sidebarBg: "#1A1A1A",
  sidebarBgHover: "#2A2A2A",

  sidebarBorder: "rgba(255,255,255,.08)",

  sidebarText: "#F2F2F2",
  sidebarTextMuted: "rgba(242,242,242,.70)",

  sidebarActiveBg: "rgba(242,5,5,.18)",
  sidebarActiveAccent: "#F20505",

  // ─────────────────────────────────────────────
  // Extras
  // ─────────────────────────────────────────────
  primaryBg: "#FFF1F1",
  accentBg: "#FFF7F7",

  overlay: "rgba(0,0,0,.35)",
  shadow: "rgba(0,0,0,.12)",

  // ─────────────────────────────────────────────
  // Acentos (dashboard, categorías, gráficas)
  // ─────────────────────────────────────────────
  blue: "#2563EB",
  blueBg: "#EFF6FF",

  teal: "#0D9488",
  tealBg: "#F0FDFA",
  tealSoft: "#B8E0DB", // NUEVO: barras secundarias (días anteriores)

  amber: "#F59E0B",
  amberBg: "#FFFBEB",

  purple: "#7C3AED",
  purpleBg: "#F5F3FF",

  // ─────────────────────────────────────────────
  // NUEVO: texto y detalles sobre fondos de color
  // (tarjeta roja destacada del dashboard)
  // ─────────────────────────────────────────────
  onAccent: "#FFFFFF",
  onAccentDivider: "rgba(255,255,255,.28)",
  onAccentBadge: "rgba(0,0,0,.18)",
  onDarkBadge: "rgba(255,255,255,.12)",

  // ─────────────────────────────────────────────
  // NUEVO: inventario / escáner
  // ─────────────────────────────────────────────
  errorStrong: "#C40404", // texto rojo legible sobre errorBg ("Agotado")
  imagePlaceholder: "#ECECEA", // fondo de producto sin foto
  onImageButton: "rgba(255,255,255,.92)", // botón sobre fotos (detalle ⋮)
  shadowStrong: "rgba(0,0,0,.25)", // barras y botones flotantes
  scannerBackdrop: "rgba(0,0,0,.9)",
  scannerControl: "rgba(0,0,0,.6)",

  // ─────────────────────────────────────────────
  // NUEVO: estados y tooltips
  // ─────────────────────────────────────────────
  warningStrong: "#8A5A00", // texto ámbar legible sobre warningBg ("Pendiente")
  tooltipBg: "#1A1A1A",
  tooltipText: "#FFFFFF",

  // QR de pago: siempre blanco para que lo lean las apps de los bancos
  qrSurface: "#FFFFFF",
  // Avisos "pocas unidades" / "pendiente" (ámbar)
  stockLow: "#A66A00",
  stockLowStrong: "#8A5800",
  infoStrong: "#1565C0",
};

export const darkColors = {
  // Marca: el rojo un poco más claro para que se lea sobre fondo oscuro
  primary: "#FF2E2E",
  primaryHover: "#FF4D4D",
  primaryLight: "#8C2A2A",

  secondary: "#FF5C5C",

  // Fondos: gris muy oscuro (no negro puro) y tarjetas un poco más claras
  background: "#141414",
  surface: "#1E1E1E",
  surfaceHover: "#262626",

  // Texto
  text: "#F2F2F2",
  textSecondary: "#A8A8A8",
  textDisabled: "#6E6E6E",

  // Estados
  // verde que se lee como texto sobre oscuro y lleva texto blanco encima ("Nuevo")
  success: "#2F9A4C",
  successBg: "#16291A",

  error: "#FF2E2E",
  errorBg: "#3A1616",

  warning: "#F9A825",
  warningBg: "#33290F",

  info: "#FF2E2E",
  infoBg: "#13243A",

  // Bordes
  border: "#353535",
  divider: "#2A2A2A",

  // Sidebar / botones "tinta" (seleccionados): gris para que se distingan del fondo
  sidebarBg: "#3A3A3A",
  sidebarBgHover: "#474747",

  sidebarBorder: "rgba(255,255,255,.08)",

  sidebarText: "#F2F2F2",
  sidebarTextMuted: "rgba(242,242,242,.70)",

  sidebarActiveBg: "rgba(255,46,46,.22)",
  sidebarActiveAccent: "#FF2E2E",

  // Extras
  primaryBg: "#3A1616",
  accentBg: "#2A1A1A",

  overlay: "rgba(0,0,0,.6)",
  shadow: "rgba(0,0,0,.5)",

  // Acentos
  blue: "#60A5FA",
  blueBg: "#14223A",

  teal: "#2DD4BF",
  tealBg: "#0F2A27",
  tealSoft: "#1F5C55",

  amber: "#FBBF24",
  amberBg: "#33290F",

  purple: "#A78BFA",
  purpleBg: "#231B3A",

  // Texto y detalles sobre fondos de color (el rojo sigue llevando blanco)
  onAccent: "#FFFFFF",
  onAccentDivider: "rgba(255,255,255,.28)",
  onAccentBadge: "rgba(0,0,0,.25)",
  onDarkBadge: "rgba(255,255,255,.12)",

  // Inventario / escáner
  errorStrong: "#FF6B6B",
  imagePlaceholder: "#2A2A2A",
  onImageButton: "rgba(30,30,30,.88)",
  shadowStrong: "rgba(0,0,0,.6)",
  scannerBackdrop: "rgba(0,0,0,.9)",
  scannerControl: "rgba(0,0,0,.6)",

  // Estados y tooltips (en oscuro el tooltip es claro)
  warningStrong: "#FBBF24",
  tooltipBg: "#F2F2F2",
  tooltipText: "#1A1A1A",

  // QR de pago: siempre blanco para que lo lean las apps de los bancos
  qrSurface: "#FFFFFF",
  // Avisos "pocas unidades" / "pendiente"
  stockLow: "#FBBF24",
  stockLowStrong: "#FBBF24",
  infoStrong: "#93C5FD",
};

// nombre de la variable CSS de cada color: text → --ez-text, primaryBg → --ez-primary-bg
export const cssVarName = (key) => `--ez-${key.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`)}`;

// "--ez-text: #1A1A1A; --ez-surface: #FFFFFF; ..." para GlobalStyle
export const cssVars = (colors) =>
  Object.entries(colors)
    .map(([k, v]) => `${cssVarName(k)}: ${v};`)
    .join("\n");

const varColors = Object.fromEntries(Object.entries(lightColors).map(([k, v]) => [k, `var(${cssVarName(k)}, ${v})`]));

export const theme = {
  colors: varColors,
  // colores reales del modo claro (PDF, canvas)
  palette: lightColors,

  // Paleta para gráficas de múltiples series (pie, barras comparativas)
  chartPalette: ["#F20505", "#1A1A1A", "#0D9488", "#F59E0B", "#7C3AED", "#F29999"],

  // NUEVO: radios reutilizables
  radius: {
    sm: "8px",
    md: "12px",
    lg: "16px",
    pill: "999px",
  },

  breakpoints: {
    mobile: "769px",
    tablet: "768px",
    desktop: "1024px",
  },

  media: {
    mobile: `@media (max-width: 480px)`,
    tablet: `@media (max-width: 768px)`,
    desktop: `@media (max-width: 1024px)`,
  },
};
