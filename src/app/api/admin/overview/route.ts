import { db } from "@/db";
import { prayerRequests, subscribers, events, sermons, visitRequests } from "@/db/schema";
import { desc, asc, sql } from "drizzle-orm";
import { isAdminRequest, unauthorized } from "@/lib/admin-api";

export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  if (!isAdminRequest(request)) return unauthorized();
  const [prayers, contacts, schedule, messages, visits, counts] = await Promise.all([
    db.select().from(prayerRequests).orderBy(desc(prayerRequests.createdAt)).limit(150),
    db.select().from(subscribers).orderBy(desc(subscribers.createdAt)).limit(500),
    db.select().from(events).orderBy(asc(events.eventDate)).limit(200),
    db.select().from(sermons).orderBy(desc(sermons.preachedAt)).limit(100),
    db.select().from(visitRequests).orderBy(desc(visitRequests.createdAt)).limit(200),
    db.execute(sql`select
      (select count(*)::int from prayer_requests) as prayers,
      (select count(*)::int from prayer_requests where status = 'pending') as pending,
      (select count(*)::int from prayer_requests where status = 'answered') as answered,
      (select count(*)::int from subscribers) as subscribers,
      (select count(*)::int from events) as events,
      (select count(*)::int from sermons) as sermons,
      (select count(*)::int from visit_requests) as visits`),
  ]);
  const c=counts.rows[0] as {prayers:number;pending:number;answered:number;subscribers:number;events:number;sermons:number;visits:number};
  return Response.json({ stats:{prayersTotal:c.prayers,prayersPending:c.pending,prayersAnswered:c.answered,subscribers:c.subscribers,events:c.events,sermons:c.sermons,visits:c.visits}, prayers,subscribers:contacts,events:schedule,sermons:messages,visits });
}
