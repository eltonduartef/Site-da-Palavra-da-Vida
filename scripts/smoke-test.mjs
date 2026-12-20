import "dotenv/config";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { and, eq } from "drizzle-orm";
import { db, pool } from "../src/db/index.ts";
import { events, prayerRequests, subscribers, visitRequests } from "../src/db/schema.ts";

const url=process.env.TEST_BASE_URL??"http://127.0.0.1:3000";
const stamp=Date.now();
const email=`ui-test-${stamp}@example.test`;
const prayerText=`Pedido de teste automatizado ${stamp}, remover após a verificação.`;
const eventTitle=`Verificação de interface ${stamp}`;
let visitId, prayerId, publicPrayerId, eventId;
const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
const context=await browser.newContext({viewport:{width:1440,height:1000},locale:"pt-BR",timezoneId:"America/Sao_Paulo"});
const page=await context.newPage();
const errors=[];
page.on("pageerror",error=>errors.push(error.message));
const shot=async(name,fullPage=false)=>{await page.screenshot({path:`artifacts/${name}.png`,fullPage,animations:"disabled"});};
const openHome=async()=>{await page.goto(url,{waitUntil:"domcontentloaded"});await page.locator("h1").waitFor();await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(250);};

try{
  await mkdir("artifacts",{recursive:true});
  await openHome();
  assert.match(await page.locator("h1").innerText(),/Uma fé viva/);
  assert.equal(await page.locator("body").innerText().then(text=>/Goiânia|Andrelino|01\.186\.115/.test(text)),false,"No unrelated church information");
  const hero=await page.evaluate(()=>({buttons:document.querySelector(".hero-buttons").getBoundingClientRect().bottom,address:document.querySelector(".hero-bottom").getBoundingClientRect().top,overflow:document.documentElement.scrollWidth>innerWidth+1}));
  assert(hero.buttons<hero.address,`Hero content overlap: ${JSON.stringify(hero)}`);
  assert(!hero.overflow,"No desktop horizontal overflow");
  await shot("desktop");
  await page.locator("img").evaluateAll(images=>images.forEach(image=>image.loading="eager"));
  await page.waitForTimeout(750);
  await shot("full-page",true);

  // Invalid public requests must not insert data.
  assert.equal((await context.request.post(`${url}/api/visits`,{data:{name:"A",email:"bad",people:0}})).status(),400);
  assert.equal((await context.request.post(`${url}/api/prayer`,{data:{request:"x"}})).status(),400);
  assert.equal((await context.request.post(`${url}/api/subscribe`,{data:{name:"Teste",email:"bad"}})).status(),400);
  const contribution=await context.request.get(`${url}/api/contribution`);
  assert.equal(contribution.status(),200);
  const pix=await contribution.json();
  if(!process.env.CHURCH_PIX_KEY) assert.equal(pix.available,false,"No unconfirmed PIX key");
  assert.equal((await context.request.get(`${url}/api/admin/overview`)).status(),401);

  // Visit form saves in PostgreSQL.
  await page.getByRole("button",{name:/Sou novo aqui/}).click();
  const visitDialog=page.getByRole("dialog",{name:"Sua primeira visita começa aqui."});
  await visitDialog.waitFor({state:"visible"});
  await page.locator("#visit-name").fill("Visita de teste");
  await page.locator("#visit-email").fill(email);
  await page.locator("#visit-people").selectOption("2");
  const [visitResponse]=await Promise.all([page.waitForResponse(response=>response.url().endsWith("/api/visits")&&response.request().method()==="POST"),visitDialog.getByRole("button",{name:"Quero conhecer a igreja",exact:true}).click()]);
  assert.equal(visitResponse.status(),201);visitId=(await visitResponse.json()).id;
  await page.getByRole("heading",{name:"Vai ser bom ter você aqui."}).waitFor();
  await page.keyboard.press("Escape");
  await visitDialog.waitFor({state:"hidden"});

  // Private by default; never appears on the public prayer API.
  assert.equal(await page.locator(".form-checkbox input").isChecked(),false);
  await page.locator("#prayer-name").fill("Oração de teste");
  await page.locator("#prayer-request").fill(prayerText);
  const [prayerResponse]=await Promise.all([page.waitForResponse(response=>response.url().endsWith("/api/prayer")&&response.request().method()==="POST"),page.getByRole("button",{name:"Enviar meu pedido"}).click()]);
  assert.equal(prayerResponse.status(),201);const savedPrayer=(await prayerResponse.json()).prayer;prayerId=savedPrayer.id;assert.equal(savedPrayer.isPublic,false);
  let publicPrayers=(await(await context.request.get(`${url}/api/prayer`)).json()).prayers;
  assert(!publicPrayers.some(prayer=>prayer.id===prayerId));
  const publicResponse=await context.request.post(`${url}/api/prayer`,{data:{name:"Comunidade de teste",request:`${prayerText} Público.`,isPublic:true}});
  publicPrayerId=(await publicResponse.json()).prayer.id;
  await openHome();
  const publicCard=page.locator(".prayer-item").filter({hasText:`${prayerText} Público.`});
  await publicCard.getByRole("button",{name:/Vou orar por você/}).click();
  await publicCard.getByRole("button",{name:/Orei por você · 1/}).waitFor();
  assert.equal(await publicCard.getByRole("button").isDisabled(),true);

  // Mailing list registration.
  await page.locator("#newsletter-name").fill("Inscrição de teste");
  await page.locator("#newsletter-email").fill(email);
  await page.getByRole("button",{name:/Quero ficar por dentro/}).click();
  await page.getByText("Você está na lista.",{exact:true}).waitFor();

  // Authenticated team area and visit status.
  await page.goto(`${url}/admin`,{waitUntil:"domcontentloaded"});
  await page.locator("#admin-password").waitFor();
  await page.locator("#admin-password").fill(process.env.ADMIN_PASSWORD??"");
  await page.getByRole("button",{name:"Entrar no painel"}).click();
  await page.getByRole("heading",{name:"Um novo começo por aqui."}).waitFor();
  const visitCard=page.locator("article").filter({hasText:email});
  await visitCard.getByRole("combobox").selectOption("contacted");
  await visitCard.getByText("Em contato",{exact:true}).first().waitFor();
  const overview=await(await context.request.get(`${url}/api/admin/overview`)).json();
  assert(overview.visits.some(visit=>visit.id===visitId&&visit.status==="contacted"));
  assert(overview.prayers.some(prayer=>prayer.id===prayerId));

  // Calendar publishing and public display.
  const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
  const eventDate=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo"}).format(tomorrow);
  const eventResponse=await context.request.post(`${url}/api/admin/events`,{data:{title:eventTitle,eventDate,eventTime:"19:00",category:"Especial",description:"Teste temporário de publicação."}});
  assert.equal(eventResponse.status(),201);const createdEvent=(await eventResponse.json()).event;eventId=createdEvent.id;
  assert.equal(createdEvent.location,"Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ");
  await openHome();
  const eventCalendarDate=new Date(`${eventDate}T12:00:00-03:00`);
  const header=page.locator(".calendar-head h3");
  const initialMonth=await header.innerText();
  await page.getByRole("button",{name:"Próximo mês",exact:true}).click();
  assert.notEqual(await header.innerText(),initialMonth);
  await page.getByRole("button",{name:"Mês anterior",exact:true}).click();
  const wantedMonth=new Intl.DateTimeFormat("pt-BR",{month:"long",year:"numeric"}).format(eventCalendarDate);
  if((await header.innerText()).toLowerCase()!==wantedMonth)await page.getByRole("button",{name:"Próximo mês",exact:true}).click();
  const dayLabel=new Intl.DateTimeFormat("pt-BR",{weekday:"long",day:"numeric",month:"long"}).format(eventCalendarDate)+", com programação";
  await page.getByRole("button",{name:dayLabel,exact:true}).click();
  await page.locator(".calendar-detail").getByText(eventTitle,{exact:true}).waitFor();

  // Mobile menu, responsive width, dialogs and image navigation.
  await page.setViewportSize({width:390,height:844});
  await openHome();
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,"No mobile horizontal overflow");
  await shot("mobile");
  await page.getByRole("button",{name:"Abrir menu",exact:true}).click();
  await page.getByRole("navigation",{name:"Menu para celular"}).getByRole("link",{name:"Pedido de oração"}).click();
  assert.equal(await page.locator("#mobile-menu").count(),0);
  await page.getByRole("button",{name:/Sou novo aqui/}).click();
  await page.getByRole("dialog",{name:"Sua primeira visita começa aqui."}).waitFor({state:"visible"});
  await shot("mobile-form");
  assert.equal(await page.getByRole("dialog").evaluate(dialog=>dialog.scrollWidth>dialog.clientWidth+1),false);
  await page.keyboard.press("Escape");
  await page.getByRole("button",{name:"Ampliar: Juntos em adoração"}).click();
  await page.getByRole("button",{name:"Próxima foto",exact:true}).click();
  await page.getByRole("dialog",{name:"Uma vida de louvor"}).waitFor({state:"visible"});
  await page.keyboard.press("Escape");
  assert.deepEqual(errors,[],"No React or browser runtime errors");
  console.log("PASS: desktop/mobile, no overflow, visit form + admin status, private/public prayers, prayer reaction, newsletter, admin authentication, calendar publishing, image lightbox, unconfigured PIX safety.");
} finally {
  await browser.close();
  if(visitId)await db.delete(visitRequests).where(and(eq(visitRequests.id,visitId),eq(visitRequests.email,email)));
  if(prayerId)await db.delete(prayerRequests).where(eq(prayerRequests.id,prayerId));
  if(publicPrayerId)await db.delete(prayerRequests).where(eq(prayerRequests.id,publicPrayerId));
  if(eventId)await db.delete(events).where(and(eq(events.id,eventId),eq(events.title,eventTitle)));
  await db.delete(subscribers).where(eq(subscribers.email,email));
  await pool.end();
}
