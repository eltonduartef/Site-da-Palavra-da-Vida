import QRCode from "qrcode";
import { buildPixPayload } from "@/lib/church";

export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  const key = process.env.CHURCH_PIX_KEY?.trim();
  const receiver = process.env.CHURCH_PIX_RECEIVER?.trim();
  if (!key || !receiver) return Response.json({ available: false });
  const raw = new URL(request.url).searchParams.get("amount");
  const amount = raw ? Number(raw) : undefined;
  if (raw && (!Number.isFinite(amount) || !amount || amount < 1 || amount > 100000)) return Response.json({ error: "Escolha um valor entre R$ 1 e R$ 100.000." }, { status: 400 });
  try {
    const payload = buildPixPayload(key, receiver, amount);
    const qr = await QRCode.toDataURL(payload, { width: 300, margin: 2, errorCorrectionLevel: "M", color: { dark: "#1b1c19", light: "#ffffff" } });
    return Response.json({ available: true, payload, qr, key, receiver });
  } catch { return Response.json({ error: "Contribuição online temporariamente indisponível." }, { status: 503 }); }
}
