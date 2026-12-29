import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";

import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CircleButton } from "../ui/components/Buttons.styles";
import {
  Overlay,
  Dialog,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogBody,
  SheetHandle,
} from "../ui/components/Modal.styles";
import { Field, Label, TextInput } from "../ui/components/Form.styles";
import { PayButton } from "../ui/PublicStore.styles";
import { CodeInput, LegalNote, LoginError, LoginForm, LoginLead, LoginLinks, TextLink } from "../ui/ShopAccount.styles";
import { useShopAuthStore } from "../store/shopAuthStore";
import { requestLoginCode, verifyLoginCode } from "../../services/shopService";
import Captcha from "./Captcha";
import { successToast } from "../../services/toasts";

/* ── Ingresar a la tienda con un código al correo ──
   Paso 1: correo → se envía el código. Paso 2: el código (se envía solo al
   completar los 6 dígitos). Si la cuenta es nueva, después se abre "Completa
   tus datos" (obligatorio). Se abre desde cualquier pantalla con
   useShopAuthStore().openLogin(destino).

   Botón "Entrar a EcoZona" del correo: llega como /#ingresar=123456&correo=…
   y abre este modal con el correo y el código ya puestos. A propósito NO entra
   solo: falta un toque en "Ingresar", porque algunos correos (p. ej. Outlook
   de empresas) abren los enlaces para revisarlos y gastarían el código. */

