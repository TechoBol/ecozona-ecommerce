import { theme } from "../ui/Theme";
/* ── Anillos de envío (portada del catálogo) ──
   La tabla real de tarifas dibujada: la sucursal al centro y un anillo por
   zona, con el radio proporcional a sus km. Si cambian las tarifas en el
   sistema, llega por socket y se redibuja solo.
   ink: color de los anillos ("r,g,b"); dot: color del punto central. */

export default function DeliveryRings({ zones = [], ink = "255,255,255", dot = theme.palette.text }) {
  if (!zones.length) return null;
  const max = Math.max(...zones.map((z) => Number(z.upToKm)));
  const size = 220;
  const c = size / 2;
  const outer = c - 6;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Zonas de envío alrededor de la sucursal">
      {[...zones].reverse().map((z, i) => {
        const r = (Number(z.upToKm) / max) * outer;
        return (
          <circle
            key={z.upToKm}
            cx={c}
            cy={c}
            r={r}
            fill={`rgba(${ink},${0.06 + i * 0.06})`}
            stroke={`rgba(${ink},.7)`}
            strokeWidth="1.5"
            strokeDasharray={i === 0 ? "4 5" : undefined}
          />
        );
      })}
      <circle cx={c} cy={c} r="10" fill={dot} stroke="#fff" strokeWidth="3" />
    </svg>
  );
}
