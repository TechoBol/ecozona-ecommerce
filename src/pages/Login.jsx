import { useState, useRef } from "react";
import { Eye, EyeOff, Mail, Lock, AlertCircle, Package, ShoppingCart, Wallet } from "lucide-react";
import useAuthentication from "../hooks/useAuthentication";

import {
  Wrapper,
  BrandPanel,
  Logo,
  BrandContent,
  BrandTitle,
  FeatureList,
  Feature,
  BrandFooter,
  FormSide,
  Form,
  Heading,
  ErrorAlert,
  Fields,
  Field,
  Label,
  InputBox,
  EyeButton,
  FieldError,
  SubmitButton,
  HelpText,
} from "../components/ui/Login";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FEATURES = [
  { icon: Package, title: "Inventario al día", text: "Stock por sucursal y transferencias" },
  { icon: ShoppingCart, title: "Ventas rápidas", text: "Efectivo o QR, desde el celular" },
  { icon: Wallet, title: "Cierres de caja", text: "Cuadra lo vendido al final del turno" },
];

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");

  const { signIn, isLoading } = useAuthentication();
  const passwordRef = useRef(null);

  const validate = () => {
    const next = {};
    if (!email.trim()) next.email = "Escribe tu email.";
    else if (!EMAIL_RE.test(email.trim())) next.email = "El email no es válido.";
    if (!password) next.password = "Escribe tu contraseña.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading || !validate()) return;
    setLoginError("");
    try {
      // si signIn avisa del error devolviendo false, se muestra el aviso arriba
      const result = await signIn(email.trim(), password);
      if (result === false) setLoginError("Email o contraseña incorrectos. Revisa e intenta de nuevo.");
    } catch (err) {
      setLoginError(err?.message || "Email o contraseña incorrectos. Revisa e intenta de nuevo.");
    }
  };

  const clearError = (field) => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
    if (loginError) setLoginError("");
  };

  return (
    <Wrapper>
      {/* ── Marca ── */}
      <BrandPanel>
        <Logo aria-label="Ecozona">
          <b>Eco</b>Zona
        </Logo>
        <BrandContent>
          <BrandTitle>Inventario, ventas y caja de todas tus sucursales.</BrandTitle>
          <FeatureList>
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <Feature key={title}>
                <span aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span>
                  <strong>{title}</strong>
                  <small>{text}</small>
                </span>
              </Feature>
            ))}
          </FeatureList>
        </BrandContent>
        <BrandFooter>© {new Date().getFullYear()} Ecozona</BrandFooter>
      </BrandPanel>

      {/* ── Formulario ── */}
      <FormSide>
        <Form onSubmit={handleSubmit} noValidate>
          <Heading>
            <h1>Bienvenido</h1>
            <p>Ingresa con tu email y contraseña</p>
          </Heading>

          {loginError && (
            <ErrorAlert role="alert">
              <AlertCircle size={16} aria-hidden="true" />
              <span>{loginError}</span>
            </ErrorAlert>
          )}

          <Fields>
            <Field>
              <Label htmlFor="login-email">Email</Label>
              <InputBox $invalid={Boolean(errors.email)}>
                <Mail size={18} aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  inputMode="email"
                  placeholder="nombre@correo.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  autoFocus
                  autoComplete="email"
                  autoCapitalize="none"
                  enterKeyHint="next"
                  aria-invalid={Boolean(errors.email)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      passwordRef.current?.focus();
                    }
                  }}
                />
              </InputBox>
              {errors.email && <FieldError>{errors.email}</FieldError>}
            </Field>

            <Field>
              <Label htmlFor="login-password">Contraseña</Label>
              <InputBox $invalid={Boolean(errors.password) || Boolean(loginError)}>
                <Lock size={18} aria-hidden="true" />
                <input
                  id="login-password"
                  ref={passwordRef}
                  type={showPassword ? "text" : "password"}
                  placeholder="Tu contraseña"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearError("password");
                  }}
                  autoComplete="current-password"
                  enterKeyHint="go"
                  aria-invalid={Boolean(errors.password)}
                />
                <EyeButton
                  type="button"
                  aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </EyeButton>
              </InputBox>
              {errors.password && <FieldError>{errors.password}</FieldError>}
            </Field>
          </Fields>

          <SubmitButton type="submit" disabled={isLoading}>
            {isLoading ? "Ingresando..." : "Iniciar sesión"}
          </SubmitButton>

          <HelpText>¿Olvidaste tu contraseña? Pide a tu encargado que te reenvíe el acceso.</HelpText>
        </Form>
      </FormSide>
    </Wrapper>
  );
}

export default Login;
