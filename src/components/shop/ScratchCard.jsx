import { useCallback, useEffect, useRef, useState } from "react";
import styled from "styled-components";
import { colors, controlRadius, fonts } from "../ui/shop/tokens";

/* ── Raspadita ──
   Una capa (canvas) encima del premio: se raspa con el dedo o el mouse
   ("destination-out" borra lo que se pinta). Al pasar CLEAR_AT del área, la
   capa se desvanece sola.
   - onStart: el primer toque. Ahí se le pide el premio al backend, mientras la
     persona sigue raspando (el premio se sortea en el servidor).
   - ready: false mientras el premio no llegó; la capa no se termina de quitar
     hasta que llegue, así nunca se ve un espacio vacío.
   - Botón "Revelar sin raspar" para quien no puede o no quiere raspar. */

const CLEAR_AT = 0.5;
const BRUSH = 34;

const Wrap = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 260px;
  border-radius: 20px;
  overflow: hidden;
  background:
    radial-gradient(circle at 1px 1px, ${colors.divider} 1px, transparent 0) 0 0 / 14px 14px,
    ${colors.surface};
  border: 1px solid ${colors.divider};
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  user-select: none;
  -webkit-user-select: none;
`;

const Prize = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  text-align: center;

  > * {
    transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
    transform: scale(${({ $revealed }) => ($revealed ? 1 : 0.94)});
  }
  @media (prefers-reduced-motion: reduce) {
    > * {
      transition: none;
    }
  }
`;

const Waiting = styled.span`
  font-family: ${fonts.body};
  font-size: 14px;
  color: ${colors.textSecondary};
`;

/* el color de la capa sale del tema (color de texto): oscura en modo claro, clara en oscuro */
const Foil = styled.canvas`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: grab;
  transition: opacity 0.45s ease;
  opacity: ${({ $gone }) => ($gone ? 0 : 1)};
  pointer-events: ${({ $gone }) => ($gone ? "none" : "auto")};

  &:active {
    cursor: grabbing;
  }
  &:focus-visible {
    outline: 2px solid ${colors.primary};
    outline-offset: -4px;
  }
`;

const RevealButton = styled.button`
  margin-top: 8px;
  padding: 0 8px;
  height: 32px;
  border: 0;
  border-radius: ${controlRadius};
  background: transparent;
  color: ${colors.textSecondary};
  font-family: ${fonts.body};
  font-size: 13px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.text};
  }
  &:disabled {
    visibility: hidden;
  }
`;

/* ── La capa plateada ──
   Plata cepillada con un brillo en diagonal, la bolsa de EcoZona repetida muy
   suave de fondo y, al centro, el logo (bolsa + "EcoZona" como en el header)
   con la etiqueta "Raspa aquí". Los colores son fijos: la plata se ve igual
   en modo claro y oscuro, como una tarjeta de verdad. */

const INK = "#1A1A1A";
const RED = "#F20505";

// la bolsa del logo (public/favicon.svg), dibujada en una caja de 512
const BAG_HANDLE = new Path2D("M186 168 v-28 a70 70 0 0 1 140 0 v28");
const BAG_BODY = new Path2D("M120 168 H392 L414 470 Q415 482 403 482 H109 Q97 482 98 470 Z");
const BAG_SMILE = new Path2D("M168 316 C 190 396, 292 414, 346 366");

const drawBag = (ctx, x, y, size, color = INK, face = "#fff") => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 512, size / 512);
  ctx.translate(0, -40); // la bolsa ocupa de y=70 a y=482: se centra en la caja
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = 22;
  ctx.stroke(BAG_HANDLE);
  ctx.fillStyle = color;
  ctx.fill(BAG_BODY);
  if (face) {
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.ellipse(226, 262, 17, 20, 0, 0, Math.PI * 2);
    ctx.ellipse(292, 290, 16, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = face;
    ctx.lineWidth = 20;
    ctx.stroke(BAG_SMILE);
  }
  ctx.restore();
};

