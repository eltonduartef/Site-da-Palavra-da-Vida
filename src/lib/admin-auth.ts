import { createHash, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "mpv_admin";
function secret(): string { return process.env.ADMIN_PASSWORD ?? ""; }
export function adminToken(): string {
  return createHash("sha256").update(`mpv-admin::${secret()}`).digest("hex");
}
export function isValidAdminToken(token: string | undefined | null): boolean {
  if (!secret() || !token || !/^[a-f0-9]{64}$/.test(token)) return false;
  return timingSafeEqual(Buffer.from(token, "hex"), Buffer.from(adminToken(), "hex"));
}
export function checkPassword(password: string): boolean {
  const configured = secret();
  if (!configured || typeof password !== "string") return false;
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(configured), hash(password));
}
