import {pgTable,serial,varchar,text,integer,timestamp} from "drizzle-orm/pg-core";

export const users = pgTable("users",{
    id:serial("id").primaryKey(),
    name:varchar("name",{length:100}),
    email:varchar("email",{length:255}).unique(),
    createdAt:timestamp("created_at").defaultNow()
});


export const plans = pgTable("plans",{
    id:serial("id").primaryKey(),
    userId:integer("user_id").references(()=>users.id),
    title:varchar("title",{length:255}),
    occasion:varchar("occasion",{length:100}),
    location:varchar("location",{length:255}),
    budget:integer("budget"),
    aiResponse:text("ai_response"),
    createdAt:timestamp("created_at").defaultNow()
});

export const messages = pgTable("messages",{
    id:serial("id").primaryKey(),
    planId:integer("plan_id").references(()=>plans.id),
    role:varchar("role",{length:20}),
    content:text("content"),
    createdAt:timestamp("created_at").defaultNow()
});