import { Link } from "react-router-dom";
import { Main, Crumbs, PageTitle, PageLead } from "../../components/ui/shop/Layout.styles";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import LegalToc from "../../components/shop/LegalToc";
import { Layout, Prose, Summary, ContactCard } from "../../components/ui/shop/Legal.styles";
import { BUSINESS, STORE_RULES } from "../../utils/shopLegal";

/* ── Términos y condiciones de la tienda en línea ──
   Reflejan cómo funciona hoy la tienda: precios y ofertas que calcula el
   servidor, stock por sucursal, pago solo por QR, envío por distancia o
   retiro, y los estados del pedido (ver backend: fulfillment.service). Si
   cambia una regla, actualizar el texto y la fecha.

   Datos de la empresa y plazos en utils/shopLegal (completar ahí). */

const UPDATED = "12 de diciembre de 2026";

const SECTIONS = [
  { id: "aceptacion", title: "Aceptación" },
  { id: "cuenta", title: "Tu cuenta" },
  { id: "productos", title: "Productos y disponibilidad" },
  { id: "precios", title: "Precios y ofertas" },
  { id: "pago", title: "Pago" },
  { id: "entrega", title: "Envío y retiro" },
  { id: "cancelaciones", title: "Cancelaciones" },
  { id: "devoluciones", title: "Cambios y devoluciones" },
  { id: "responsabilidad", title: "Responsabilidad" },
  { id: "uso", title: "Uso de la tienda" },
  { id: "ley", title: "Ley aplicable y reclamos" },
  { id: "contacto", title: "Contacto" },
];

