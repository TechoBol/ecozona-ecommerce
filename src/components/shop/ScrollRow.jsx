import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useDragScroll } from "../../hooks/useDragScroll";
import { ChipRow, ScrollWrap, ScrollArrow } from "../ui/shop/Layout.styles";

/* Fila de chips que se desliza de lado: rueda, arrastre con mouse,
   dedo en celular y flechas en los bordes cuando hay más para ver. */
export default function ScrollRow({ children, label }) {
  const dragRef = useDragScroll();
  const rowRef = useRef(null);
  const [edges, setEdges] = useState({ start: false, end: false, overflow: false });

  const update = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ start: el.scrollLeft > 2, end: el.scrollLeft < max - 2, overflow: max > 2 });
  }, []);

  const setRef = useCallback(
    (el) => {
      rowRef.current = el;
      dragRef(el);
    },
    [dragRef]
  );

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener("scroll", update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", update);
    };
  }, [update, children]);

  const move = (dir) => {
    const el = rowRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: "smooth" });
  };

  return (
    <ScrollWrap $start={edges.start} $end={edges.end} $arrows={edges.overflow}>
      {edges.overflow && (
        <ScrollArrow type="button" onClick={() => move(-1)} disabled={!edges.start} aria-label="Ver anteriores">
          <ChevronLeft size={18} aria-hidden="true" />
        </ScrollArrow>
      )}
      <ChipRow ref={setRef} aria-label={label}>
        {children}
      </ChipRow>
      {edges.overflow && (
        <ScrollArrow type="button" onClick={() => move(1)} disabled={!edges.end} aria-label="Ver más">
          <ChevronRight size={18} aria-hidden="true" />
        </ScrollArrow>
      )}
    </ScrollWrap>
  );
}
