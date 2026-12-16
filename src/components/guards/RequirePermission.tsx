import type { ReactNode } from "react";
import { Navigate, useParams } from "react-router-dom";
import { usePermissions } from "../../hooks/usePermissions";
import { useLoginStore } from "../store/loginStore";

type Permissions = ReturnType<typeof usePermissions>;
type PermissionKey = {
  [K in keyof Permissions]: Permissions[K] extends boolean ? K : never;
}[keyof Permissions];

/* Protege una ruta con los mismos permisos que deciden si aparece en el
   Sidebar. Es solo para la interfaz: el backend valida cada operación.
   - perm: basta con que se cumpla uno de los permisos.
   - allowOwnId: deja entrar si el :id de la ruta es el del propio usuario
     (perfil propio en /trabajadores/:id). */
export default function RequirePermission({
  perm,
  allowOwnId = false,
  children,
}: {
  perm: PermissionKey | PermissionKey[];
  allowOwnId?: boolean;
  children: ReactNode;
}) {
  const permissions = usePermissions();
  const ownId = useLoginStore((s) => s.id);
  const { id } = useParams();

  const required = Array.isArray(perm) ? perm : [perm];
  const allowed =
    required.some((key) => permissions[key]) ||
    (allowOwnId && id !== undefined && Number(id) === Number(ownId));

  if (!allowed) return <Navigate to="/inventory" replace />;

  return <>{children}</>;
}
