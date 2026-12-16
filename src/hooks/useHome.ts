import { useNavigate } from "react-router-dom";

export const useHome = () => {
  const navigate = useNavigate();
  const goToHome = () => navigate("/");
  return { goToHome };
};