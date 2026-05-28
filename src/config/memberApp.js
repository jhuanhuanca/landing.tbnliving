/**
 * URL base de la app miembros (Vue) para enlaces desde el sitio público.
 * Build: define `VITE_MEMBER_APP_URL` en `.env.production` (sin barra final).
 */
export function memberAppOrigin() {
  const raw = import.meta.env.VITE_MEMBER_APP_URL || "https://front.tbnliving.com";
  return String(raw).replace(/\/$/, "");
}
