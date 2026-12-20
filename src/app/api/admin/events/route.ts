import { db } from "@/db";
import { events } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdminRequest, unauthorized } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return unauthorized();
  let body: {
    title?: string;
    description?: string;
    eventDate?: string;
    eventTime?: string;
    location?: string;
    category?: string;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }
  const title = (body.title ?? "").trim();
  const eventDate = (body.eventDate ?? "").trim();
  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    return Response.json({ error: "Título e data válida são obrigatórios." }, { status: 400 });
  }
  const [row] = await db
    .insert(events)
    .values({
      title: title.slice(0, 140),
      description: (body.description ?? "").trim().slice(0, 500),
      eventDate,
      eventTime: (body.eventTime ?? "19:30").trim().slice(0, 5),
      location:
        (body.location ?? "").trim().slice(0, 160) ||
        "Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ",
      category: (body.category ?? "Culto").trim().slice(0, 40) || "Culto",
    })
    .returning();
  return Response.json({ event: row }, { status: 201 });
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
  await db.delete(events).where(eq(events.id, id));
  return Response.json({ ok: true });
}
