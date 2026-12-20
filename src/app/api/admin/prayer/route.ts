import { db } from "@/db";
import { prayerRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdminRequest, unauthorized } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function PATCH(req: Request) {
  if (!isAdminRequest(req)) return unauthorized();
  let body: { id?: number; status?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }
  const id = Number(body.id);
  const status = body.status ?? "";
  if (!Number.isFinite(id) || !["pending", "prayed", "answered"].includes(status)) {
    return Response.json({ error: "Dados inválidos" }, { status: 400 });
  }
  const [row] = await db
    .update(prayerRequests)
    .set({ status })
    .where(eq(prayerRequests.id, id))
    .returning();
  if (!row) return Response.json({ error: "Pedido não encontrado" }, { status: 404 });
  return Response.json({ prayer: row });
}

export async function DELETE(req: Request) {
  if (!isAdminRequest(req)) return unauthorized();
  let body: { id?: number };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }
  const id = Number(body.id);
  if (!Number.isFinite(id)) {
    return Response.json({ error: "ID inválido" }, { status: 400 });
  }
  await db.delete(prayerRequests).where(eq(prayerRequests.id, id));
  return Response.json({ ok: true });
}
