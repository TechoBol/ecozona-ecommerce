import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { theme } from "../ui/Theme";

// "#F20505" -> [242, 5, 5]
const hexToRgb = (hex) => {
    const h = hex.replace("#", "");
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
};

export const generarInventoryPDF = (item, location, getStock) => {
    const doc = new jsPDF({ orientation: "landscape" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 14;
    const safeProducts = Array.isArray(item) ? item : [];

    const c = theme.colors;
    const PRIMARY = hexToRgb(c.primary);
    const TEXT = hexToRgb(c.text);
    const TEXT_SECONDARY = hexToRgb(c.textSecondary);
    const BORDER = hexToRgb(c.divider);
    const WHITE = [255, 255, 255];

    const fecha = new Date().toLocaleString("es-BO");
    const stockTotal = safeProducts.reduce((acc, p) => acc + getStock(p), 0);

    // ── ENCABEZADO ──
    doc.setFillColor(...PRIMARY);
    doc.rect(0, 0, pageWidth, 3, "F");

    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.setTextColor(...TEXT);
    doc.text("Reporte de inventario", margin, 17);

    // ── DATOS (4 bloques: etiqueta gris arriba, valor abajo) ──
    const stats = [
        ["SUCURSAL", location?.name || "General"],
        ["TOTAL PRODUCTOS", `${safeProducts.length} ítems`],
        ["STOCK TOTAL", `${stockTotal} unidades`],
        ["FECHA", fecha],
    ];

    const colW = (pageWidth - margin * 2) / stats.length;

    stats.forEach(([label, value], i) => {
        const x = margin + colW * i;

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(...TEXT_SECONDARY);
        doc.text(label, x, 27);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(...TEXT);
        doc.text(String(value), x, 33);
    });

    doc.setDrawColor(...BORDER);
    doc.setLineWidth(0.3);
    doc.line(margin, 38, pageWidth - margin, 38);

    // ── TABLA ──
    const tableData = safeProducts.map((p) => [
        p.productCode || "—",
        p.name || "—",
        p.line?.name || "—",
        p.brandName || "—",
        String(getStock(p)),
        "", // Físico
        "", // Diferencia
        "", // Observaciones
    ]);

    const FILL_COLS = [5, 6, 7]; // columnas para escribir a mano

    autoTable(doc, {
        startY: 43,
        theme: "plain",
        head: [["CÓDIGO", "NOMBRE", "LÍNEA", "MARCA", "STOCK", "FÍSICO", "DIFERENCIA", "OBSERVACIONES"]],
        body: tableData,
        margin: { left: margin, right: margin, bottom: 16 },

        styles: {
            font: "helvetica",
            fontSize: 8.5,
            textColor: TEXT,
            valign: "middle",
            minCellHeight: 9,
            cellPadding: { top: 2.5, bottom: 2.5, left: 3, right: 3 },
            overflow: "linebreak",
        },

        headStyles: {
            fillColor: WHITE,
            textColor: TEXT_SECONDARY,
            fontStyle: "bold",
            fontSize: 7.5,
            minCellHeight: 8,
        },

        columnStyles: {
            0: { cellWidth: 28, textColor: TEXT_SECONDARY },
            1: { cellWidth: 70 },
            2: { cellWidth: 28 },
            3: { cellWidth: 28 },
            4: { cellWidth: 18, halign: "center", fontStyle: "bold" },
            5: { cellWidth: 20, halign: "center" },
            6: { cellWidth: 24, halign: "center" },
            7: { cellWidth: 53 },
        },

        didParseCell(data) {
            if (data.section === "head") {
                // Las columnas a llenar se resaltan en rojo
                if (FILL_COLS.includes(data.column.index)) {
                    data.cell.styles.textColor = PRIMARY;
                }
                if ([4, 5, 6].includes(data.column.index)) {
                    data.cell.styles.halign = "center";
                }
            }
        },

        didDrawCell(data) {
            const { cell, section, column } = data;

            if (section === "head") {
                doc.setDrawColor(...PRIMARY);
                doc.setLineWidth(0.6);
                doc.line(cell.x, cell.y + cell.height, cell.x + cell.width, cell.y + cell.height);
                return;
            }

            if (section !== "body") return;

            doc.setDrawColor(...BORDER);
            doc.setLineWidth(0.2);

            if (FILL_COLS.includes(column.index)) {
                // Casilla completa para escribir
                doc.rect(cell.x, cell.y, cell.width, cell.height);
            } else {
                doc.line(cell.x, cell.y + cell.height, cell.x + cell.width, cell.y + cell.height);
            }
        },
    });

    // ── PIE DE PÁGINA ──
    const pages = doc.getNumberOfPages();

    for (let i = 1; i <= pages; i++) {
        doc.setPage(i);

        doc.setDrawColor(...BORDER);
        doc.setLineWidth(0.3);
        doc.line(margin, pageHeight - 12, pageWidth - margin, pageHeight - 12);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(...TEXT_SECONDARY);
        doc.text(`Generado el ${fecha}`, margin, pageHeight - 7);
        doc.text(`Página ${i} de ${pages}`, pageWidth - margin, pageHeight - 7, { align: "right" });
    }

    doc.save(
        `inventario_${location?.name || "general"}_${new Date()
            .toLocaleDateString("es-BO")
            .replace(/\//g, "-")}.pdf`
    );
};