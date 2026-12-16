import { Link } from "react-router-dom";
import {
  Main,
  Crumbs,
  PageTitle,
  PageLead,
} from "../../components/ui/shop/Layout.styles";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import LegalToc from "../../components/shop/LegalToc";
import {
  Layout,
  Prose,
  Summary,
  ContactCard,
} from "../../components/ui/shop/Legal.styles";
import { BUSINESS } from "../../utils/shopLegal";
import { analyticsEnabled } from "../../utils/analytics";

/* ── Política de privacidad de la tienda en línea ──
   Describe lo que la tienda realmente guarda (ver backend: ShopAccount,
   Customer, Sale, ShopFavorite, ShopLoginCode) y lo que queda en el
   navegador (zustand persist). Si se agrega algo nuevo (analítica, otro
   proveedor, factura con NIT...) hay que actualizar este texto y la fecha.

   Los datos de la empresa están en utils/shopLegal (completar ahí). */

const UPDATED = "15 de diciembre de 2026";

const SECTIONS = [
  { id: "quienes", title: "Quiénes somos" },
  { id: "datos", title: "Qué datos usamos" },
  { id: "para-que", title: "Para qué los usamos" },
  { id: "compartimos", title: "Con quién los compartimos" },
  { id: "navegador", title: "Lo que se guarda en tu navegador" },
  { id: "plazos", title: "Cuánto tiempo los guardamos" },
  { id: "seguridad", title: "Cómo los protegemos" },
  { id: "derechos", title: "Tus derechos" },
  { id: "menores", title: "Menores de edad" },
  { id: "cambios", title: "Cambios a esta política" },
  { id: "contacto", title: "Contacto" },
];

