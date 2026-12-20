import {
  pgTable,
  serial,
  text,
  boolean,
  timestamp,
  date,
  integer,
} from "drizzle-orm/pg-core";

export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  eventDate: date("event_date").notNull(),
  eventTime: text("event_time").notNull().default("19:30"),
  location: text("location")
    .notNull()
    .default("Rua Paranaíba, 419 — Operário, Rio das Ostras/RJ"),
  category: text("category").notNull().default("Culto"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const sermons = pgTable("sermons", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  preacher: text("preacher").notNull().default("Pr. Presidente"),
  bibleRef: text("bible_ref").notNull().default(""),
  series: text("series").notNull().default("Culto de Celebração"),
  preachedAt: date("preached_at").notNull(),
  durationMin: integer("duration_min").notNull().default(45),
  youtubeUrl: text("youtube_url").notNull().default(""),
  likes: integer("likes").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const prayerRequests = pgTable("prayer_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  request: text("request").notNull(),
  isPublic: boolean("is_public").notNull().default(false),
  status: text("status").notNull().default("pending"), // pending | prayed | answered
  prayCount: integer("pray_count").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const candles = pgTable("candles", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default("Anônimo"),
  message: text("message").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const visitRequests = pgTable("visit_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  visitDate: date("visit_date"),
  people: integer("people").notNull().default(1),
  message: text("message").notNull().default(""),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type VisitRequest = typeof visitRequests.$inferSelect;
export type Event = typeof events.$inferSelect;
export type Sermon = typeof sermons.$inferSelect;
export type PrayerRequest = typeof prayerRequests.$inferSelect;
export type Subscriber = typeof subscribers.$inferSelect;
export type Candle = typeof candles.$inferSelect;
