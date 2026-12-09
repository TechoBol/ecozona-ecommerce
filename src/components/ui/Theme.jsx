export const theme = {
  colors: {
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
    errorStrong: "#C40404",            // texto rojo legible sobre errorBg ("Agotado")
    imagePlaceholder: "#ECECEA",       // fondo de producto sin foto
    onImageButton: "rgba(255,255,255,.92)", // botón sobre fotos (detalle ⋮)
    shadowStrong: "rgba(0,0,0,.25)",   // barras y botones flotantes
    scannerBackdrop: "rgba(0,0,0,.9)",
    scannerControl: "rgba(0,0,0,.6)",

    // ─────────────────────────────────────────────
    // NUEVO: estados y tooltips
    // ─────────────────────────────────────────────
    warningStrong: "#8A5A00",          // texto ámbar legible sobre warningBg ("Pendiente")
    tooltipBg: "#1A1A1A",
    tooltipText: "#FFFFFF",
  },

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