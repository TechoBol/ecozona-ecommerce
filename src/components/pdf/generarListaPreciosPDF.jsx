import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import dayjs from "dayjs";
import { theme } from "../ui/Theme";

const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

export const generarListaPreciosPDF = (productos = []) => {
  const doc = new jsPDF("portrait");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const MARGIN = 10;

  const c = theme.colors;
  const PRIMARY = hexToRgb(c.primary);
  const PRIMARY_BG = hexToRgb(c.primaryBg);
  const DARK = hexToRgb(c.sidebarBg);
  const TEXT = hexToRgb(c.text);
  const TEXT_SECONDARY = hexToRgb(c.textSecondary);
  const BORDER = hexToRgb(c.divider);
  const WHITE = [255, 255, 255];

  const formatPrice = (value) =>
    Number(value || 0).toLocaleString("es-BO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

  const productosOrdenados = [...productos].sort((a, b) => {
    const opts = { sensitivity: "base" };
    const l = (a.line?.name || "").localeCompare(b.line?.name || "", "es", opts);
    if (l) return l;
    const m = (a.brandName || "").localeCompare(b.brandName || "", "es", opts);
    if (m) return m;
    return (a.name || "").localeCompare(b.name || "", "es", opts);
  });

  //==========================
  // ENCABEZADO
  //==========================

  // Barra de acento
  doc.setFillColor(...PRIMARY);
  doc.rect(0, 0, pageWidth, 3, "F");

  // Título
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(...TEXT);
  doc.text("Lista de precios", MARGIN, 18);

  // Subtítulo
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...TEXT_SECONDARY);
  doc.text("Precios en bolivianos (Bs)", MARGIN, 24);

  // Datos a la derecha
  doc.text(
    `Actualizado: ${dayjs().format("DD/MM/YYYY")}`,
    pageWidth - MARGIN,
    18,
    { align: "right" },
  );
  doc.text(`${productosOrdenados.length} productos`, pageWidth - MARGIN, 24, {
    align: "right",
  });

  // Divisor
  doc.setDrawColor(...BORDER);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, 29, pageWidth - MARGIN, 29);

  //==========================
  // CUERPO
  //==========================

  const body = [];
  let lineaActual = null;
  let marcaActual = null;

  productosOrdenados.forEach((producto) => {
    const linea = producto.line?.name || "";
    const marca = producto.brandName || "";

    if (linea !== lineaActual) {
      lineaActual = linea;
      marcaActual = null;

      body.push([
        {
          content: `MARCA: ${linea}`,
          colSpan: 5,
          styles: {
            fillColor: DARK,
            textColor: WHITE,
            fontStyle: "bold",
            fontSize: 9,
            halign: "left",
            cellPadding: { top: 3.5, bottom: 3.5, left: 4, right: 3 },
          },
        },
      ]);
    }

    if (marca !== marcaActual) {
      marcaActual = marca;

      body.push([
        {
          content: `LÍNEA: ${marca}`,
          colSpan: 5,
          styles: {
            fillColor: PRIMARY_BG,
            textColor: PRIMARY,
            fontStyle: "bold",
            fontSize: 8,
            halign: "left",
            cellPadding: { top: 2.5, bottom: 2.5, left: 4, right: 3 },
          },
        },
      ]);
    }

    const precioNormal = Number(producto.finalPrice || producto.price || 0);
    const precioMayorista =
      precioNormal - Number(producto.quantityDiscount || 0);

    body.push([
      producto.productCode || "",
      producto.name || "",
      `Bs ${formatPrice(precioNormal)}`,
      `Bs ${formatPrice(precioMayorista)}`,
    ]);
  });

  autoTable(doc, {
    startY: 34,
    theme: "plain",
    head: [["CÓDIGO", "PRODUCTO", "PRECIO", "DESDE", "MAYORISTA"]],
    body,
    margin: { left: MARGIN, right: MARGIN, bottom: 18 },

    headStyles: {
      fillColor: WHITE,
      textColor: TEXT_SECONDARY,
      fontStyle: "bold",
      fontSize: 7.5,
      valign: "middle",
      cellPadding: { top: 3, bottom: 3, left: 3, right: 3 },
    },

    styles: {
      font: "helvetica",
      fontSize: 8.5,
      cellPadding: { top: 2.8, bottom: 2.8, left: 3, right: 3 },
      textColor: TEXT,
      valign: "middle",
      overflow: "linebreak",
    },

    columnStyles: {
      0: { cellWidth: 32, halign: "left", textColor: TEXT_SECONDARY },
      1: { cellWidth: 78, halign: "left" },
      2: { cellWidth: 28, halign: "right" },
      3: { cellWidth: 20, halign: "center", textColor: TEXT_SECONDARY },
      4: { cellWidth: 32, halign: "right" },
    },

    // Alineación de los títulos igual que su columna
    didParseCell(data) {
      if (data.section === "head") {
        const aligns = ["left", "left", "right", "center", "right"];
        data.cell.styles.halign = aligns[data.column.index];
        return;
      }

      if (data.section !== "body") return;

      // Ignorar filas de MARCA y LÍNEA
      if (data.cell.colSpan === 5) return;

      // Resaltar solo la columna "Mayorista"
      if (data.column.index === 4) {
        data.cell.styles.textColor = PRIMARY;
        data.cell.styles.fontStyle = "bold";
      }
    },

    // Solo líneas horizontales finas
    didDrawCell(data) {
      const { cell, section } = data;

      if (section === "head") {
        doc.setDrawColor(...PRIMARY);
        doc.setLineWidth(0.6);
        doc.line(
          cell.x,
          cell.y + cell.height,
          cell.x + cell.width,
          cell.y + cell.height,
        );
        return;
      }

      if (section === "body" && cell.colSpan !== 5) {
        doc.setDrawColor(...BORDER);
        doc.setLineWidth(0.2);
        doc.line(
          cell.x,
          cell.y + cell.height,
          cell.x + cell.width,
          cell.y + cell.height,
        );
      }
    },
  });

  //==========================
  // PIE DE PÁGINA
  //==========================

  const pages = doc.getNumberOfPages();

  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(MARGIN, pageHeight - 12, pageWidth - MARGIN, pageHeight - 12);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...TEXT_SECONDARY);

    doc.text("Lista de precios", MARGIN, pageHeight - 7);
    doc.text(`Página ${i} de ${pages}`, pageWidth - MARGIN, pageHeight - 7, {
      align: "right",
    });
  }

  window.open(doc.output("bloburl"), "_blank");
};