import styled from "styled-components";
import { MessageCircle, Share2 } from "lucide-react";
import { ShareButton } from "../ui/shop/ProductPage.styles";
import { shareProduct, whatsappShareLink } from "../../utils/shareProduct";

const Row = styled.div`
  align-self: flex-start;
  margin-left: -8px;
  display: flex;
  align-items: center;
  gap: 4px;

  > * {
    margin-top: 0;
  }
  /* solo ícono: botón cuadrado */
  > button[aria-label] {
    width: 36px;
    padding: 0;
    justify-content: center;
  }
`;

const WhatsAppLink = styled(ShareButton).attrs({ as: "a" })`
  text-decoration: none;
`;

/* "WhatsApp" abre WhatsApp con un mensaje ya escrito (nombre, precio y link:
   el link va al final para que WhatsApp arme la tarjeta con la foto).
   "Compartir" abre el menú del teléfono para las demás apps; con `compact`
   queda solo el ícono (vista rápida, donde hay poco espacio). */
export default function ShareActions({ product, compact = false }) {
  return (
    <Row>
      <WhatsAppLink href={whatsappShareLink(product)} target="_blank" rel="noreferrer">
        <MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />
        WhatsApp
      </WhatsAppLink>
      <ShareButton
        type="button"
        onClick={() => shareProduct(product)}
        aria-label={compact ? "Compartir" : undefined}
        title={compact ? "Compartir" : undefined}
      >
        <Share2 size={18} strokeWidth={1.75} aria-hidden="true" />
        {!compact && "Compartir"}
      </ShareButton>
    </Row>
  );
}
