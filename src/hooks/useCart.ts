import { useState } from "react";
import { useLoginStore } from "../components/store/loginStore";
import { createSaleService } from "../services/cartService";
import { useAmazonS3 } from "./useAmazonS3";
import { generarPDF } from "../components/pdf/generarPDF.jsx";
import { errorToast } from "../services/toasts";

export const useCart = () => {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { token, fullName } = useLoginStore();
  const { uploadPDF } = useAmazonS3();

  const createSale = async (
    data: any,
    cartItems: any[],
    subtotal: number,
    discount: number,
    total: number
  ) => {
    try {
      setLoading(true);
      setError(null);

      // El locationId ya viene armado en "data" desde Cart.jsx, tomado de
      // la sucursal en la que el usuario está parado ahora mismo
      // (branchStore.selectedLocation), NO de la sucursal asignada al
      // usuario en el sistema. Antes esta línea lo pisaba con
      // useLoginStore().location.id, que es exactamente el bug reportado.
      const venta = await createSaleService(data, token);

      // 2-4. PDF y subida. La venta YA existe: si esto falla NO es un error
      // de la venta (si se mostrara así, el vendedor reintenta y la duplica).
      try {
        const pdfBlob = generarPDF(
          venta.sale,
          fullName,
          cartItems,
          subtotal,
          discount,
          total,
        );
        const file = new File(
          [pdfBlob],
          `venta_${venta.sale.code}.pdf`,
          { type: "application/pdf" }
        );
        await uploadPDF(file, venta.sale.code);
      } catch (pdfError) {
        console.error("No se pudo generar o subir el PDF de la venta", pdfError);
        errorToast(`La venta ${venta.sale.code} se registró, pero no se pudo guardar su PDF.`);
      }

      return venta.sale;
    } catch (err) {
      setError("Error creando venta");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    createSale,
    loading,
    error,
  };
};