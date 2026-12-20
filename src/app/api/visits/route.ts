import { db } from "@/db";
import { visitRequests } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Dados inválidos." }, { status: 400 }); }
  if (!body || typeof body !== "object") return Response.json({ error: "Dados inválidos." }, { status: 400 });
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const visitDate = typeof body.visitDate === "string" ? body.visitDate.trim() : "";
  const people = Number(body.people);
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (name.length < 2 || name.length > 80) return Response.json({ error: "Informe seu nome (entre 2 e 80 caracteres)." }, { status: 400 });
  if (email.length > 150 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ error: "Informe um e-mail válido." }, { status: 400 });
  if (!Number.isInteger(people) || people < 1 || people > 8) return Response.json({ error: "Selecione de 1 a 8 pessoas." }, { status: 400 });
  if (visitDate) {
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate) || Number.isNaN(Date.parse(`${visitDate}T12:00:00Z`)) || visitDate < today || new Date(`${visitDate}T12:00:00Z`).toISOString().slice(0,10) !== visitDate) return Response.json({ error: "Escolha uma data válida a partir de hoje." }, { status: 400 });
  }
  if (message.length > 400) return Response.json({ error: "A mensagem pode ter até 400 caracteres." }, { status: 400 });
  try {
    const [visit] = await db.insert(visitRequests).values({ name, email, visitDate: visitDate || null, people, message }).returning({ id: visitRequests.id });
    return Response.json({ ok: true, id: visit.id }, { status: 201 });
  } catch (error) { console.error("Falha ao registrar visita:", error); return Response.json({ error: "Não conseguimos salvar agora. Tente novamente." }, { status: 503 }); }
}
