import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { events, sermons, prayerRequests } from "@/db/schema";
import ChurchActions from "@/components/ChurchActions";
import Navbar from "@/components/Navbar";
import Hero, { FaithTicker } from "@/components/Hero";
import Community from "@/components/Community";
import Sermons from "@/components/Sermons";
import Agenda from "@/components/Agenda";
import Gallery from "@/components/Gallery";
import Prayer from "@/components/Prayer";
import Donate from "@/components/Donate";
import Visit from "@/components/Visit";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

export const dynamic = "force-dynamic";

async function loadData() {
  const [evt, srm, pry] = await Promise.all([
    db.select().from(events).orderBy(asc(events.eventDate), asc(events.eventTime)).limit(200),
    db.select().from(sermons).orderBy(desc(sermons.preachedAt)).limit(6),
    db.select().from(prayerRequests).where(eq(prayerRequests.isPublic, true)).orderBy(desc(prayerRequests.createdAt)).limit(12),
  ]);
  return { evt, srm, pry };
}

export default async function HomePage() {
  const { evt, srm, pry } = await loadData();
  
  return (
    <ChurchActions>
      <RevealObserver />
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Community />
        <FaithTicker />
        <Sermons initialSermons={srm} />
        <Agenda initialEvents={evt} />
        <Gallery />
        <Prayer initialPrayers={pry} />
        <Donate />
        <Visit />
      </main>
      <Footer />
    </ChurchActions>
  );
}