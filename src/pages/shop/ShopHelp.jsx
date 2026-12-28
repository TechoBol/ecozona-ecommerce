import { Link } from "react-router-dom";
import { Mail, MessageCircle, Phone, MapPin, LifeBuoy } from "lucide-react";
import { Main, Crumbs, PageTitle, PageLead } from "../../components/ui/shop/Layout.styles";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import LegalToc from "../../components/shop/LegalToc";
import { SOCIALS } from "../../components/shop/SocialIcons";
import {
  Layout,
  Prose,
  Summary,
  HelpActions,
  TopicLink,
  ContactGrid,
  Channel,
  FaqIntro,
} from "../../components/ui/shop/Legal.styles";
import { BUSINESS, STORE_RULES, supportMailLink, whatsappLink } from "../../utils/shopLegal";

/* ── Contacto y ayuda ──
   Arriba, los canales para comunicarse con la tienda (WhatsApp, teléfono,
   correo, tienda física). Debajo, qué hacer en cada problema común (pago,
   cancelación, daños, cambios, demoras, reembolsos, código de ingreso). Los plazos salen
   de utils/shopLegal para que coincidan siempre con los Términos. */

const SECTIONS = [
  { id: "contacto", title: "Contáctanos" },
  { id: "antes", title: "Qué tener a mano" },
  { id: "pago", title: "Pagué y no veo mi pedido" },
  { id: "cancelar", title: "Quiero cancelar" },
  { id: "danado", title: "Llegó dañado o incompleto" },
  { id: "cambio", title: "Quiero cambiar un producto" },
  { id: "demora", title: "Mi pedido no llega" },
  { id: "reembolso", title: "Devolución del dinero" },
  { id: "codigo", title: "No me llega el código" },
  { id: "datos", title: "Mis datos personales" },
];

// WhatsApp y correo de soporte con el tema ya escrito; el cliente completa el código
function Ask({ topic, subject }) {
  return (
    <HelpActions>
      <TopicLink href={whatsappLink(`Hola, ${topic}. Mi código de pedido es: `)} target="_blank" rel="noreferrer">
        <MessageCircle size={16} aria-hidden="true" />
        Escribir por WhatsApp
      </TopicLink>
      <TopicLink href={supportMailLink(subject, `Hola, ${topic}.\n\nCódigo de pedido: \n\n`)}>
        <Mail size={16} aria-hidden="true" />
        Enviar correo a soporte
      </TopicLink>
    </HelpActions>
  );
}