const LINK_RE = /^#ingresar=/;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function ShopLoginModal() {
  const navigate = useNavigate();
  const open = useShopAuthStore((s) => s.loginOpen);
  const afterLogin = useShopAuthStore((s) => s.afterLogin);
  const closeLogin = useShopAuthStore((s) => s.closeLogin);
  const setSession = useShopAuthStore((s) => s.setSession);
  const openProfile = useShopAuthStore((s) => s.openProfile);
  const lastEmail = useShopAuthStore((s) => s.account?.email);
  const hasSession = useShopAuthStore((s) => Boolean(s.token));
  const openLogin = useShopAuthStore((s) => s.openLogin);

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [resendIn, setResendIn] = useState(0);

  const [fromLink, setFromLink] = useState(false);

  const emailRef = useRef(null);
  const codeRef = useRef(null);
  const submitRef = useRef(null);
  const captchaRef = useRef(null);
  // correo y código que trajo el enlace del correo (se usan al abrir)
  const linkRef = useRef(null);

  // Enlace del correo: se lee una vez y se quita de la barra de direcciones
  useEffect(() => {
    const { hash, pathname, search } = window.location;
    if (!LINK_RE.test(hash)) return;
    const params = new URLSearchParams(hash.slice(1));
    const linkCode = (params.get("ingresar") ?? "").replace(/\D/g, "");
    const linkEmail = (params.get("correo") ?? "").trim().toLowerCase();
    navigate(pathname + search, { replace: true });
    if (linkCode.length !== 6 || !EMAIL_RE.test(linkEmail)) return;
    if (hasSession && lastEmail === linkEmail) {
      successToast("Ya tienes la sesión iniciada");
      return;
    }
    linkRef.current = { email: linkEmail, code: linkCode };
    openLogin();
    // solo al cargar la página
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLockBodyScroll(open);

  // Cada vez que se abre empieza de cero (con el último correo usado)
  useEffect(() => {
    if (!open) return;
    const link = linkRef.current;
    linkRef.current = null;
    setFromLink(Boolean(link));
    setStep(link ? "code" : "email");
    setEmail(link ? link.email : (current) => current || lastEmail || "");
    setCode(link ? link.code : "");
    setError(null);
    setBusy(false);
  }, [open, lastEmail]);

  useEffect(() => {
    if (!open) return;
    // desde el enlace: foco en "Ingresar" (sin abrir el teclado del celular)
    (step === "email" ? emailRef : fromLink ? submitRef : codeRef).current?.focus();
  }, [open, step, fromLink]);

  // Cuenta regresiva para "Reenviar código"
  useEffect(() => {
    if (resendIn <= 0) return undefined;
    const timer = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [resendIn]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape" && !busy) closeLogin();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, busy, closeLogin]);

  if (!open) return null;

  const cleanEmail = email.trim().toLowerCase();

  const sendCode = async () => {
    if (!EMAIL_RE.test(cleanEmail)) {
      setError("Escribe un correo válido, por ejemplo nombre@gmail.com");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const captcha = await captchaRef.current?.getToken();
      const { resendInSeconds } = await requestLoginCode(cleanEmail, captcha ?? null);
      setResendIn(resendInSeconds || 60);
      setCode("");
      setStep("code");
    } catch (err) {
      // ya se pidió uno hace poco: igual se puede escribir el que llegó
      if (err.status === 429 && err.data?.retryAfter) {
        setResendIn(err.data.retryAfter);
        setStep("code");
      } else {
        setError(err.message);
      }
    } finally {
      setBusy(false);
    }
  };

  const verify = async (value = code) => {
    if (value.length !== 6) {
      setError("Escribe los 6 dígitos del código");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const { token, account } = await verifyLoginCode(cleanEmail, value);
      setSession(token, account);
      const target = afterLogin;
      closeLogin();
      if (target) navigate(target);
      // cuenta nueva o sin teléfono (p. ej. cliente de caja enlazado por correo): completa sus datos
      if (!account?.name || !account?.phone) openProfile(true);
      else successToast("Sesión iniciada");
    } catch (err) {
      setError(err.message);
      setFromLink(false);
      setCode("");
      if (err.data?.expired) setResendIn(0);
      codeRef.current?.focus();
    } finally {
      setBusy(false);
    }
  };

  const onCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(value);
    if (error) setError(null);
    if (value.length === 6 && !busy) verify(value);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (busy) return;
    if (step === "email") sendCode();
    else verify();
  };

  return createPortal(
    <Overlay $sheet onClick={busy ? undefined : closeLogin}>
      <Dialog
        $sheet
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-login-title"
        onClick={(e) => e.stopPropagation()}
      >
        <SheetHandle />
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle id="shop-login-title">
              {step === "email" || fromLink ? "Ingresa a tu cuenta" : "Revisa tu correo"}
            </DialogTitle>
          </DialogTitleGroup>
          <CircleButton type="button" aria-label="Cerrar" onClick={closeLogin} disabled={busy}>
            <X size={18} />
          </CircleButton>
        </DialogHeader>

        <DialogBody>
          <LoginForm onSubmit={onSubmit} noValidate>
            {step === "email" ? (
              <>
                <LoginLead>
                  Te enviamos un código a tu correo, sin contraseñas. Con tu cuenta ves tus pedidos y tus datos se
                  completan solos en la próxima compra.
                </LoginLead>
                <Field>
                  <Label htmlFor="shop-login-email">Correo electrónico</Label>
                  <TextInput
                    ref={emailRef}
                    id="shop-login-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder="nombre@gmail.com"
                    value={email}
                    $invalid={Boolean(error)}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError(null);
                    }}
                  />
                </Field>
                {error && <LoginError role="alert">{error}</LoginError>}
                <PayButton type="submit" disabled={busy}>
                  {busy ? "Enviando…" : "Enviar código"}
                </PayButton>
                <LegalNote>
                  Al continuar aceptas los{" "}
                  <Link to="/terminos" onClick={closeLogin}>
                    Términos y condiciones
                  </Link>{" "}
                  y la{" "}
                  <Link to="/privacidad" onClick={closeLogin}>
                    Política de privacidad
                  </Link>
                  .
                </LegalNote>
              </>
            ) : (
              <>
                {fromLink ? (
                  <LoginLead>
                    Tu código ya está puesto. Toca <strong>Ingresar</strong> para entrar como{" "}
                    <strong>{cleanEmail}</strong>.
                  </LoginLead>
                ) : (
                  <LoginLead>
                    Escribe el código de 6 dígitos que enviamos a <strong>{cleanEmail}</strong>. Si no lo ves, revisa
                    la carpeta de spam.
                  </LoginLead>
                )}
                <CodeInput
                  ref={codeRef}
                  aria-label="Código de 6 dígitos"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  placeholder="······"
                  value={code}
                  $invalid={Boolean(error)}
                  onChange={onCodeChange}
                  readOnly={busy}
                />
                {error && <LoginError role="alert">{error}</LoginError>}
                <PayButton ref={submitRef} type="submit" disabled={busy || code.length !== 6}>
                  {busy ? "Verificando…" : "Ingresar"}
                </PayButton>
                <LoginLinks>
                  <TextLink
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setFromLink(false);
                      setError(null);
                    }}
                    disabled={busy}
                  >
                    Cambiar correo
                  </TextLink>
                  <TextLink type="button" onClick={sendCode} disabled={busy || resendIn > 0}>
                    {resendIn > 0 ? `Reenviar código en ${resendIn} s` : "Reenviar código"}
                  </TextLink>
                </LoginLinks>
              </>
            )}
            {/* fuera de los pasos: sigue montado para "Reenviar código" */}
            <Captcha ref={captchaRef} />
          </LoginForm>
        </DialogBody>
      </Dialog>
    </Overlay>,
    document.body,
  );
}
