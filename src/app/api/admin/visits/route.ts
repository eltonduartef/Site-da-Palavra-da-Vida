import { db } from "@/db";
import { visitRequests } from "@/db/schema";
import { eq } from "drizzle-orm";
import { isAdminRequest, unauthorized } from "@/lib/admin-api";

export const dynamic = "force-dynamic";
export async function PATCH(request: Request) {
  if (!isAdminRequest(request)) return unauthorized();
  let body;
  try { body = await request.json(); } catch { return Response.json({ error: "Dados inválidos." }, { status:400 }); }
  const id=Number(body?.id), status=body?.status;
  if (!Number.isInteger(id)||id<1||!["new","contacted","visited"].includes(status)) return Response.json({error:"Dados inválidos."},{status:400});
  const [visit]=await db.update(visitRequests).set({status}).where(eq(visitRequests.id,id)).returning();
  if(!visit)return Response.json({error:"Visita não encontrada."},{status:404});
  return Response.json({visit});
}
export async function DELETE(request: Request) {
  if (!isAdminRequest(request)) return unauthorized();
  let body;
  try { body = await request.json(); } catch { return Response.json({error:"Dados inválidos."},{status:400}); }
  const id=Number(body?.id);
  if(!Number.isInteger(id)||id<1)return Response.json({error:"ID inválido."},{status:400});
  await db.delete(visitRequests).where(eq(visitRequests.id,id));
  return Response.json({ok:true});
}
