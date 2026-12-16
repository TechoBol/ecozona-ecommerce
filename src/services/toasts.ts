import { toast } from "./alerts";

/* Avisos cortos del sistema (misma firma de siempre; ahora con el diseño
   de Ecozona en lugar de SweetAlert2). Ver services/alerts.ts. */

const successToast = (message: string) => {
  toast({ message, tone: "success", duration: 2000 });
};

const errorToast = (message: string) => {
  toast({ message, tone: "danger", duration: 3500 });
};

const notificationToast = (message: string) => {
  toast({ message, tone: "neutral", duration: 5000 });
};

export { successToast, errorToast, notificationToast };
