import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  price: integer("price").notNull(),
  imageUrl: text("image_url").notNull(),
  postUrl: text("post_url").notNull(),
  location: text("location"),
  source: text("source"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  createdAt: true,
});

export type InsertPost = z.infer<typeof insertPostSchema>;
export type Post = typeof posts.$inferSelect;

export const filterConfig = pgTable("filter_config", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  include: text("include").array().notNull().default(sql`ARRAY[]::text[]`),
  exclude: text("exclude").array().notNull().default(sql`ARRAY[]::text[]`),
  priceMin: doublePrecision("price_min"),
  priceMax: doublePrecision("price_max"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertFilterConfigSchema = createInsertSchema(filterConfig).omit({
  id: true,
  updatedAt: true,
});

export type InsertFilterConfig = z.infer<typeof insertFilterConfigSchema>;
export type FilterConfig = typeof filterConfig.$inferSelect;

export const botStatus = pgTable("bot_status", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  running: boolean("running").notNull().default(false),
  lastCheckTs: timestamp("last_check_ts"),
  alertsToday: integer("alerts_today").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBotStatusSchema = createInsertSchema(botStatus).omit({
  id: true,
  updatedAt: true,
});

export type InsertBotStatus = z.infer<typeof insertBotStatusSchema>;
export type BotStatus = typeof botStatus.$inferSelect;

export const botSettings = pgTable("bot_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  baseUrl: text("base_url"),
  telegramBotToken: text("telegram_bot_token"),
  telegramAdminChatId: text("telegram_admin_chat_id"),
  mode: text("mode").notNull().default("rest"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertBotSettingsSchema = createInsertSchema(botSettings).omit({
  id: true,
  updatedAt: true,
});

export type InsertBotSettings = z.infer<typeof insertBotSettingsSchema>;
export type BotSettings = typeof botSettings.$inferSelect;
