import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { X, CameraOff } from "lucide-react";
import {
  ScannerFrame,
  ScannerVideo,
  ScannerHint,
  ScannerLine,
  ScannerClose,
  ScannerError,
} from "../ui/components/Scanner.styles";

/* Mensaje según por qué no abrió la cámara */
const cameraErrorText = (err) => {
  const name = err?.name || "";
  if (!window.isSecureContext) {
    return "La cámara solo funciona con https. Abre el sistema desde su dirección segura.";
  }
  if (name === "NotAllowedError" || /permission/i.test(String(err))) {
    return "El permiso de la cámara está bloqueado. Actívalo en los ajustes del navegador y vuelve a intentar.";
  }
  if (name === "NotFoundError" || /no camera|not found/i.test(String(err))) {
    return "No encontramos una cámara en este dispositivo.";
  }
  return "Puede que otra app la esté usando. Ciérrala y vuelve a intentar.";
};

function BarcodeReader({ onDetected, onClose }) {
  const [cameraError, setCameraError] = useState(null);

  // "atrás" del celular o Escape cierran el escáner (sin salir de la página)

  const scannerRef = useRef(null);
  const videoBoxRef = useRef(null);
  const scannedRef = useRef(false);

  useEffect(() => {
    scannedRef.current = false;
    let cancelled = false;
    // cámara de ESTA apertura (no se comparte con la del montaje anterior)
    let instance = null;
    let running = false;

    // Cada apertura usa su propio contenedor de video. En desarrollo React
    // monta dos veces (StrictMode): sin esto, la primera cámara al apagarse
    // borraba el video de la segunda y el escáner no se veía.
    const box = document.createElement("div");
    box.id = `reader-${Math.random().toString(36).slice(2)}`;
    box.style.width = "100%";
    box.style.height = "100%";
    videoBoxRef.current?.appendChild(box);

    const startScanner = async () => {
      try {
        const html5QrCode = new Html5Qrcode(box.id);
        instance = html5QrCode;
        scannerRef.current = html5QrCode;

        const devices = await Html5Qrcode.getCameras();
        if (!devices?.length) throw Object.assign(new Error("no camera"), { name: "NotFoundError" });

        const backCamera =
          devices.find((d) =>
            d.label.toLowerCase().includes("back")
          ) || devices[0];

        await html5QrCode.start(
          backCamera.id,
          {
            fps: 30,
            qrbox: { width: 9999, height: 9999 },
            aspectRatio: 1.777,

            videoConstraints: {
              facingMode: "environment",
              width: { ideal: 1920 },
              height: { ideal: 1080 },
              focusMode: "continuous",
              exposureMode: "continuous",
              whiteBalanceMode: "continuous",
            },
          },

          (decodedText) => {
            if (!scannedRef.current) {
              scannedRef.current = true;
              navigator.vibrate?.(200);
              stopScanner();
              onDetected(decodedText);
              onClose();
            }
          },
          () => {
            // ignoramos errores
          }
        );

        running = true;

        // se cerró mientras la cámara arrancaba: apagarla ya
        // (si no, queda prendida sin que se vea el escáner)
        if (cancelled) {
          stopScanner();
          return;
        }

        // AUTO ZOOM
        setTimeout(() => {
          try {
            const track = html5QrCode.getRunningTrack();
            const caps = track.getCapabilities();

            if (caps.zoom) {
              track.applyConstraints({
                advanced: [{ zoom: caps.zoom.max }],
              });
            }
          } catch { /* el escáner ya estaba detenido */ }
        }, 500);
      } catch (err) {
        console.error("Error cámara:", err);
        if (!cancelled) setCameraError(cameraErrorText(err));
      }
    };

    const stopScanner = async () => {
      if (!instance || !running) return;
      running = false;
      try {
        await instance.stop();
        await instance.clear();
      } catch { /* el escáner ya estaba detenido */ }
    };

    startScanner();

    return () => {
      cancelled = true;
      stopScanner().finally(() => box.remove());
    };
  }, []);

  return (
    <ScannerFrame>
      <ScannerVideo ref={videoBoxRef} />

      {cameraError && (
        <ScannerError role="alert">
          <CameraOff size={40} aria-hidden="true" />
          <strong>No se pudo abrir la cámara</strong>
          <span>{cameraError}</span>
          <button type="button" onClick={onClose}>
            Volver
          </button>
        </ScannerError>
      )}

      {!cameraError && <ScannerHint>Apunta al código de barras</ScannerHint>}
      {!cameraError && <ScannerLine />}

      <ScannerClose
        type="button"
        aria-label="Cerrar escáner"
        onClick={onClose}
      >
        <X size={20} />
      </ScannerClose>
    </ScannerFrame>
  );
}

export default BarcodeReader;
