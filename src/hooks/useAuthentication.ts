import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { successToast, errorToast } from "../services/toasts";
import { useLoginStore } from "../components/store/loginStore";
import { logInAuth } from "../services/AuthenticationService";
import { clearSession } from "../services/CerrarSesion";

const useAuthentication = () => {
  const navigate = useNavigate();

  const { setFullName, setRole, setLoggedIn, setToken, setLocation, setLevel, setId } =
    useLoginStore();

  const [isLoading, setIsLoading] = useState(false);

  /* LOGIN */
  const signIn = async (email: string, password: string) => {
    // VALIDACIÓN
    if (!email || !password) {
      errorToast("Ingresa tu correo y contraseña.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await logInAuth(email, password);
      // SI FALLA LOGIN
      if (!response) {
        return;
      }
      // GUARDAR DATOS
      setFullName(`${response.name} ${response.lastName}`);
      setId(response.id);
      setToken(response.token);
      setRole(response.role);
      setLevel(response.level);
      setLocation(response.location);
      setLoggedIn(true);

      // TOAST
      successToast("¡Bienvenido!");

      // REDIRECCIÓN
      navigate("/inventory");
    } catch (error) {
      console.error("Error en login:", error);
      errorToast("Ocurrió un error inesperado");
    } finally {
      setIsLoading(false);
    }
  };

  /* LOGOUT */
  const logOut = () => {
    clearSession();
    successToast("Sesión cerrada");

    navigate("/login");
  };

  return {
    signIn,
    logOut,
    isLoading,
  };
};

export default useAuthentication;
