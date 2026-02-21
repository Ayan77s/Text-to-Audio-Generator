import { sql } from "drizzle-orm";
import {
  pgTable,
  text,
  varchar,
  timestamp,
  integer,
  boolean,
  decimal,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const audioGenerations = pgTable("audio_generations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  inputText: text("input_text").notNull(),
  audioUrl: text("audio_url"),
  duration: decimal("duration", { precision: 10, scale: 2 }),
  voice: varchar("voice").notNull().default("alloy"),
  speed: decimal("speed", { precision: 3, scale: 2 }).notNull().default("1"),
  model: varchar("model").notNull().default("tts-1"),
  status: varchar("status").notNull().default("pending"), // pending, processing, completed, failed
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const textGenerations = pgTable("text_generations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  prompt: text("prompt").notNull(),
  generatedText: text("generated_text"),
  model: varchar("model").notNull().default("gpt2"),
  temperature: decimal("temperature", { precision: 3, scale: 2 })
    .notNull()
    .default("0.7"),
  maxTokens: integer("max_tokens").notNull().default(256),
  status: varchar("status").notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertAudioGenSchema = createInsertSchema(audioGenerations).pick({
  inputText: true,
  voice: true,
  speed: true,
  model: true,
});

export const insertTextGenSchema = createInsertSchema(textGenerations).pick({
  prompt: true,
  model: true,
  temperature: true,
  maxTokens: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type AudioGeneration = typeof audioGenerations.$inferSelect;
export type TextGeneration = typeof textGenerations.$inferSelect;
