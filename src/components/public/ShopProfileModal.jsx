import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { mutate } from "swr";
import { X } from "lucide-react";

import { useLockBodyScroll } from "../../hooks/useLockBodyScroll";
import { CircleButton } from "../ui/components/Buttons.styles";
import {
  Overlay,
  Dialog,
  DialogHeader,
  DialogTitleGroup,
  DialogTitle,
  DialogDescription,
  DialogBody,
  SheetHandle,
} from "../ui/components/Modal.styles";
import { Field, Label, TextInput, FieldError, AffixField, FieldHint } from "../ui/components/Form.styles";
import { PayButton, PhoneInput, PhonePrefix } from "../ui/PublicStore.styles";
import { LoginError, LoginForm, LoginLinks, TextLink } from "../ui/ShopAccount.styles";
import { useShopAuthStore } from "../store/shopAuthStore";
import { updateMyAccount } from "../../services/shopService";
import { successToast } from "../../services/toasts";

/* ── Mi perfil (ecommerce) ──
   Nombre, teléfono y CI/NIT con razón social. Se guardan en el cliente de
   la cuenta (la misma tabla de clientes de EcoZona) y se completan solos
   en el carrito. El correo no se cambia: es con lo que se entra.
   required (cuenta nueva): "Completa tus datos", no se puede cerrar hasta
   guardarlos; la única salida es usar otro correo (cerrar sesión). */

export default function ShopProfileModal() {
  const open = useShopAuthStore((s) => s.profileOpen);
  const close = useShopAuthStore((s) => s.closeProfile);
  const account = useShopAuthStore((s) => s.account);
  const setAccount = useShopAuthStore((s) => s.setAccount);
  const required = useShopAuthStore((s) => s.profileRequired);
  const logout = useShopAuthStore((s) => s.logout);
  const canClose = !required;

  const [form, setForm] = useState({ name: "", phone: "", document: "", businessName: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState(null);
  const [saving, setSaving] = useState(false);
  const nameRef = useRef(null);

  useLockBodyScroll(open);

  // Al abrir: los datos guardados
  useEffect(() => {
    if (!open) return;
    setForm({
      name: account?.name || "",
      phone: (account?.phone || "").replace(/\D/g, "").slice(0, 8),
      document: account?.document || "",
      businessName: account?.businessName || "",
    });
    setErrors({});
    setFormError(null);
    setSaving(false);
    setTimeout(() => nameRef.current?.focus(), 50);
    // solo al abrir, no cada vez que se refresca la cuenta
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape" && !saving && canClose) close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, saving, close, canClose]);

  if (!open) return null;

  const set = (key) => (e) => {
    const value = key === "phone" ? e.target.value.replace(/\D/g, "").slice(0, 8) : e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((x) => ({ ...x, [key]: null }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 3) next.name = "Escribe tu nombre completo";
    if (!/^\d{7,8}$/.test(form.phone)) next.phone = "Escribe un número de 7 u 8 dígitos";
    if (form.document.trim() && !/^[0-9A-Za-z -]+$/.test(form.document.trim()))
      next.document = "Escribe solo el número de CI o NIT";
    setErrors(next);
    return !Object.values(next).some(Boolean);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (saving || !validate()) return;
    setSaving(true);
    setFormError(null);
    try {
      const saved = await updateMyAccount({
        name: form.name.trim(),
        phone: form.phone,
        document: form.document.trim(),
        businessName: form.document.trim() ? form.businessName.trim() : "",
      });
      setAccount(saved);
      mutate((key) => Array.isArray(key) && key[0] === "shop-me");
      successToast(required ? "¡Listo! Tu cuenta está creada" : "Perfil guardado");
      close();
    } catch (err) {
      if (err.field) setErrors((x) => ({ ...x, [err.field]: err.message }));
      else setFormError(err.message);
      setSaving(false);
    }
  };

  return createPortal(
    <Overlay $sheet onClick={saving || !canClose ? undefined : close}>
      <Dialog
        $sheet
        role="dialog"
        aria-modal="true"
        aria-labelledby="shop-profile-title"
        onClick={(e) => e.stopPropagation()}
      >
        <SheetHandle />
        <DialogHeader>
          <DialogTitleGroup>
            <DialogTitle id="shop-profile-title">{required ? "Completa tus datos" : "Mi perfil"}</DialogTitle>
            <DialogDescription>
              {required
                ? "Los usamos para preparar tus pedidos y avisarte por WhatsApp. Solo te los pedimos una vez."
                : account?.email}
            </DialogDescription>
          </DialogTitleGroup>
          {canClose && (
            <CircleButton type="button" aria-label="Cerrar" onClick={close} disabled={saving}>
              <X size={18} />
            </CircleButton>
          )}
        </DialogHeader>

        <DialogBody>
          <LoginForm onSubmit={onSubmit} noValidate>
            <Field>
              <Label htmlFor="sp-name">Nombre completo</Label>
              <TextInput
                ref={nameRef}
                id="sp-name"
                autoComplete="name"
                placeholder="Ej: Juan Pérez"
                maxLength={120}
                value={form.name}
                $invalid={Boolean(errors.name)}
                onChange={set("name")}
              />
              {errors.name && <FieldError>{errors.name}</FieldError>}
            </Field>

            <Field>
              <Label htmlFor="sp-phone">Teléfono (WhatsApp)</Label>
              <AffixField $form $invalid={Boolean(errors.phone)}>
                <PhonePrefix>+591</PhonePrefix>
                <PhoneInput
                  id="sp-phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  maxLength={8}
                  placeholder="7XXXXXXX"
                  value={form.phone}
                  onChange={set("phone")}
                />
              </AffixField>
              {errors.phone && <FieldError>{errors.phone}</FieldError>}
            </Field>

            {form.document.trim() && (
              <Field>
                <Label htmlFor="sp-business">Razón social (opcional)</Label>
                <TextInput
                  id="sp-business"
                  autoComplete="organization"
                  placeholder={form.name.trim() || "Ej: Comercial Pérez SRL"}
                  maxLength={120}
                  value={form.businessName}
                  onChange={set("businessName")}
                />
                <FieldHint>Si la dejas vacía, el recibo sale a tu nombre.</FieldHint>
              </Field>
            )}

            {formError && <LoginError role="alert">{formError}</LoginError>}

            <PayButton type="submit" disabled={saving}>
              {saving ? "Guardando…" : required ? "Guardar y continuar" : "Guardar cambios"}
            </PayButton>

            {required && (
              <LoginLinks>
                <span />
                <TextLink type="button" onClick={logout} disabled={saving}>
                  Usar otro correo
                </TextLink>
              </LoginLinks>
            )}
          </LoginForm>
        </DialogBody>
      </Dialog>
    </Overlay>,
    document.body,
  );
}
