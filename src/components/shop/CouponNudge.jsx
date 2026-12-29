import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import useSWR, { mutate } from "swr";
import { Gift, X } from "lucide-react";

import { Nudge, NudgeClose, UseButton } from "../ui/shop/Coupons.styles";
import { useShopAuthStore } from "../store/shopAuthStore";
import { useShopCouponsStore, pendingScratches } from "../store/shopCouponsStore";
import { getCouponCampaigns } from "../../services/shopService";
import socket from "../../services/SocketIOConnection";

/* ── Aviso "Tienes una raspadita" ──
   Con sesión: si la cuenta tiene una raspadita sin raspar. Sin sesión: si hay
   una campaña activa (invita a ingresar). Se cierra con la X y no vuelve a
   salir para esa raspadita. Cuando en EcoZona se lanza o cambia un cupón
   ("couponsChanged"), la lista se recarga sola y el aviso aparece al momento.
   No sale en el carrito ni en Mis cupones (ahí ya está todo a la vista). */

const HIDDEN_ON = ["/cart", "/cupones"];

export default function CouponNudge({ raised = false }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const token = useShopAuthStore((s) => s.token);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  const { coupons, load, dismissed, dismiss, reset } = useShopCouponsStore();
  const { data: campaigns = [] } = useSWR(token ? null : "shop-coupon-campaigns", getCouponCampaigns, {
    revalidateOnFocus: false,
  });

  // con sesión: se cargan los cupones (y el backend crea las raspaditas nuevas)
  useEffect(() => {
    if (token) load();
    else reset();
  }, [token, load, reset]);

  useEffect(() => {
    const onChange = () => {
      if (useShopAuthStore.getState().token) useShopCouponsStore.getState().load();
      else mutate("shop-coupon-campaigns");
    };
    socket.on("couponsChanged", onChange);
    return () => socket.off("couponsChanged", onChange);
  }, []);

  if (HIDDEN_ON.includes(pathname)) return null;

  if (token) {
    const next = pendingScratches(coupons).find((c) => !dismissed.includes(String(c.id)));
    if (!next) return null;
    return (
      <Nudge $raised={raised} role="status" aria-label="Tienes una raspadita">
        <Gift size={22} aria-hidden="true" />
        <div>
          <strong>Tienes una raspadita</strong>
          <p>{next.title}. Ráspala y descubre tu premio</p>
          <UseButton type="button" onClick={() => navigate("/cupones")}>
            Raspar ahora
          </UseButton>
        </div>
        <NudgeClose type="button" aria-label="Cerrar aviso" onClick={() => dismiss(String(next.id))}>
          <X size={18} />
        </NudgeClose>
      </Nudge>
    );
  }

  const campaign = campaigns.find((c) => !dismissed.includes(`c${c.id}`));
  if (!campaign) return null;
  return (
    <Nudge $raised={raised} role="status" aria-label={campaign.title}>
      <Gift size={22} aria-hidden="true" />
      <div>
        <strong>{campaign.title}</strong>
        <p>Ingresa con tu correo y raspa tu tarjeta de premios</p>
        <UseButton type="button" onClick={() => openLogin("/cupones")}>
          Ingresar y raspar
        </UseButton>
      </div>
      <NudgeClose type="button" aria-label="Cerrar aviso" onClick={() => dismiss(`c${campaign.id}`)}>
        <X size={18} />
      </NudgeClose>
    </Nudge>
  );
}
