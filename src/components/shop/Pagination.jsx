import { ChevronLeft, ChevronRight } from "lucide-react";
import { Pager } from "../ui/shop/Store.styles";

/* ‹ 1 2 3 … 9 › — page empieza en 1 */
const pagesToShow = (page, pages) => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const set = new Set([1, 2, pages - 1, pages, page - 1, page, page + 1].filter((p) => p >= 1 && p <= pages));
  const list = [...set].sort((a, b) => a - b);
  const out = [];
  list.forEach((p, i) => {
    if (i && p - list[i - 1] > 1) out.push(`gap-${p}`);
    out.push(p);
  });
  return out;
};

export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <Pager aria-label="Páginas">
      <button type="button" aria-label="Página anterior" disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <ChevronLeft size={18} />
      </button>
      {pagesToShow(page, pages).map((p) =>
        typeof p === "string" ? (
          <span key={p}>…</span>
        ) : (
          <button
            key={p}
            type="button"
            aria-label={`Página ${p}`}
            aria-current={p === page ? "page" : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" aria-label="Página siguiente" disabled={page >= pages} onClick={() => onChange(page + 1)}>
        <ChevronRight size={18} />
      </button>
    </Pager>
  );
}
