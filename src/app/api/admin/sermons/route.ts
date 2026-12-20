import { db } from "@/db";
import { sermons } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdminRequest, unauthorized } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!isAdminRequest(req)) return unauthorized();
  let body: {
    title?: string;
    preacher?: string;
    bibleRef?: string;
    series?: string;
    preachedAt?: string;
    durationMin?: number;
    youtubeUrl?: string;
  };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }
  const title = (body.title ?? "").trim();
  const preachedAt = (body.preachedAt ?? "").trim();
  if (!title || !/^\d{4}-\d{2}-\d{2}$/.test(preachedAt)) {
    return Response.json({ error: "Título e data válida são obrigatórios." }, { status: 400 });
  }
  const [row] = await db
    .insert(sermons)
    .values({
      title: title.slice(0, 180),
      preacher: (body.preacher ?? "Pr. Presidente").trim().slice(0, 80),
      bibleRef: (body.bibleRef ?? "").trim().slice(0, 80),
      series: (body.series ?? "Culto de Celebração").trim().slice(0, 80),
      preachedAt,
      durationMin: Math.max(1, Math.min(300, Number(body.durationMin) || 45)),
      youtubeUrl: (body.youtubeUrl ?? "").trim().slice(0, 300),
    })
    .returning();
  return Response.json({ sermon: row }, { status: 201 });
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
  await db.delete(sermons).where(eq(sermons.id, id));
  return Response.json({ ok: true });
}
