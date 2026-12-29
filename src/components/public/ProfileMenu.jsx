import { useEffect, useRef, useState } from "react";
import useSWR from "swr";
import { useLocation, useNavigate } from "react-router-dom";
import { LogOut, Package, Ticket, UserRound, UserRoundPen } from "lucide-react";

import {
  AccountButton,
  AvatarButton,
  ProfileHead,
  ProfileItem,
  ProfileMenu as Menu,
  ProfileWrap,
  IconOnlyButton,
} from "../ui/ShopAccount.styles";
import { useShopAuthStore } from "../store/shopAuthStore";
import { useShopFavoritesStore } from "../store/shopFavoritesStore";
import { useShopCouponsStore } from "../store/shopCouponsStore";
import { getMyAccount } from "../../services/shopService";
import { successToast } from "../../services/toasts";

/* ── Cuenta del cliente en el header ──
   Sin sesión: "Ingresar". Con sesión: círculo con la inicial que abre un
   menú con "Mis pedidos", "Mi perfil" y "Cerrar sesión".
   Al montar revisa que la sesión siga vigente (si venció, se cierra sola). */

export default function ProfileMenu({ iconOnly = false }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const token = useShopAuthStore((s) => s.token);
  const account = useShopAuthStore((s) => s.account);
  const setAccount = useShopAuthStore((s) => s.setAccount);
  const openLogin = useShopAuthStore((s) => s.openLogin);
  const logout = useShopAuthStore((s) => s.logout);
  const openProfile = useShopAuthStore((s) => s.openProfile);
  const profileOpen = useShopAuthStore((s) => s.profileOpen);

  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const buttonRef = useRef(null);

  useSWR(token ? ["shop-me", token] : null, getMyAccount, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
    onSuccess: setAccount,
  });

  /* Sesión sin datos (cuenta nueva que cerró la página antes de llenarlos):
     se le vuelven a pedir */
  const missingData = Boolean(token && account && (!account.name?.trim() || !account.phone));
  useEffect(() => {
    if (missingData && !profileOpen) openProfile(true);
  }, [missingData, profileOpen, openProfile]);

  // Cerrar con clic afuera o Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!token) {
    // iconOnly: header de la tienda (plantilla), solo el ícono de persona
    if (iconOnly) {
      return (
        <ProfileWrap $plain>
          <IconOnlyButton type="button" onClick={() => openLogin()} aria-label="Ingresar" title="Ingresar">
            <UserRound size={22} strokeWidth={1.8} aria-hidden="true" />
          </IconOnlyButton>
        </ProfileWrap>
      );
    }
    return (
      <AccountButton type="button" onClick={() => openLogin()} aria-label="Ingresar">
        <UserRound size={18} aria-hidden="true" />
        <span>Ingresar</span>
      </AccountButton>
    );
  }

  const name = account?.name?.trim();
  const initial = (name || account?.email || "").charAt(0).toUpperCase();

  const goToOrders = () => {
    setOpen(false);
    navigate("/pedidos");
  };

  const signOut = () => {
    setOpen(false);
    logout();
    useShopFavoritesStore.getState().resetAfterLogout();
    useShopCouponsStore.getState().reset();
    successToast("Sesión cerrada");
    if (pathname === "/pedidos" || pathname === "/cupones") navigate("/");
  };

  return (
    <ProfileWrap ref={wrapRef} $plain={iconOnly}>
      <AvatarButton
        ref={buttonRef}
        type="button"
        $open={open}
        aria-label="Tu cuenta"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {initial || <UserRound size={18} aria-hidden="true" />}
      </AvatarButton>

      {open && (
        <Menu role="menu" aria-label="Tu cuenta">
          <ProfileHead>
            <strong>{name || "Tu cuenta"}</strong>
            <small>{account?.email}</small>
          </ProfileHead>
          <ProfileItem type="button" role="menuitem" onClick={goToOrders}>
            <Package size={18} aria-hidden="true" />
            Mis pedidos
          </ProfileItem>
          <ProfileItem
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              navigate("/cupones");
            }}
          >
            <Ticket size={18} aria-hidden="true" />
            Mis cupones
          </ProfileItem>
          <ProfileItem
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              openProfile();
            }}
          >
            <UserRoundPen size={18} aria-hidden="true" />
            Mi perfil
          </ProfileItem>
          <ProfileItem type="button" role="menuitem" $danger onClick={signOut}>
            <LogOut size={18} aria-hidden="true" />
            Cerrar sesión
          </ProfileItem>
        </Menu>
      )}
    </ProfileWrap>
  );
}
