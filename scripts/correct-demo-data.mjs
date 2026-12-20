import "dotenv/config";
import { and, eq, inArray, like } from "drizzle-orm";
import { db, pool } from "../src/db/index.ts";
import { events, sermons, prayerRequests, candles, subscribers } from "../src/db/schema.ts";

// Remove somente os registros demonstrativos inseridos na primeira versão.
// Conteúdos posteriores da equipe, solicitações reais e outras tabelas são preservados.
async function main() {
  await db.transaction(async tx => {
    await tx.delete(events).where(and(inArray(events.id,[1,2,3,4,5,6,7,8,9,10,11,12]),inArray(events.title,[
      "Culto de Jovens — Noite de Fogo","Escola Bíblica Dominical — Classe de novos convertidos",
      "Ação Social — Distribuição de cestas básicas","Culto de Famílias","Conferência de Mulheres — \"Vasos de Honra\"",
      "Batismo nas Águas","Ação Social — Mutirão de Limpeza","Encontro de Oração com pastores convidados",
      "Conferência Anual MPV — Noite 1","Conferência Anual MPV — Noite 2","Conferência Anual MPV — Noite 3","Aniversário da Igreja MPV",
    ])));
    await tx.delete(sermons).where(and(inArray(sermons.id,[1,2,3,4,5,6,7]),inArray(sermons.title,[
      "A Palavra que sustenta","O poder da oração coletiva","Firmes na fé, mesmo na tempestade",
      "Restauração para a sua família","Cristo, o fundamento firme","Vivendo pela Palavra todos os dias","A porta da fé se abriu",
    ]),eq(sermons.youtubeUrl,"https://www.youtube.com/@palavradavida.mpdv")));
    await tx.delete(prayerRequests).where(and(inArray(prayerRequests.id,[1,2,3,4,5,6,7,8]),inArray(prayerRequests.request,[
      "Peço oração pela minha mãe, que está internada no Hospital de Urgências. Ela é uma guerreira e eu creio na cura de Deus sobre a vida dela.",
      "Graça e paz! Peço oração pelo meu casamento — estamos atravessando um deserto, mas eu creio que Deus restaura o que foi destruído.",
      "Oração pelo nosso filho, que está longe para estudar. Queremos cercar o coração dele de proteção e direção.",
      "Pela restauração da minha família e pelo perdão que ainda não consegui pedir. O Senhor conhece o meu coração.",
      "Estou desempregada há 4 meses. Peço oração para recolocação no mercado e provisão para a minha casa.",
      "Glória a Deus! O concurso que eu orei tanto pela aprovação foi respondido — fui chamado para a prova oral. Obrigado, Senhor!",
      "Pedido privado: oração pela conferência deste mês — logística, visitantes e unção sobre cada mensagem.",
      "Pela saúde da minha irmã que enfrenta um tratamento de quimioterapia. Que cada sessão seja vencida pela fé.",
    ])));
    const demoCandles=[
      [1,"Ana Paula","pela minha família"],[2,"Anônimo","por cura"],[3,"Pr. Marcos","por Goiânia"],
      [4,"Comunidade MPV","pelos visitantes de domingo"],[5,"Roberto","gratidão por oração atendida"],
      [6,"Anônimo","por paz no lar"],[7,"Família Oliveira","pelo nosso filho"],[8,"Carla","por um emprego"],
    ];
    for(const [id,name,message] of demoCandles)await tx.delete(candles).where(and(eq(candles.id,id),eq(candles.name,name),eq(candles.message,message)));
    await tx.delete(subscribers).where(and(inArray(subscribers.id,[1,2,3]),inArray(subscribers.email,["joao.silva@example.com","maria.ferreira@example.com","carlos.eduardo@example.com"])));
    await tx.update(events).set({location:"Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ"}).where(like(events.location,"%Av. Andrelino de Moraes%"));
  });
  console.log("Dados demonstrativos incorretos removidos; conteúdo da equipe preservado.");
}
main().catch(error=>{console.error(error);process.exitCode=1;}).finally(()=>pool.end());
