import { db } from "@/db";
import { candles } from "@/db/schema";
import { desc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(candles).orderBy(desc(candles.createdAt)).limit(48);
  return Response.json({ candles: rows });
}

export async function POST(req: Request) {
  let body: { name?: string; message?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Pedido inválido" }, { status: 400 });
  }
  const name = (body.name ?? "").trim().slice(0, 60) || "Anônimo";
  const message = (body.message ?? "").trim().slice(0, 140);
  const [row] = await db.insert(candles).values({ name, message }).returning();
  return Response.json({ candle: row }, { status: 201 });
}
