import { Capacitor, registerPlugin } from "@capacitor/core";
import { Filesystem, Directory } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";
import { jsPDF } from "jspdf";
import Swal from "sweetalert2";

const Descargas = registerPlugin("Descargas");

const blobABase64 = (blob) =>
  new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onloadend = () => resolve(String(r.result).split(",")[1]);
    r.onerror = reject;
    r.readAsDataURL(blob);
  });

// Guarda en la carpeta Descargas y ofrece abrirlo
export async function guardarEnDescargas(blob, nombre) {
  const mime = blob.type || "application/pdf";
  const data = await blobABase64(blob);

  try {
    const { uri } = await Descargas.guardar({ nombre, data, mime });

    const r = await Swal.fire({
      icon: "success",
      title: "Guardado en Descargas",
      text: nombre,
      showCancelButton: true,
      confirmButtonText: "Abrir",
      cancelButtonText: "Cerrar",
    });
    if (r.isConfirmed) {
      await Descargas.abrir({ uri, mime }).catch(() =>
        Swal.fire("No hay una app para abrir este archivo"),
      );
    }
  } catch (e) {
    // Respaldo (Android antiguo): menú Compartir
    const f = await Filesystem.writeFile({
      path: nombre,
      data,
      directory: Directory.Cache,
    });
    await Share.share({ title: nombre, url: f.uri });
  }
}

// Abre con el selector "Abrir con" sin guardar en Descargas
export async function abrirSinDescargar(blob, nombre) {
  const mime = blob.type || "application/pdf";
  const data = await blobABase64(blob);
  try {
    await Descargas.abrirTemporal({ nombre, data, mime });
  } catch (e) {
    Swal.fire("No hay una app para abrir este archivo");
  }
}

// Activa los parches SOLO dentro de la app Android
export function activarDescargasNativas() {
  if (!Capacitor.isNativePlatform()) return;

  // 1) doc.save("x.pdf") de todos tus generadores
  jsPDF.API.save = function (nombre = "documento.pdf") {
    abrirSinDescargar(this.output("blob"), nombre);
    return this;
  };

  // 2) window.open(blobUrl) (Kardex, Lista de precios, Nota de entrega)
  const abrirOriginal = window.open.bind(window);
  window.open = (url, ...resto) => {
    if (typeof url === "string" && url.startsWith("blob:")) {
      fetch(url)
        .then((r) => r.blob())
        .then((b) => {
          const ext = b.type.includes("pdf") ? "pdf" : "bin";
          abrirSinDescargar(b, `documento_${Date.now()}.${ext}`);
        });
      return null;
    }
    return abrirOriginal(url, ...resto);
  };
}