import { useMemo } from "react";
import { X, Package, FileText, Receipt, RefreshCcw, Ban, FileSpreadsheet, MapPin, History } from "lucide-react";
import {
    Overlay,
    ModalContainer,
    ModalHeader,
    HeaderTitleBlock,
    HeaderEyebrow,
    HeaderCode,
    CloseButton,
    MetaBar,
    MetaCell,
    MetaLabel,
    MetaValue,
    MetaSubvalue,
    ModalBody,
    LeftColumn,
    SectionTitle,
    ProductList,
    ProductCard,
    ProductTopRow,
    ProductName,
    ProductMeta,
    ProductSubtotal,
    RightColumn,
    SummaryRow,
    TotalRow,
    PaymentHistoryList,
    PaymentHistoryItem,
    PaymentHistoryInfo,
    PaymentHistoryCode,
    PaymentHistoryMeta,
    PaymentHistoryAmount,
    ActionsGrid,
    ActionButton,
} from "../ui/SaleDetailModal";

const money = (value) => `Bs ${Number(value ?? 0).toFixed(2)}`;
const shortDate = (value) =>
    value
        ? new Date(value).toLocaleDateString("es-BO", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
        })
        : "-";

const ORIGIN_LABEL = { advance: "Anticipo", quotation: "Cotización", direct: "Venta directa" };

function getSaleOrigin(row) {
    if (row.advance) return "advance";
    if (row.quotation) return "quotation";
    return "direct";
}