export default function ShopPrivacy() {
  useDocumentTitle("Política de privacidad · EcoZona");

  return (
    <Main>
      <Crumbs aria-label="Estás en">
        <Link to="/">Inicio</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Política de privacidad</span>
      </Crumbs>

      <div>
        <PageTitle>Política de privacidad</PageTitle>
        <PageLead>Última actualización: {UPDATED}</PageLead>
      </div>

      <Layout>
        <LegalToc sections={SECTIONS} />

        <Prose>
          <Summary>
            <p>
              Usamos tus datos solo para atender tus pedidos: preparar, cobrar,
              entregar y avisarte cómo va cada uno. No los vendemos, no los
              usamos para publicidad de terceros y la tienda no tiene
              herramientas de rastreo ni de analítica.
            </p>
          </Summary>

          <section id="quienes">
            <h2>Quiénes somos</h2>
            <p>
              La tienda en línea EcoZona es operada por{" "}
              <b>{BUSINESS.legalName}</b> ubicada en,{"  "}
              {BUSINESS.address}. Somos responsables de los datos personales
              que nos das al usar esta tienda.
            </p>
            <p>
              Esta política se aplica solo a la tienda en línea. Las compras en
              nuestras sucursales físicas se rigen por sus propios
              procedimientos.
            </p>
          </section>

          <section id="datos">
            <h2>Qué datos usamos</h2>
            <h3>Los que tú nos das</h3>
            <ul>
              <li>
                <b>Correo electrónico</b>, si creas una cuenta. Te enviamos un
                código de un solo uso para entrar; no usamos contraseñas.
              </li>
              <li>
                <b>Nombre y teléfono</b>, para registrar el pedido y poder
                contactarte (llamada o WhatsApp) por la entrega o el retiro.
              </li>
              <li>
                <b>Dirección y punto en el mapa</b>, solo si eliges envío a
                domicilio: la referencia que escribes y la ubicación que marcas,
                que usamos para calcular el costo del envío y llegar a tu
                puerta.
              </li>
              <li>
                <b>Nota del pedido</b>, si escribes alguna indicación.
              </li>
            </ul>
            <h3>Los que se generan al comprar</h3>
            <ul>
              <li>
                <b>Tus pedidos</b>: productos, cantidades, precios, sucursal,
                forma de entrega, fecha, estado del pedido y su historial (por
                ejemplo &quot;Preparando&quot; o &quot;En camino&quot;).
              </li>
              <li>
                <b>Datos del pago por QR</b>: el código de la transacción y el
                monto que nos confirma el banco. Nunca vemos ni guardamos los
                datos de tu cuenta bancaria ni tus claves.
              </li>
              <li>
                <b>Tus favoritos</b>, si tienes una cuenta.
              </li>
              <li>
                <b>Datos técnicos de acceso</b>: fecha de tu último ingreso y,
                por seguridad, la dirección IP de las solicitudes, para limitar
                intentos repetidos de ingreso o de pago.
              </li>
            </ul>
            <h3>Tu ubicación aproximada</h3>
            <p>
              Si nos das permiso en tu navegador, usamos tu ubicación una sola
              vez para sugerirte la sucursal más cercana. No la guardamos. Si no
              das permiso, puedes elegir la sucursal a mano.
            </p>
          </section>

          <section id="para-que">
            <h2>Para qué los usamos</h2>
            <ul>
              <li>Procesar tu compra, confirmar el pago y emitir tu recibo.</li>
              <li>
                Preparar el pedido en la sucursal y entregarlo o tenerlo listo
                para que lo retires.
              </li>
              <li>
                Comunicarnos contigo sobre ese pedido (demoras, dirección,
                cambios de precio o de stock).
              </li>
              <li>
                Mostrarte tus pedidos y su estado en &quot;Mis pedidos&quot;, y
                guardar tus favoritos.
              </li>
              <li>Prevenir fraudes y abusos, y proteger la tienda.</li>
              <li>
                Cumplir obligaciones contables, tributarias y legales, y atender
                reclamos.
              </li>
            </ul>
            <p>
              Lo hacemos porque es necesario para cumplir la compra que nos
              pides, porque tú lo aceptas al usar la tienda o porque la ley nos
              lo exige. No te enviaremos publicidad por correo ni por WhatsApp
              sin que lo hayas pedido.
            </p>
          </section>

          <section id="compartimos">
            <h2>Con quién los compartimos</h2>
            <p>
              No vendemos ni alquilamos tus datos. Solo los compartimos cuando
              hace falta:
            </p>
            <ul>
              <li>
                <b>Nuestro personal</b> de la sucursal y de reparto, que ve lo
                necesario para preparar y entregar tu pedido.
              </li>
              <li>
                <b>El banco</b> que procesa el pago por QR, que recibe el monto
                y el código de la transacción.
              </li>
              <li>
                <b>Proveedores de tecnología</b> que nos prestan servicios para
                operar la tienda: alojamiento de servidores y base de datos,
                almacenamiento de archivos (por ejemplo recibos e imágenes),
                envío de correos{analyticsEnabled ? " y estadísticas anónimas de visitas" : ""}. Solo pueden usar
                los datos para prestarnos ese servicio.
              </li>
              <li>
                <b>Autoridades</b>, cuando una ley o una orden judicial nos
                obligue.
              </li>
            </ul>
            <p>
              El mapa de entrega usa OpenStreetMap: tu navegador descarga las
              imágenes del mapa desde sus servidores, que reciben tu dirección
              IP como en cualquier sitio web. El punto que marcas no se les
              envía.
            </p>
            <p>
              Algunos de estos proveedores pueden tener sus servidores fuera de
              Bolivia. En ese caso, elegimos proveedores que protegen la
              información con medidas de seguridad adecuadas.
            </p>
          </section>

          <section id="navegador">
            <h2>Lo que se guarda en tu navegador</h2>
            <p>
              No usamos cookies de publicidad ni de seguimiento.
              {analyticsEnabled &&
                " Para saber cuántas personas visitan la tienda y qué páginas miran, usamos estadísticas anónimas, sin cookies y sin datos que te identifiquen."}{" "}
              Para que la tienda funcione, guardamos en el almacenamiento local de tu navegador:
            </p>
            <ul>
              <li>Tu carrito y la sucursal que elegiste.</li>
              <li>Tus favoritos (también si no tienes cuenta).</li>
              <li>Tu sesión, si entraste con tu correo.</li>
            </ul>
            <p>
              Puedes borrar todo esto en cualquier momento desde la
              configuración de tu navegador o cerrando sesión; solo perderás el
              carrito y la sesión de ese dispositivo.
            </p>
          </section>

          <section id="plazos">
            <h2>Cuánto tiempo los guardamos</h2>
            <ul>
              <li>
                <b>Pedidos y pagos</b>: el tiempo que exigen las normas
                tributarias y comerciales de Bolivia, porque forman parte de
                nuestros registros contables.
              </li>
              <li>
                <b>Cuenta y favoritos</b>: mientras tengas la cuenta. Si nos
                pides eliminarla, borramos tus favoritos y desvinculamos tu
                correo; los pedidos ya realizados se conservan solo por la
                obligación anterior.
              </li>
              <li>
                <b>Códigos de ingreso</b>: vencen a los pocos minutos y se
                eliminan automáticamente al día siguiente.
              </li>
            </ul>
          </section>

          <section id="seguridad">
            <h2>Cómo los protegemos</h2>
            <p>
              La tienda funciona con conexión cifrada (HTTPS). El ingreso es con
              códigos de un solo uso que vencen y tienen un número máximo de
              intentos; nunca guardamos esos códigos en texto legible. Dentro de
              EcoZona, cada empleado solo ve los pedidos que le corresponden
              según su rol y sucursal.
            </p>
            <p>
              Ningún sistema es completamente infalible. Si detectamos un
              incidente que afecte tus datos, te avisaremos y tomaremos las
              medidas necesarias.
            </p>
          </section>

          <section id="derechos">
            <h2>Tus derechos</h2>
            <p>
              La Constitución Política del Estado reconoce tu derecho a la
              privacidad y a conocer, corregir y pedir la eliminación de tus
              datos personales. En cualquier momento puedes pedirnos:
            </p>
            <ul>
              <li>
                <b>Acceder</b>: saber qué datos tuyos tenemos. Tus pedidos los
                ves siempre en &quot;Mis pedidos&quot;.
              </li>
              <li>
                <b>Corregir</b>: tu nombre y teléfono los cambias tú mismo desde
                tu perfil.
              </li>
              <li>
                <b>Eliminar</b>: borrar tu cuenta y los datos que no estemos
                obligados a conservar.
              </li>
              <li>
                <b>Oponerte</b> a un uso concreto de tus datos o retirar tu
                consentimiento.
              </li>
            </ul>
            <p>
              Escríbenos a{" "}
              <a href={`mailto:${BUSINESS.privacyEmail}`}>
                {BUSINESS.privacyEmail}
              </a>{" "}
              desde el correo de tu cuenta. Te responderemos en un plazo máximo
              de 15 días hábiles. Para proteger tu información, podemos pedirte
              que confirmes que eres el titular.
            </p>
          </section>

          <section id="menores">
            <h2>Menores de edad</h2>
            <p>
              La tienda está dirigida a personas mayores de 18 años. Si eres
              menor de edad, compra con la ayuda de tu madre, padre o tutor. Si
              sabemos que tenemos datos de un menor sin autorización, los
              eliminaremos.
            </p>
          </section>

          <section id="cambios">
            <h2>Cambios a esta política</h2>
            <p>
              Si cambiamos esta política, publicaremos la nueva versión en esta
              página con su fecha de actualización. Si el cambio es importante,
              también lo avisaremos en la tienda.
            </p>
          </section>

          <section id="contacto">
            <h2>Contacto</h2>
            <p>Para cualquier consulta sobre tus datos:</p>
            <ContactCard>
              <div>
                <span>Responsable</span>
                <b>{BUSINESS.legalName}</b>
              </div>
              <div>
                <span>Correo</span>
                <a href={`mailto:${BUSINESS.privacyEmail}`}>
                  {BUSINESS.privacyEmail}
                </a>
              </div>
              <div>
                <span>Teléfono</span>
                <a href={`tel:${BUSINESS.phone.replace(/\s/g, "")}`}>
                  {BUSINESS.phone}
                </a>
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
