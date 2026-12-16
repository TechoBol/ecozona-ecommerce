import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import { X, Download, Printer } from "lucide-react";

import {
  Overlay,
  Dialog,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogDescription,
  HeaderButtons,
  DialogStage,
  StageMessage,
} from "../ui/components/Modal.styles";
import { CircleButton } from "../ui/components/Buttons.styles";
import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { errorToast } from "../../services/toasts";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

/* ── Visor de PDF reutilizable (recibos, reportes...) ──
   <PdfViewerModal
     open={open}
     url={pdfUrl}
     title="Recibo EA-1833"
     description="Nota de entrega"
     fileName="Recibo EA-1833.pdf"
     onClose={...}
   /> */

const fetchBlobUrl = async (url) => {
  const response = await fetch(url);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};

export default function PdfViewerModal({ open, onClose, url, title = "Documento", description, fileName }) {
  const stageRef = useRef(null);
  const [numPages, setNumPages] = useState(null);
  const [pageWidth, setPageWidth] = useState(600);

  useLockBodyScroll(open);

  // ancho de las páginas = ancho del visor
  useEffect(() => {
    if (!open) return;
    const update = () => {
      if (stageRef.current) setPageWidth(Math.min(stageRef.current.clientWidth - 32, 820));
    };
    const t = setTimeout(update, 50);
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", update);
    };
  }, [open]);

  useEffect(() => {
    if (!open) setNumPages(null);
  }, [open]);

  // Escape cierra
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && !e.defaultPrevented && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!open) return null;

  const handleDownload = async () => {
    try {
      const blobUrl = await fetchBlobUrl(url);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = fileName || `${title}.pdf`;
      a.click();
      URL.revokeObjectURL(blobUrl);
    } catch {
      errorToast("No se pudo descargar el PDF");
    }
  };

  const handlePrint = async () => {
    try {
      const blobUrl = await fetchBlobUrl(url);
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      iframe.src = blobUrl;
      document.body.appendChild(iframe);
      iframe.onload = () => {
        iframe.contentWindow.print();
        setTimeout(() => {
          document.body.removeChild(iframe);
          URL.revokeObjectURL(blobUrl);
        }, 1000);
      };
    } catch {
      errorToast("No se pudo imprimir el PDF");
    }
  };

  return createPortal(
    <Overlay onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <Dialog $width="880px" role="dialog" aria-modal="true" aria-labelledby="pdf-viewer-title">
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle id="pdf-viewer-title">{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogTitleGroup>
          <HeaderButtons>
            <CircleButton type="button" aria-label="Descargar" title="Descargar" onClick={handleDownload} disabled={!url}>
              <Download size={18} />
            </CircleButton>
            <CircleButton type="button" aria-label="Imprimir" title="Imprimir" onClick={handlePrint} disabled={!url}>
              <Printer size={18} />
            </CircleButton>
            <CircleButton type="button" aria-label="Cerrar" title="Cerrar" onClick={onClose}>
              <X size={18} />
            </CircleButton>
          </HeaderButtons>
        </DialogHeader>

        <DialogStage ref={stageRef}>
          {url ? (
            <Document
              file={url}
              onLoadSuccess={({ numPages: n }) => setNumPages(n)}
              loading={<StageMessage>Cargando PDF...</StageMessage>}
              error={<StageMessage $error>No se pudo cargar el PDF.</StageMessage>}
            >
              {Array.from({ length: numPages || 0 }, (_, i) => (
                <Page key={`page_${i + 1}`} pageNumber={i + 1} width={pageWidth} renderTextLayer renderAnnotationLayer />
              ))}
            </Document>
          ) : (
            <StageMessage>Cargando PDF...</StageMessage>
          )}
        </DialogStage>
      </Dialog>
    </Overlay>,
    document.body,
  );
}
