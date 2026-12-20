import { isValidAdminToken, ADMIN_COOKIE } from "./admin-auth";

export function isAdminRequest(req: Request): boolean {
  const header = req.headers.get("cookie") ?? "";
  const match = header
    .split(";")
    .map((s) => s.trim())
    .find((s) => s.startsWith(`${ADMIN_COOKIE}=`));
  const token = match ? decodeURIComponent(match.slice(ADMIN_COOKIE.length + 1)) : undefined;
  return isValidAdminToken(token);
}

export function unauthorized() {
  return Response.json({ error: "Não autorizado" }, { status: 401 });
}