export default function ShopTerms() {
  useDocumentTitle("Términos y condiciones · EcoZona");

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Términos y condiciones</span>
      </Crumbs>

      <div>
        <PageTitle>Términos y condiciones</PageTitle>
        <PageLead>Última actualización: {UPDATED}</PageLead>
      </div>

      <Layout>
        <LegalToc sections={SECTIONS} />

        <Prose>
          <Summary>
            <p>
              En resumen: pagas con QR al precio que ves en el carrito, eliges envío o retiro en la sucursal, y sigues
              tu pedido en &quot;Mis pedidos&quot;. Si no podemos entregarlo o se cancela, te devolvemos el dinero.
            </p>
          </Summary>

          <section id="aceptacion">
            <h2>Aceptación</h2>
            <p>
              Estos términos regulan las compras en la tienda en línea EcoZona, operada por <b>{BUSINESS.legalName}</b>,
              ubicada en {BUSINESS.address}. Al hacer un pedido aceptas estos términos y
              nuestra <Link to="/privacidad">Política de privacidad</Link>.
            </p>
            <p>
              Para comprar debes ser mayor de 18 años o hacerlo con autorización de tu madre, padre o tutor.
            </p>
          </section>

          <section id="cuenta">
            <h2>Tu cuenta</h2>
            <p>
              Puedes entrar con tu correo: te enviamos un código de un solo uso, sin contraseñas. Con una cuenta ves tus
              pedidos, su estado y tus recibos en &quot;Mis pedidos&quot;, y guardas tus favoritos.
            </p>
            <p>
              Cuida el acceso a tu correo: quien pueda leerlo puede entrar a tu cuenta. Si crees que alguien entró sin
              permiso, avísanos. Los datos que nos das (nombre, teléfono, dirección) deben ser verdaderos para poder
              entregarte el pedido.
            </p>
          </section>

          <section id="productos">
            <h2>Productos y disponibilidad</h2>
            <ul>
              <li>
                Los productos y el stock que ves son los de la <b>sucursal que elegiste</b>. Si cambias de sucursal,
                tu carrito se ajusta a lo que hay en la nueva.
              </li>
              <li>
                Agregar productos al carrito <b>no los reserva</b>. El stock se confirma al momento de pagar; si
                mientras tanto un producto se agotó o bajó su cantidad, te avisamos y ajustamos el carrito antes de
                cobrarte.
              </li>
              <li>
                Las fotos son de referencia. Colores, diseños y medidas pueden variar levemente según el lote del
                fabricante.
              </li>
            </ul>
          </section>

          <section id="precios">
            <h2>Precios y ofertas</h2>
            <ul>
              <li>Los precios están en bolivianos (Bs) e incluyen los impuestos que correspondan.</li>
              <li>
                Los precios y ofertas de la tienda en línea pueden ser <b>distintos a los de las sucursales</b>. Las
                ofertas web se aplican solo a compras hechas en esta tienda.
              </li>
              <li>
                Cada oferta tiene fecha y hora de inicio y de fin. Si un producto está en más de una oferta a la vez, se
                aplica el mayor descuento. Las ofertas no son acumulables entre sí.
              </li>
              <li>
                Pagas el precio vigente <b>al generar el QR</b>. Si una oferta vence después de generarlo, ese monto
                se respeta. Si antes de pagar cambia un precio o termina una oferta, el carrito se actualiza y te lo
                mostramos antes de cobrarte.
              </li>
              <li>
                Si por un error evidente un producto se publica con un precio claramente equivocado, podremos cancelar
                el pedido y devolverte lo pagado.
              </li>
            </ul>
          </section>

          <section id="pago">
            <h2>Pago</h2>
            <ul>
              <li>
                El pago es por <b>QR</b> desde la app de tu banco. El monto lo calculamos nosotros con los precios
                vigentes y el costo de envío.
              </li>
              <li>
                El pedido queda registrado <b>cuando el banco nos confirma el pago</b>. No cierres la página hasta
                ver la confirmación de tu pedido.
              </li>
              <li>
                Cada QR es para un solo pago. Si pagaste y no ves tu pedido en &quot;Mis pedidos&quot;, escríbenos con
                el comprobante de tu banco y lo resolvemos.
              </li>
              <li>
                Por cada compra te entregamos un <b>recibo</b>, que también puedes descargar en &quot;Mis pedidos&quot;.
                EcoZona no emite factura.
              </li>
            </ul>
          </section>

          <section id="entrega">
            <h2>Envío y retiro</h2>
            <h3>Envío a domicilio</h3>
            <ul>
              <li>
                El costo depende de la <b>distancia</b> entre la sucursal y el punto que marcas en el mapa, y lo ves
                antes de pagar. Hay una distancia máxima de entrega; si tu dirección está fuera, puedes elegir otra
                sucursal o retiro en tienda.
              </li>
              <li>
                Preparamos y despachamos pedidos {STORE_RULES.hours}. El tiempo estimado de entrega es{" "}
                {STORE_RULES.deliveryTime}. Es un estimado: puede variar por clima, tráfico o volumen de pedidos.
              </li>
              <li>
                Revisa que el punto del mapa y la referencia sean correctos y que alguien pueda recibir el pedido.
                Podemos llamarte o escribirte por WhatsApp al número que nos diste.
              </li>
              <li>
                <b>Revisa los productos al recibirlos</b>, sobre todo vajilla y vidrio. Si algo llega roto o falta,
                avísalo al repartidor o escríbenos ese mismo día.
              </li>
              <li>
                Si no logramos entregarlo (no hay nadie, la dirección no existe, no contestas), te contactaremos para
                coordinar otro intento o el retiro en la sucursal. Si no es posible, el pedido se cancela y te
                devolvemos el valor de los productos.
              </li>
            </ul>
            <h3>Retiro en tienda</h3>
            <ul>
              <li>
                Te avisamos en &quot;Mis pedidos&quot; cuando esté <b>listo para retirar</b>. Muestra el código del
                pedido o tu recibo en caja.
              </li>
              <li>
                Guardamos tu pedido {STORE_RULES.pickupDays} días desde que está listo. Si no lo retiras en ese plazo y
                no logramos contactarte, el pedido se cancela y te devolvemos lo pagado.
              </li>
            </ul>
            <p>
              En todo momento puedes ver el estado de tu pedido en &quot;Mis pedidos&quot;: pendiente, preparando, en
              camino o listo para retirar, y entregado.
            </p>
          </section>

          <section id="cancelaciones">
            <h2>Cancelaciones</h2>
            <ul>
              <li>
                <b>Si quieres cancelar</b>, escríbenos lo antes posible. Si el pedido todavía no salió a entregar ni
                está listo para retirar, lo cancelamos y te devolvemos todo lo pagado.
              </li>
              <li>
                <b>Nosotros podemos cancelar</b> un pedido si un producto no está disponible, si hubo un error evidente
                de precio, si no logramos entregarlo o si detectamos un uso indebido. Siempre te diremos el motivo, que
                también verás en &quot;Mis pedidos&quot;, y te devolveremos lo pagado.
              </li>
              <li>
                La devolución del dinero se hace por transferencia a tu cuenta en un plazo de hasta{" "}
                {STORE_RULES.refundDays} días hábiles desde que se confirma la cancelación.
              </li>
            </ul>
          </section>

          <section id="devoluciones">
            <h2>Cambios y devoluciones</h2>
            <ul>
              <li>
                Si un producto llega <b>dañado, con fallas o distinto al que pediste</b>, lo cambiamos por otro igual o
                te devolvemos su valor. Escríbenos dentro de los {STORE_RULES.returnDays} días de recibirlo, con fotos
                del producto y tu código de pedido.
              </li>
              <li>
                Si simplemente cambiaste de opinión, puedes pedir un cambio dentro del mismo plazo, siempre que el
                producto esté sin uso, completo y en su empaque original. En ese caso el costo del envío no se
                devuelve.
              </li>
              <li>
                Los cambios se hacen en la sucursal desde la que salió el pedido, o coordinamos el retiro contigo.
              </li>
              <li>
                Esto no limita los derechos que te da la ley como consumidor, incluida la garantía de los productos.
              </li>
            </ul>
          </section>

          <section id="responsabilidad">
            <h2>Responsabilidad</h2>
            <p>
              Respondemos por los productos que vendemos y por la entrega según estos términos. No somos responsables
              por demoras o fallas causadas por hechos que no controlamos (cortes de servicio del banco o de internet,
              bloqueos, clima extremo, desastres), ni por el mal uso de los productos. Sigue las indicaciones de uso del
              fabricante, en especial para productos de vidrio y artículos que van al horno, microondas o lavavajillas.
            </p>
          </section>

          <section id="uso">
            <h2>Uso de la tienda</h2>
            <p>
              No está permitido usar la tienda para hacer pedidos falsos, intentar acceder a cuentas ajenas, interferir
              con su funcionamiento o copiar sus contenidos de forma automatizada. Los textos, fotos, logos y la marca
              EcoZona nos pertenecen o los usamos con permiso; no puedes usarlos sin nuestra autorización.
            </p>
            <p>
              Podemos actualizar estos términos. La versión vigente es la publicada en esta página, y cada pedido se
              rige por los términos vigentes cuando lo pagaste.
            </p>
          </section>

          <section id="ley">
            <h2>Ley aplicable y reclamos</h2>
            <p>
              Estos términos se rigen por las leyes del Estado Plurinacional de Bolivia, incluida la Ley N° 453
              General de los Derechos de las Usuarias y los Usuarios y de las Consumidoras y los Consumidores.
            </p>
            <p>
              Si tienes un reclamo, escríbenos primero: buscaremos resolverlo en el menor tiempo posible. Si no quedas
              conforme, puedes acudir a la autoridad de defensa del consumidor o a los tribunales competentes.
            </p>
          </section>

          <section id="contacto">
            <h2>Contacto</h2>
            <p>
              Para consultas, cancelaciones, cambios o reclamos escríbenos por WhatsApp o al correo de soporte. En{" "}
              <Link to="/contacto">Contacto y ayuda</Link> ves qué hacer en cada caso.
            </p>
            <ContactCard>
              <div>
                <span>Empresa</span>
                <b>{BUSINESS.legalName}</b>
              </div>
              <div>
                <span>Soporte</span>
                <a href={`mailto:${BUSINESS.supportEmail}`}>{BUSINESS.supportEmail}</a>
              </div>
              <div>
                <span>Otras consultas</span>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </div>
              <div>
                <span>Teléfono</span>
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>{BUSINESS.phone}</a>
              </div>
              <div>
                <span>Horario</span>
                <b>{STORE_RULES.hours.replace(/^de l/, "L")}</b>
              </div>
              <div>
                <span>Dirección</span>
                <a href={BUSINESS.mapUrl} target="_blank" rel="noreferrer">
                  {BUSINESS.address}
                </a>
              </div>
            </ContactCard>
          </section>
        </Prose>
      </Layout>
    </Main>
  );
}
