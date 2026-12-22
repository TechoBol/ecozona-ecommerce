import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { theme } from "../ui/Theme";

// "#F20505" -> [242, 5, 5]
const hexToRgb = (hex) => {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

const c = theme.palette;
const PRIMARY = hexToRgb(c.primary);
const PRIMARY_BG = hexToRgb(c.primaryBg);
const TEXT = hexToRgb(c.text);
const TEXT_SECONDARY = hexToRgb(c.textSecondary);
const BORDER = hexToRgb(c.divider);
const DANGER = hexToRgb(c.errorStrong);
const WHITE = [255, 255, 255];

const money = (v) => `Bs ${Number(v || 0).toFixed(2)}`;

const PAYMENT_LABEL = { Qr: "QR", Deposito: "Depósito", Efectivo: "Efectivo" };

export const numeroALetras = (num) => {
  const unidades = [
    "",
    "uno",
    "dos",
    "tres",
    "cuatro",
    "cinco",
    "seis",
    "siete",
    "ocho",
    "nueve",
    "diez",
    "once",
    "doce",
    "trece",
    "catorce",
    "quince",
    "dieciséis",
    "diecisiete",
    "dieciocho",
    "diecinueve",
  ];
  const decenas = [
    "",
    "",
    "veinte",
    "treinta",
    "cuarenta",
    "cincuenta",
    "sesenta",
    "setenta",
    "ochenta",
    "noventa",
  ];
  const centenas = [
    "",
    "cien",
    "doscientos",
    "trescientos",
    "cuatrocientos",
    "quinientos",
    "seiscientos",
    "setecientos",
    "ochocientos",
    "novecientos",
  ];

  if (num === 0) return "cero bolivianos";

  const entero = Math.floor(num);
  const decimales = Math.round((num - entero) * 100);

  const convertirGrupo = (n) => {
    if (n === 0) return "";
    if (n < 20) return unidades[n];

    if (n < 100) {
      const d = Math.floor(n / 10);
      const u = n % 10;

      if (n < 30) return u === 0 ? "veinte" : `veinti${unidades[u]}`;
      return u === 0 ? decenas[d] : `${decenas[d]} y ${unidades[u]}`;
    }

    if (n === 100) return "cien";

    const c = Math.floor(n / 100);
    const resto = n % 100;

    return resto === 0
      ? centenas[c]
      : `${centenas[c]} ${convertirGrupo(resto)}`;
  };

  const convertir = (n) => {
    if (n < 1000) return convertirGrupo(n);

    if (n < 1_000_000) {
      const miles = Math.floor(n / 1000);
      const resto = n % 1000;

      const prefijo = miles === 1 ? "mil" : `${convertirGrupo(miles)} mil`;

      return resto === 0 ? prefijo : `${prefijo} ${convertirGrupo(resto)}`;
    }

    const millones = Math.floor(n / 1_000_000);
    const resto = n % 1_000_000;

    const prefijo =
      millones === 1 ? "un millón" : `${convertirGrupo(millones)} millones`;

    return resto === 0 ? prefijo : `${prefijo} ${convertir(resto)}`;
  };

  const sufijo =
    decimales > 0
      ? ` con ${String(decimales).padStart(2, "0")}/100 bolivianos`
      : " bolivianos";

  return `${convertir(entero)}${sufijo}`;
};

/** @param {any} [cancellationData] datos de anulación (o null) */
export const generarPDF = (
  venta,
  cajero,
  cartItems,
  subtotal,
  discount,
  total,
  cancellationData = null,
) => {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageWidth - margin * 2;
  const dobleCopia = (cartItems?.length || 0) < 10;

  // Recorta un texto con "…" para que quepa en un ancho
  const fit = (txt, w) => {
    let s = String(txt ?? "—");
    if (doc.getTextWidth(s) <= w) return s;
    while (s.length > 1 && doc.getTextWidth(`${s}…`) > w) s = s.slice(0, -1);
    return `${s}…`;
  };

  const dibujarNota = ({ offsetY = 0, titulo = "", compacta = false }) => {
    const noteH = compacta ? 148.5 : pageHeight;

    // ── ENCABEZADO ──
    doc.setFillColor(...PRIMARY);
    doc.rect(0, offsetY, pageWidth, 2.5, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(...TEXT_SECONDARY);
    doc.text("ECOZONA  ·  VENTAS", margin, offsetY + 9);

    doc.setFontSize(compacta ? 13 : 15);
    doc.setTextColor(...TEXT);
    doc.text("Nota de entrega", margin, offsetY + 16);

    // Etiqueta de copia (CLIENTE / ARCHIVO)
    const copia = titulo.replace(/[()]/g, "");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    const pillW = doc.getTextWidth(copia) + 8;
    const pillX = pageWidth - margin - pillW;

    doc.setFillColor(...PRIMARY_BG);
    doc.roundedRect(pillX, offsetY + 10.5, pillW, 6, 3, 3, "F");
    doc.setTextColor(...PRIMARY);
    doc.text(copia, pillX + pillW / 2, offsetY + 14.6, { align: "center" });

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(margin, offsetY + 20, pageWidth - margin, offsetY + 20);

    // ── DATOS (4 columnas) ──
    const info = [
      ["NRO. RECIBO", venta.code],
      ["FECHA", new Date(venta.date).toLocaleString("es-BO")],
      ["CLIENTE", venta.customerName || "Consumidor final"],
      ["RAZÓN SOCIAL", venta.customerNit?.companyName],
      ["CI/NIT", venta.customerDocument],
      ["TELÉFONO", venta.customerPhone],
      ["CAJERO", cajero],
      ["FORMA DE PAGO", PAYMENT_LABEL[venta.typeSale] || "Efectivo"],
      ["TRANSACCIÓN", venta.transactionNumber],
      ["SUCURSAL", venta.location?.name],
      ["TIPO", venta.type || "Presencial"],
    ];

    const COLS = 4;
    const ROW_H = compacta ? 9 : 11;
    const colW = contentW / COLS;
    const gridTop = offsetY + 27;

    info.forEach(([label, value], i) => {
      const x = margin + colW * (i % COLS);
      const y = gridTop + Math.floor(i / COLS) * ROW_H;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(6);
      doc.setTextColor(...TEXT_SECONDARY);
      doc.text(label, x, y);

      doc.setFontSize(7.5);
      doc.setTextColor(...TEXT);
      doc.text(fit(value || "—", colW - 4), x, y + 4);
    });

    const rows = Math.ceil(info.length / COLS);
    const gridEnd = gridTop + (rows - 1) * ROW_H + 4;

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(margin, gridEnd + 3.5, pageWidth - margin, gridEnd + 3.5);

    let tableStartY = gridEnd + 8;

    // ── DIRECCIÓN / GLOSA (solo si existen) ──
    const extras = [];
    if (venta.customerAddress) extras.push(["DIRECCIÓN", venta.customerAddress]);
    if (venta.customerNote) extras.push(["GLOSA", venta.customerNote]);

    if (extras.length) {
      const noteTop = gridEnd + 9;
      const blockW = contentW / extras.length;
      const maxLines = compacta ? 2 : 4;
      let maxH = 0;

      extras.forEach(([label, text], i) => {
        const x = margin + blockW * i;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(6);
        doc.setTextColor(...TEXT_SECONDARY);
        doc.text(label, x, noteTop);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(7.5);
        doc.setTextColor(...TEXT);
        const lines = doc
          .splitTextToSize(String(text), blockW - 6)
          .slice(0, maxLines);
        doc.text(lines, x, noteTop + 4);

        maxH = Math.max(maxH, 4 + lines.length * 3.4);
      });

      const lineY = noteTop + maxH;
      doc.setDrawColor(...BORDER);
      doc.line(margin, lineY, pageWidth - margin, lineY);

      tableStartY = lineY + 4;
    }

    // ── TABLA ──
    const tableData = (venta.details || []).map((detail) => [
      detail.product?.productCode || "—",
      detail.product?.name || "—",
      String(detail.quantity),
      money(detail.price),
      money(detail.price * detail.quantity),
    ]);

    autoTable(doc, {
      startY: tableStartY,
      theme: "plain",
      head: [["CÓDIGO", "PRODUCTO", "CANT.", "PRECIO UNIT.", "SUBTOTAL"]],
      body: tableData,
      margin: { left: margin, right: margin },

      styles: {
        font: "helvetica",
        fontSize: compacta ? 7 : 8,
        textColor: TEXT,
        cellPadding: compacta ? 1.2 : 2.2,
        valign: "middle",
        overflow: "linebreak",
      },

      headStyles: {
        fillColor: WHITE,
        textColor: TEXT_SECONDARY,
        fontStyle: "bold",
        fontSize: 6,
      },

      columnStyles: {
        0: { cellWidth: 28, textColor: TEXT_SECONDARY },
        1: { cellWidth: "auto" },
        2: { cellWidth: 18, halign: "center" },
        3: { cellWidth: 30, halign: "right" },
        4: { cellWidth: 30, halign: "right", fontStyle: "bold" },
      },

      didParseCell(data) {
        if (data.section === "head") {
          const aligns = ["left", "left", "center", "right", "right"];
          data.cell.styles.halign = aligns[data.column.index];
        }
      },

      didDrawCell(data) {
        const { cell, section } = data;
        const bottom = cell.y + cell.height;

        if (section === "head") {
          doc.setDrawColor(...PRIMARY);
          doc.setLineWidth(0.6);
        } else if (section === "body") {
          doc.setDrawColor(...BORDER);
          doc.setLineWidth(0.2);
        } else {
          return;
        }

        doc.line(cell.x, bottom, cell.x + cell.width, bottom);
      },
    });

    const finalY = doc.lastAutoTable.finalY || 80;

    // ── TOTALES (derecha) ──
    const totalsTop = finalY + 7;
    const totalsW = 62;
    const tx = pageWidth - margin - totalsW;
    const right = pageWidth - margin;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...TEXT_SECONDARY);
    // ecommerce: el envío va en lugar del descuento (allá no hay descuento)
    const deliveryFee = Number(venta?.deliveryFee) || 0;
    doc.text("Subtotal", tx, totalsTop);
    doc.text(deliveryFee > 0 ? "Envío" : "Descuento", tx, totalsTop + 4.5);

    doc.setTextColor(...TEXT);
    doc.text(money(subtotal), right, totalsTop, { align: "right" });
    doc.text(money(deliveryFee > 0 ? deliveryFee : discount), right, totalsTop + 4.5, { align: "right" });

    doc.setDrawColor(...PRIMARY);
    doc.setLineWidth(0.6);
    doc.line(tx, totalsTop + 7.5, right, totalsTop + 7.5);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(...TEXT_SECONDARY);
    doc.text("TOTAL", tx, totalsTop + 13);

    doc.setFontSize(11);
    doc.setTextColor(...PRIMARY);
    doc.text(money(total), right, totalsTop + 13, { align: "right" });

    // ── SON (izquierda) ──
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6);
    doc.setTextColor(...TEXT_SECONDARY);
    doc.text("SON", margin, totalsTop);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(7.5);
    doc.setTextColor(...TEXT);
    const letras = doc.splitTextToSize(numeroALetras(total), tx - margin - 8);
    doc.text(letras, margin, totalsTop + 4);

    // ── SELLO DE ANULACIÓN ──
    if (cancellationData) {
      // Marca de agua diagonal
      doc.saveGraphicsState();
      doc.setGState(new doc.GState({ opacity: 0.1 }));
      doc.setTextColor(...DANGER);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(compacta ? 60 : 72);
      doc.text("ANULADO", pageWidth / 2, offsetY + (compacta ? 85 : pageHeight / 2), {
        align: "center",
        angle: 45,
      });
      doc.restoreGraphicsState();

      // Datos al pie de la nota
      const fechaAnulacion = new Date(
        cancellationData.cancelledAt,
      ).toLocaleString("es-BO");

      const boxY = offsetY + noteH - (compacta ? 12 : 22);

      doc.setDrawColor(...DANGER);
      doc.setLineWidth(0.3);
      doc.line(margin, boxY - 4, pageWidth - margin, boxY - 4);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(...DANGER);
      doc.text("VENTA ANULADA", margin, boxY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.text(
        fit(
          `Motivo: ${cancellationData.cancelReason || "—"}   ·   Anulado por: ${
            cancellationData.cancelledBy || "—"
          }   ·   Fecha: ${fechaAnulacion}`,
          contentW,
        ),
        margin,
        boxY + 4.5,
      );
    }

    doc.setTextColor(...TEXT);
  };

  if (dobleCopia) {
    dibujarNota({ offsetY: 0, titulo: "(CLIENTE)", compacta: true });

    const mitadHoja = 148.5;

    doc.setDrawColor(...TEXT_SECONDARY);
    doc.setLineWidth(0.2);
    doc.setLineDashPattern([2, 2], 0);
    doc.line(margin, mitadHoja, pageWidth - margin, mitadHoja);
    doc.setLineDashPattern([], 0);

    dibujarNota({ offsetY: mitadHoja, titulo: "(ARCHIVO)", compacta: true });
  } else {
    dibujarNota({ offsetY: 0, titulo: "(CLIENTE)", compacta: false });

    doc.addPage();

    dibujarNota({ offsetY: 0, titulo: "(ARCHIVO)", compacta: false });
  }

  const blob = doc.output("blob");
  const url = URL.createObjectURL(blob);

  window.open(url, "_blank");

  return blob;
};