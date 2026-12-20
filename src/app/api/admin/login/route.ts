import { ADMIN_COOKIE, adminToken, checkPassword } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";
export async function POST(request:Request) {
  let body;
  try{body=await request.json();}catch{return Response.json({error:"Dados inválidos."},{status:400});}
  if(typeof body?.password!=="string"||!checkPassword(body.password))return Response.json({error:"Senha incorreta."},{status:401});
  const secure=new URL(request.url).protocol==="https:"||request.headers.get("x-forwarded-proto")?.split(",")[0].trim()==="https";
  const response=Response.json({ok:true});
  response.headers.append("Set-Cookie",`${ADMIN_COOKIE}=${adminToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60*60*24}${secure?"; Secure":""}`);
  return response;
}