const roundRect = (ctx, x, y, w, h, r) => {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

const paintFoil = (canvas) => {
  const ctx = canvas.getContext("2d");
  const { width: w, height: h } = canvas;
  const dpr = window.devicePixelRatio || 1;
  const body = getComputedStyle(document.body).fontFamily;

  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;

  // plata: varias bandas de gris para que se lea metálico
  const metal = ctx.createLinearGradient(0, 0, w, h);
  metal.addColorStop(0, "#AEB2B8");
  metal.addColorStop(0.22, "#E4E6E9");
  metal.addColorStop(0.45, "#B4B8BE");
  metal.addColorStop(0.62, "#EEF0F2");
  metal.addColorStop(0.82, "#B9BDC3");
  metal.addColorStop(1, "#D5D8DC");
  ctx.fillStyle = metal;
  ctx.fillRect(0, 0, w, h);

  // cepillado: líneas horizontales finísimas
  ctx.save();
  for (let y = 0; y < h; y += 2 * dpr) {
    ctx.globalAlpha = 0.04 + Math.random() * 0.05;
    ctx.fillStyle = Math.random() > 0.5 ? "#fff" : "#7d8188";
    ctx.fillRect(0, y, w, dpr);
  }
  ctx.restore();

  // la bolsa repetida, muy suave, en diagonal
  ctx.save();
  ctx.globalAlpha = 0.09;
  const tile = 46 * dpr;
  for (let row = 0, y = -tile / 2; y < h + tile; row++, y += tile) {
    for (let x = row % 2 ? 0 : tile / 2; x < w + tile; x += tile) {
      drawBag(ctx, x - tile * 0.2, y, tile * 0.42, INK, null);
    }
  }
  ctx.restore();

  // brillo en diagonal
  const sheen = ctx.createLinearGradient(w * 0.2, 0, w * 0.8, h);
  sheen.addColorStop(0.35, "rgba(255,255,255,0)");
  sheen.addColorStop(0.5, "rgba(255,255,255,0.45)");
  sheen.addColorStop(0.65, "rgba(255,255,255,0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // borde punteado de boleto
  ctx.save();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 1.5 * dpr;
  ctx.setLineDash([6 * dpr, 5 * dpr]);
  roundRect(ctx, 10 * dpr, 10 * dpr, w - 20 * dpr, h - 20 * dpr, 12 * dpr);
  ctx.stroke();
  ctx.restore();

  // logo al centro: bolsa + "EcoZona"
  const word = Math.round(Math.min(h * 0.17, w * 0.085));
  ctx.font = `800 ${word}px ${fonts.display}`;
  ctx.textBaseline = "middle";
  const ecoW = ctx.measureText("Eco").width;
  const zonaW = ctx.measureText("Zona").width;
  const bag = word * 1.25;
  const gap = word * 0.3;
  const total = bag + gap + ecoW + zonaW;
  const cy = h * 0.42;
  let x = (w - total) / 2;

  // una placa blanca suave detrás del logo para que se lea sobre la plata
  ctx.save();
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.shadowColor = "rgba(0,0,0,0.12)";
  ctx.shadowBlur = 8 * dpr;
  roundRect(ctx, x - word * 0.6, cy - bag * 0.75, total + word * 1.2, bag * 1.5, 14 * dpr);
  ctx.fill();
  ctx.restore();

  drawBag(ctx, x, cy - bag / 2, bag);
  x += bag + gap;
  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.fillText("Eco", x, cy + word * 0.04);
  ctx.fillStyle = RED;
  ctx.fillText("Zona", x + ecoW, cy + word * 0.04);

  // etiqueta "Raspa aquí"
  const label = Math.round(Math.max(13 * dpr, word * 0.42));
  ctx.font = `600 ${label}px ${body}`;
  ctx.textAlign = "center";
  const text = "Raspa aquí y descubre tu premio";
  const lw = ctx.measureText(text).width + label * 1.8;
  const lh = label * 2.2;
  const ly = h * 0.76;
  ctx.fillStyle = INK;
  roundRect(ctx, (w - lw) / 2, ly - lh / 2, lw, lh, lh / 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.fillText(text, w / 2, ly + label * 0.05);
};

const clearedRatio = (canvas) => {
  const { width, height } = canvas;
  if (!width || !height) return 0;
  const data = canvas.getContext("2d").getImageData(0, 0, width, height).data;
  let clear = 0;
  let total = 0;
  // una muestra cada 8 píxeles alcanza y no traba el celular
  for (let i = 3; i < data.length; i += 4 * 8) {
    total++;
    if (data[i] < 64) clear++;
  }
  return total ? clear / total : 0;
};

export default function ScratchCard({ ready, onStart, onDone, children, label = "Raspadita" }) {
  const canvasRef = useRef(null);
  const last = useRef(null);
  const moves = useRef(0);
  const started = useRef(false);
  const [cleared, setCleared] = useState(false);
  const [gone, setGone] = useState(false);

  // pinta la capa al tamaño real (nítida en pantallas de alta densidad)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const fit = () => {
      if (started.current) return; // no se repinta a mitad de raspar
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      paintFoil(canvas);
    };
    fit();
    // el logo usa Fraunces: se repinta cuando la fuente termina de cargar
    document.fonts?.load(`800 32px ${fonts.display}`).then(fit).catch(() => {});
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, []);

  // la capa se va recién cuando se raspó suficiente Y el premio ya llegó
  useEffect(() => {
    if (cleared && ready && !gone) {
      setGone(true);
      onDone?.();
    }
  }, [cleared, ready, gone, onDone]);

  const begin = useCallback(() => {
    if (started.current) return;
    started.current = true;
    onStart?.();
  }, [onStart]);

  const pointAt = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    return { x: (e.clientX - rect.left) * dpr, y: (e.clientY - rect.top) * dpr };
  };

  const scrape = (from, to) => {
    const ctx = canvasRef.current.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    ctx.globalCompositeOperation = "destination-out";
    ctx.globalAlpha = 1;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = BRUSH * dpr;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    // bordes irregulares: unos mordiscos alrededor del trazo
    for (let i = 0; i < 4; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = (BRUSH / 2) * dpr * (0.8 + Math.random() * 0.35);
      ctx.beginPath();
      ctx.arc(to.x + Math.cos(a) * d, to.y + Math.sin(a) * d, (2 + Math.random() * 4) * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const onPointerDown = (e) => {
    if (gone) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    begin();
    const p = pointAt(e);
    last.current = p;
    scrape(p, { x: p.x + 0.1, y: p.y + 0.1 });
  };

  const onPointerMove = (e) => {
    if (!last.current || gone) return;
    const p = pointAt(e);
    scrape(last.current, p);
    last.current = p;
    if (++moves.current % 10 === 0 && !cleared && clearedRatio(canvasRef.current) >= CLEAR_AT) setCleared(true);
  };

  const onPointerUp = () => {
    last.current = null;
    if (!cleared && clearedRatio(canvasRef.current) >= CLEAR_AT) setCleared(true);
  };

  const revealNow = () => {
    begin();
    setCleared(true);
  };

  return (
    <div>
      <Wrap>
        {/* el premio se ve por los huecos mientras se raspa (si ya llegó del servidor) */}
        <Prize aria-live="polite" $revealed={gone}>{ready ? children : <Waiting>Sorteando tu premio…</Waiting>}</Prize>
        <Foil
          ref={canvasRef}
          $gone={gone}
          role="img"
          aria-label={`${label}: raspa para ver tu premio`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
      </Wrap>
      <RevealButton type="button" onClick={revealNow} disabled={gone || cleared}>
        Revelar sin raspar
      </RevealButton>
    </div>
  );
}
