import { useLoginStore } from "../components/store/loginStore";
import { useAmazonS3 } from "./useAmazonS3";
import { generarPDF } from "../components/pdf/generarPDF.jsx";

const personName = (person: any): string =>
  person ? `${person.name ?? ""} ${person.lastName ?? ""}`.trim() : "";

/* Regenera el PDF de una venta ya existente (después de cambiar el pago, la
   fecha o anularla). El cajero del PDF es SIEMPRE el vendedor de la venta,
   no quien hace el cambio (gerencia); quien anula va en "anulado por". */
export function useRegeneratePdf() {
  const { fullName } = useLoginStore();
  const { uploadPDF } = useAmazonS3();

  const regeneratePdf = async (sale: any) => {

    const cartItems = sale.details.map((detail: any) => ({
      productCode: detail.product.productCode,
      name: detail.product.name,
      quantity: detail.quantity,
      finalPrice: detail.price,
    }));

    const subtotal = sale.details.reduce(
      (sum: number, d: any) => sum + d.price * d.quantity,
      0
    );
    const discount = subtotal - sale.total;

    // Datos de anulación
    const cancellationData = sale.status === "CANCELLED"
      ? {
        cancelReason: sale.cancelReason,
        cancelledAt: sale.cancelledAt,
        cancelledBy: personName(sale.cancelledBy) || fullName,
      }
      : null;

    const seller = personName(sale.employee);
    if (!seller) {
      // sin el vendedor no se regenera: un PDF con otro nombre sería peor
      throw new Error("No se pudo regenerar el PDF: la venta no trae el vendedor");
    }

    const pdfBlob = generarPDF(
      sale,
      seller,
      cartItems,
      subtotal,
      discount,
      sale.total,
      cancellationData,
    );

    const file = new File(
      [pdfBlob],
      `venta_${sale.code}.pdf`,
      { type: "application/pdf" }
    );

    await uploadPDF(file, sale.code);
  };

  return { regeneratePdf };
}