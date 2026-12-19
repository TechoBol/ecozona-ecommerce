/* Datos de la empresa y reglas de la tienda que usan las páginas legales
   (/privacidad y /terminos). Se llenan UNA vez acá.

   Si cambia algo (horario, plazos, contacto), actualizar también la fecha
   UPDATED de ShopPrivacy.jsx y ShopTerms.jsx. Conviene que un abogado revise
   los textos antes de publicar. */

export const BUSINESS = {
  legalName: "ECOZONA",
  address: "Calle Esteban Arce esq. Ladislao Cabrera, Cochabamba, Bolivia",
  // ubicación de la tienda principal (abre el mapa)
  mapUrl: "https://www.google.com/maps?q=-17.397332271378726,-66.15574507554473",
  // consultas generales
  email: "contacto@ecozonabolivia.com",
  // soporte de pedidos: pagos, cancelaciones, cambios, devoluciones, reclamos
  supportEmail: "soporte@ecozonabolivia.com",
  // pedidos sobre datos personales (acceso, corrección, eliminación)
  privacyEmail: "privacidad@ecozonabolivia.com",
  phone: "+591 75604024",
  // mismo número en WhatsApp, solo dígitos con código de país
  whatsapp: "59175604024",
  // redes sociales: pegar el enlace de cada página. Si queda vacío, no se muestra.
  social: {
    facebook: "https://www.facebook.com/share/155c78V89Dv/",
    tiktok: "https://www.tiktok.com/@ecozona.bolivia",
  },
};

// enlace de WhatsApp con un mensaje ya escrito (el cliente solo lo envía)
export const whatsappLink = (text) =>
  `https://wa.me/${BUSINESS.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

// correo a soporte con asunto y texto ya escritos
export const supportMailLink = (subject, body) => {
  const params = [
    subject && `subject=${encodeURIComponent(subject)}`,
    body && `body=${encodeURIComponent(body)}`,
  ].filter(Boolean);
  return `mailto:${BUSINESS.supportEmail}${params.length ? `?${params.join("&")}` : ""}`;
};

export const STORE_RULES = {
  // horario en que se preparan y despachan pedidos en línea
  hours: "de lunes a viernes de 8:00 a 18:00 y los sábados de 8:00 a 15:00",
  // tiempo estimado de entrega a domicilio (en horario de atención)
  deliveryTime: "el mismo día o el siguiente día hábil",
  // días que se guarda un pedido listo para retirar antes de anularlo
  pickupDays: "7",
  // días para pedir un cambio o devolución desde que lo recibes
  returnDays: "7",
  // días hábiles para devolver el dinero una vez aprobado
  refundDays: "10",
};
