import { db } from "@/db";
import { subscribers } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function POST(request:Request) {
  let body;
  try{body=await request.json();}catch{return Response.json({error:"Dados inválidos."},{status:400});}
  const name=typeof body?.name==="string"?body.name.trim():"";
  const email=typeof body?.email==="string"?body.email.trim().toLowerCase():"";
  if(name.length<2||name.length>80)return Response.json({error:"Informe seu nome (entre 2 e 80 caracteres)."},{status:400});
  if(email.length>150||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))return Response.json({error:"Informe um e-mail válido."},{status:400});
  try{
    await db.insert(subscribers).values({name,email}).onConflictDoNothing({target:subscribers.email});
    return Response.json({ok:true},{status:201});
  }catch(error){console.error("Falha ao registrar inscrição:",error);return Response.json({error:"Não conseguimos registrar agora. Tente novamente."},{status:503});}
}
