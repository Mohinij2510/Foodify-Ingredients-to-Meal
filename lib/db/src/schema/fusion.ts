import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const fusionDishesTable = pgTable("fusion_dishes", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  cuisine1: text("cuisine1").notNull(),
  cuisine2: text("cuisine2").notNull(),
  ingredients: text("ingredients").notNull(),
  instructions: text("instructions").notNull(),
  tips: text("tips").notNull(),
  nutrition: text("nutrition"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertFusionDishSchema = createInsertSchema(fusionDishesTable).omit({ id: true, createdAt: true });
export type InsertFusionDish = z.infer<typeof insertFusionDishSchema>;
export type FusionDish = typeof fusionDishesTable.$inferSelect;