export default function SaleDetailModal({
    sale,
    onClose,
    permissions,
    onChangePaymentMethod,
    onCancelSale,
    onViewPdf,
}) {

    const origin = sale ? getSaleOrigin(sale) : "direct";
    const isCancelled = sale?.status === "CANCELLED";
    const managedElsewhere = origin === "quotation" || origin === "advance";

    const subtotal = useMemo(
        () => sale?.details?.reduce((sum, d) => sum + Number(d.price) * Number(d.quantity), 0) ?? Number(sale?.subtotal ?? 0),
        [sale],
    );

    if (!sale) return null;


    return (
        <Overlay onClick={onClose}>
            <ModalContainer onClick={(e) => e.stopPropagation()}>
                <ModalHeader>
                    <HeaderTitleBlock>
                        <HeaderEyebrow>Detalle de venta</HeaderEyebrow>
                        <HeaderCode>{sale.code}</HeaderCode>
                    </HeaderTitleBlock>

                    <div style={{ display: "flex", gap: 8 }}>
                        {sale.pdfUrl && (
                            <CloseButton onClick={() => onViewPdf(sale.pdfUrl, sale.code)} title="Ver recibo">
                                <FileText size={18} />
                            </CloseButton>
                        )}
                        <CloseButton onClick={onClose}>
                            <X size={18} />
                        </CloseButton>
                    </div>
                </ModalHeader>

                <MetaBar>
                    <MetaCell>
                        <MetaLabel>Cliente</MetaLabel>
                        <MetaValue>{sale.customerName || "Consumidor final"}</MetaValue>
                        {sale.customerPhone && <MetaSubvalue>Tel: {sale.customerPhone}</MetaSubvalue>}
                    </MetaCell>

                    <MetaCell>
                        <MetaLabel>Vendedor</MetaLabel>
                        <MetaValue>
                            {sale.employee?.name} {sale.employee?.lastName}
                        </MetaValue>
                    </MetaCell>

                    <MetaCell>
                        <MetaLabel>Sucursal</MetaLabel>
                        <MetaValue>{sale.location?.name ?? "-"}</MetaValue>
                        <MetaSubvalue>{ORIGIN_LABEL[origin]}</MetaSubvalue>
                    </MetaCell>

                    <MetaCell>
                        <MetaLabel>Fecha</MetaLabel>
                        <MetaValue>{shortDate(sale.date)}</MetaValue>
                    </MetaCell>
                </MetaBar>

                <ModalBody>
                    <LeftColumn>
                        <SectionTitle style={{ marginTop: 0 }}>Productos</SectionTitle>
                        <ProductList>
                            {sale.details?.map((item) => (
                                <ProductCard key={item.id}>
                                    <ProductTopRow>
                                        <div>
                                            <ProductName>
                                                <Package size={14} style={{ marginRight: 6, verticalAlign: -2 }} />
                                                {item.product?.name}
                                            </ProductName>
                                            <ProductMeta>
                                                {item.quantity} unid. · {money(item.price)} c/u
                                                {item.location?.name && (
                                                    <>
                                                        {" · "}
                                                        <MapPin size={12} style={{ verticalAlign: -2 }} />
                                                        {" "}
                                                        {item.location.name}
                                                    </>
                                                )}
                                            </ProductMeta>
                                        </div>
                                        <ProductSubtotal>{money(item.price * item.quantity)}</ProductSubtotal>
                                    </ProductTopRow>
                                </ProductCard>
                            ))}
                        </ProductList>
                    </LeftColumn>

                    <RightColumn>
                        <SectionTitle style={{ marginTop: 0 }}>Resumen</SectionTitle>

                        <SummaryRow>
                            <span>Subtotal</span>
                            <span>{money(subtotal)}</span>
                        </SummaryRow>
                        <SummaryRow>
                            <span>Descuento</span>
                            <span>{money(sale.discount)}</span>
                        </SummaryRow>
                        <TotalRow>
                            <span>Total</span>
                            <span>{money(sale.total)}</span>
                        </TotalRow>

                        {origin === "advance" && sale.advance?.payments?.length > 0 && (
                            <>
                                <SectionTitle>Abonos del anticipo</SectionTitle>
                                <PaymentHistoryList>
                                    {sale.advance.payments.map((p, i) => (
                                        <PaymentHistoryItem key={i}>
                                            <PaymentHistoryInfo>
                                                <PaymentHistoryCode>
                                                    {p.location?.name || "Sin sucursal"}
                                                    {p.isInitial ? " · Inicial" : ""}
                                                </PaymentHistoryCode>
                                                <PaymentHistoryMeta>
                                                    {shortDate(p.createdAt)} · {p.method}
                                                </PaymentHistoryMeta>
                                            </PaymentHistoryInfo>
                                            <PaymentHistoryAmount>{money(p.amount)}</PaymentHistoryAmount>
                                        </PaymentHistoryItem>
                                    ))}
                                </PaymentHistoryList>
                            </>
                        )}

                        <ActionsGrid>
                            {/* Próximamente: factura fiscal */}
                            <ActionButton disabled title="Próximamente">
                                <FileSpreadsheet size={16} />
                                Ver factura
                            </ActionButton>

                            {/* Próximamente: editar sucursal de salida por producto */}
                            <ActionButton disabled title="Próximamente">
                                <MapPin size={16} />
                                Editar salidas
                            </ActionButton>

                            {/* Próximamente: historial de cambios de la venta */}
                            <ActionButton disabled title="Próximamente">
                                <History size={16} />
                                Historial
                            </ActionButton>

                            {!managedElsewhere && !permissions.isReadOnly && (
                                <>
                                    <ActionButton
                                        disabled={sale.paymentMethodChanged || isCancelled}
                                        onClick={() => onChangePaymentMethod(sale)}
                                    >
                                        <RefreshCcw size={16} />
                                        Cambiar tipo de pago
                                    </ActionButton>

                                    <ActionButton
                                        $danger
                                        disabled={isCancelled}
                                        onClick={() => onCancelSale(sale)}
                                    >
                                        <Ban size={16} />
                                        {isCancelled ? "Venta anulada" : "Anular venta"}
                                    </ActionButton>
                                </>
                            )}

                            {managedElsewhere && (
                                <MetaSubvalue style={{ textAlign: "center", marginTop: 4 }}>
                                    Gestionar desde {ORIGIN_LABEL[origin]}
                                </MetaSubvalue>
                            )}
                        </ActionsGrid>
                    </RightColumn>
                </ModalBody>
            </ModalContainer>
        </Overlay>
    );
}