export default function ShopHelp() {
  useDocumentTitle("Contacto y ayuda · EcoZona");
  const hours = STORE_RULES.hours.replace(/^de l/, "L");

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Contacto y ayuda</span>
      </Crumbs>

      <div>
        <PageTitle>Contacto y ayuda</PageTitle>
        <PageLead>
          Escríbenos, llámanos o visítanos. Si tienes un problema con un pago, un pedido o un cambio, más abajo ves
          qué hacer.
        </PageLead>
      </div>

      <Layout>
        <LegalToc sections={SECTIONS} />

        <Prose>
          <section id="contacto">
            <h2>Contáctanos</h2>
            <p>
              Te atendemos {STORE_RULES.hours}. Si escribes fuera de ese horario, te respondemos el siguiente día hábil.
            </p>
            <ContactGrid>
              <Channel href={whatsappLink("Hola, quisiera consultar sobre ")} target="_blank" rel="noreferrer" $main>
                <MessageCircle size={22} aria-hidden="true" />
                <span>
                  <strong>WhatsApp</strong>
                  <span>{BUSINESS.phone}</span>
                  <small>Lo más rápido para consultas, precios y pedidos</small>
                </span>
              </Channel>
              <Channel href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>
                <Phone size={22} aria-hidden="true" />
                <span>
                  <strong>Llámanos</strong>
                  <span>{BUSINESS.phone}</span>
                  <small>En horario de atención</small>
                </span>
              </Channel>
              <Channel href={`mailto:${BUSINESS.email}`}>
                <Mail size={22} aria-hidden="true" />
                <span>
                  <strong>Correo</strong>
                  <span>{BUSINESS.email}</span>
                  <small>Consultas generales y cotizaciones</small>
                </span>
              </Channel>
              <Channel href={supportMailLink("Necesito ayuda con mi pedido")}>
                <LifeBuoy size={22} aria-hidden="true" />
                <span>
                  <strong>Soporte de pedidos</strong>
                  <span>{BUSINESS.supportEmail}</span>
                  <small>Pagos, cancelaciones, cambios y devoluciones</small>
                </span>
              </Channel>
              <Channel href={BUSINESS.mapUrl} target="_blank" rel="noreferrer" $wide>
                <MapPin size={22} aria-hidden="true" />
                <span>
                  <strong>Visítanos</strong>
                  <span>{BUSINESS.address}</span>
                  <small>{hours}</small>
                  <small>Ver en el mapa</small>
                </span>
              </Channel>
            </ContactGrid>
            {SOCIALS.length > 0 && (
              <>
                <h3>Síguenos</h3>
                <p>Mira los productos nuevos, ofertas y videos de cómo se usan.</p>
                <ContactGrid>
                  {SOCIALS.map(({ key, label, url, Icon }) => (
                    <Channel key={key} href={url} target="_blank" rel="noreferrer">
                      <Icon size={22} />
                      <span>
                        <strong>{label}</strong>
                        <small>Ver EcoZona en {label}</small>
                      </span>
                    </Channel>
                  ))}
                </ContactGrid>
              </>
            )}
          </section>

          <FaqIntro>
            <h2>Preguntas frecuentes</h2>
            <p>Qué hacer si algo salió mal con tu compra</p>
          </FaqIntro>

          <section id="antes">
            <h2>Qué tener a mano</h2>
            <p>Para resolverlo en un solo mensaje, envíanos:</p>
            <ul>
              <li>
                <b>El código del pedido</b>. Lo ves en <Link to="/pedidos">Mis pedidos</Link> y en tu recibo.
              </li>
              <li>
                <b>La captura del comprobante del banco</b>, si el problema es con un pago.
              </li>
              <li>
                <b>Fotos del producto y del empaque</b>, si algo llegó dañado, incompleto o distinto.
              </li>
            </ul>
          </section>

          <section id="pago">
            <h2>Pagué y no veo mi pedido</h2>
            <ul>
              <li>
                <b>No vuelvas a pagar.</b> Cada QR es para un solo pago.
              </li>
              <li>
                Revisa <Link to="/pedidos">Mis pedidos</Link> con el mismo correo con el que compraste; a veces tarda
                unos segundos en aparecer.
              </li>
              <li>
                Si no aparece, escríbenos con la captura del comprobante (monto, fecha y hora). Lo buscamos con el
                banco y registramos tu pedido o te devolvemos el dinero.
              </li>
            </ul>
            <Ask topic="pagué y no veo mi pedido" subject="Pagué y no veo mi pedido" />
          </section>

          <section id="cancelar">
            <h2>Quiero cancelar mi pedido</h2>
            <p>
              Escríbenos lo antes posible con el código del pedido. Si todavía no salió a entregar ni está listo para
              retirar, lo cancelamos y te devolvemos todo lo pagado. Si ya salió, lo vemos contigo caso por caso.
            </p>
            <Ask topic="quiero cancelar mi pedido" subject="Cancelar pedido" />
          </section>

          <section id="danado">
            <h2>Llegó dañado, incompleto o distinto</h2>
            <ul>
              <li>Si puedes, avísale al repartidor en el momento.</li>
              <li>
                Escríbenos ese mismo día, o dentro de los {STORE_RULES.returnDays} días de recibirlo, con fotos del
                producto y del empaque.
              </li>
              <li>Te lo cambiamos por otro igual o te devolvemos su valor, como prefieras.</li>
            </ul>
            <Ask topic="mi pedido llegó dañado o incompleto" subject="Pedido dañado o incompleto" />
          </section>

          <section id="cambio">
            <h2>Quiero cambiar un producto</h2>
            <p>
              Puedes pedir un cambio dentro de los {STORE_RULES.returnDays} días de recibirlo, si el producto está sin
              uso, completo y en su empaque original. Los cambios se hacen en la sucursal desde la que salió el
              pedido, o coordinamos el retiro contigo. Si el cambio es porque cambiaste de opinión, el costo del envío
              no se devuelve.
            </p>
            <Ask topic="quiero cambiar un producto" subject="Cambio de producto" />
          </section>

          <section id="demora">
            <h2>Mi pedido no llega</h2>
            <ul>
              <li>
                Mira el estado en <Link to="/pedidos">Mis pedidos</Link>: pendiente, preparando, en camino o listo para
                retirar.
              </li>
              <li>
                El tiempo estimado de entrega es {STORE_RULES.deliveryTime}, dentro del horario de atención.
              </li>
              <li>Si ya pasó ese tiempo, escríbenos con el código y te decimos dónde está.</li>
            </ul>
            <Ask topic="mi pedido no llega" subject="Mi pedido no llega" />
          </section>

          <section id="reembolso">
            <h2>Devolución del dinero</h2>
            <ul>
              <li>
                Cuando se aprueba una devolución, te pedimos por WhatsApp los datos de tu cuenta y te transferimos en
                un plazo de hasta {STORE_RULES.refundDays} días hábiles.
              </li>
              <li>
                <b>Nunca te pediremos contraseñas, PIN ni códigos de tu banco.</b> Si alguien te los pide en nombre de
                EcoZona, no los compartas.
              </li>
            </ul>
            <Ask topic="consulto por la devolución de mi dinero" subject="Devolución del dinero" />
          </section>

          <section id="codigo">
            <h2>No me llega el código para entrar</h2>
            <ul>
              <li>Revisa que el correo esté bien escrito.</li>
              <li>Busca en las carpetas de spam o promociones.</li>
              <li>Espera un minuto y pide un código nuevo; el anterior deja de valer.</li>
              <li>
                Si sigue sin llegar, escríbenos a{" "}
                <a href={supportMailLink("No me llega el código para entrar")}>{BUSINESS.supportEmail}</a> o por
                WhatsApp.
              </li>
            </ul>
          </section>

          <section id="datos">
            <h2>Mis datos personales</h2>
            <p>
              Para ver, corregir o borrar tus datos, escribe a{" "}
              <a href={`mailto:${BUSINESS.privacyEmail}`}>{BUSINESS.privacyEmail}</a> desde el correo de tu cuenta. Más
              detalles en la <Link to="/privacidad">Política de privacidad</Link>.
            </p>
            <p>
              Las reglas completas de envíos, cancelaciones y devoluciones están en los{" "}
              <Link to="/terminos">Términos y condiciones</Link>.
            </p>
          </section>
        </Prose>
      </Layout>
    </Main>
  );
}
