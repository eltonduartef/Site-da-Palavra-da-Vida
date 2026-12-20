import { db } from "@/db";
import { sermons } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(sermons).orderBy(desc(sermons.preachedAt)).limit(12);
  return Response.json({ sermons: rows });
}

export async function PATCH(req: Request) {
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
  const [row] = await db
    .update(sermons)
    .set({ likes: sql`${sermons.likes} + 1` })
    .where(eq(sermons.id, id))
    .returning({ likes: sermons.likes });
  if (!row) return Response.json({ error: "Mensagem não encontrada" }, { status: 404 });
  return Response.json({ likes: row.likes });
}
