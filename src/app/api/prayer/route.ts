import { db } from "@/db";
import { prayerRequests } from "@/db/schema";
import { and, desc, eq, sql } from "drizzle-orm";

export const dynamic = "force-dynamic";
export async function GET() {
  const prayers=await db.select().from(prayerRequests).where(eq(prayerRequests.isPublic,true)).orderBy(desc(prayerRequests.createdAt)).limit(40);
  return Response.json({prayers});
}
export async function POST(request:Request) {
  let body;
  try{body=await request.json();}catch{return Response.json({error:"Pedido inválido."},{status:400});}
  const name=typeof body?.name==="string"?body.name.trim():"";
  const text=typeof body?.request==="string"?body.request.trim():"";
  if(name.length>80)return Response.json({error:"O nome pode ter até 80 caracteres."},{status:400});
  if(text.length<8||text.length>600)return Response.json({error:"Seu pedido deve ter entre 8 e 600 caracteres."},{status:400});
  try{
    const [prayer]=await db.insert(prayerRequests).values({name:name||"Anônimo",request:text,isPublic:body?.isPublic===true}).returning();
    return Response.json({prayer},{status:201});
  }catch(error){console.error("Falha ao receber oração:",error);return Response.json({error:"Não conseguimos receber agora. Tente novamente."},{status:503});}
}
export async function PATCH(request:Request) {
  let body;
  try{body=await request.json();}catch{return Response.json({error:"Pedido inválido."},{status:400});}
  const id=Number(body?.id);
  if(!Number.isInteger(id)||id<1)return Response.json({error:"Pedido inválido."},{status:400});
  const [row]=await db.update(prayerRequests).set({prayCount:sql`${prayerRequests.prayCount} + 1`}).where(and(eq(prayerRequests.id,id),eq(prayerRequests.isPublic,true))).returning({prayCount:prayerRequests.prayCount});
  if(!row)return Response.json({error:"Pedido não encontrado."},{status:404});
  return Response.json(row);
}
