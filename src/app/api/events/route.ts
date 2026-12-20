import { db } from "@/db";
import { events } from "@/db/schema";
import { asc } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  const rows = await db.select().from(events).orderBy(asc(events.eventDate), asc(events.eventTime));
  return Response.json({ events: rows });
}
