import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Data Sources
export const dataSources = pgTable("data_sources", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // dialog, qa, faq, empathetic, support, subtitle, instruction
  count: integer("count").default(0),
  license: text("license"),
  status: text("status").default("inactive"), // active, inactive, processing
  url: text("url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Training Data
export const trainingData = pgTable("training_data", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sourceId: varchar("source_id").references(() => dataSources.id),
  userMessage: text("user_message").notNull(),
  botMessage: text("bot_message").notNull(),
  category: text("category"), // dialog, qa, faq, empathetic, support, subtitle, instruction
  variantType: text("variant_type"), // original, similar, novel, paraphrase, extended, concise
  register: text("register"), // formal, informal
  similarityScore: real("similarity_score"),
  piiFlag: boolean("pii_flag").default(false),
  processed: boolean("processed").default(false),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Training Sessions
export const trainingSessions = pgTable("training_sessions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stage: text("stage").notNull(), // warmup, core_dialogs, qa_knowledge, final_finetune
  status: text("status").default("pending"), // pending, running, completed, failed
  currentEpoch: integer("current_epoch").default(0),
  totalEpochs: integer("total_epochs").notNull(),
  trainingLoss: real("training_loss"),
  validationPerplexity: real("validation_perplexity"),
  learningRate: real("learning_rate"),
  batchSize: integer("batch_size"),
  progress: real("progress").default(0),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Checkpoints
export const checkpoints = pgTable("checkpoints", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  sessionId: varchar("session_id").references(() => trainingSessions.id),
  name: text("name").notNull(),
  step: integer("step").notNull(),
  loss: real("loss"),
  perplexity: real("perplexity"),
  isBest: boolean("is_best").default(false),
  filePath: text("file_path"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Chat Conversations
export const conversations = pgTable("conversations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userHash: text("user_hash").notNull(),
  messages: jsonb("messages").notNull(), // array of message objects
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Chat Messages
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  conversationId: varchar("conversation_id").references(() => conversations.id),
  userHash: text("user_hash").notNull(),
  userMessage: text("user_message").notNull(),
  botMessage: text("bot_message").notNull(),
  modelVersion: text("model_version"),
  confidence: real("confidence"),
  category: text("category"),
  variantType: text("variant_type"),
  register: text("register"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Feedback
export const feedback = pgTable("feedback", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  messageId: varchar("message_id").references(() => chatMessages.id),
  userHash: text("user_hash").notNull(),
  type: text("type").notNull(), // positive, negative
  reason: text("reason"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Regeneration Attempts
export const regenerationAttempts = pgTable("regeneration_attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  originalMessageId: varchar("original_message_id").references(() => chatMessages.id),
  attemptNumber: integer("attempt_number").notNull(),
  strategy: text("strategy").notNull(), // temperature_low, temperature_high, diverse_beam
  generatedResponse: text("generated_response").notNull(),
  confidence: real("confidence"),
  accepted: boolean("accepted").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Safety Events
export const safetyEvents = pgTable("safety_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // pii_detected, toxicity_detected, rate_limit_exceeded
  severity: text("severity").default("medium"), // low, medium, high
  description: text("description").notNull(),
  details: jsonb("details"),
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// System Metrics
export const systemMetrics = pgTable("system_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  metricName: text("metric_name").notNull(),
  metricValue: real("metric_value").notNull(),
  metricUnit: text("metric_unit"),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Configuration
export const configuration = pgTable("configuration", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  type: text("type").default("string"), // string, number, boolean, json
  description: text("description"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Create insert schemas
export const insertDataSourceSchema = createInsertSchema(dataSources).omit({ id: true, createdAt: true, updatedAt: true });
export const insertTrainingDataSchema = createInsertSchema(trainingData).omit({ id: true, createdAt: true });
export const insertTrainingSessionSchema = createInsertSchema(trainingSessions).omit({ id: true, createdAt: true });
export const insertCheckpointSchema = createInsertSchema(checkpoints).omit({ id: true, createdAt: true });
export const insertConversationSchema = createInsertSchema(conversations).omit({ id: true, createdAt: true, updatedAt: true });
export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({ id: true, createdAt: true });
export const insertFeedbackSchema = createInsertSchema(feedback).omit({ id: true, createdAt: true });
export const insertRegenerationAttemptSchema = createInsertSchema(regenerationAttempts).omit({ id: true, createdAt: true });
export const insertSafetyEventSchema = createInsertSchema(safetyEvents).omit({ id: true, createdAt: true });
export const insertSystemMetricSchema = createInsertSchema(systemMetrics).omit({ id: true, timestamp: true });
export const insertConfigurationSchema = createInsertSchema(configuration).omit({ id: true, updatedAt: true });

// Infer types
export type DataSource = typeof dataSources.$inferSelect;
export type InsertDataSource = z.infer<typeof insertDataSourceSchema>;
export type TrainingData = typeof trainingData.$inferSelect;
export type InsertTrainingData = z.infer<typeof insertTrainingDataSchema>;
export type TrainingSession = typeof trainingSessions.$inferSelect;
export type InsertTrainingSession = z.infer<typeof insertTrainingSessionSchema>;
export type Checkpoint = typeof checkpoints.$inferSelect;
export type InsertCheckpoint = z.infer<typeof insertCheckpointSchema>;
export type Conversation = typeof conversations.$inferSelect;
export type InsertConversation = z.infer<typeof insertConversationSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type Feedback = typeof feedback.$inferSelect;
export type InsertFeedback = z.infer<typeof insertFeedbackSchema>;
export type RegenerationAttempt = typeof regenerationAttempts.$inferSelect;
export type InsertRegenerationAttempt = z.infer<typeof insertRegenerationAttemptSchema>;
export type SafetyEvent = typeof safetyEvents.$inferSelect;
export type InsertSafetyEvent = z.infer<typeof insertSafetyEventSchema>;
export type SystemMetric = typeof systemMetrics.$inferSelect;
export type InsertSystemMetric = z.infer<typeof insertSystemMetricSchema>;
export type Configuration = typeof configuration.$inferSelect;
export type InsertConfiguration = z.infer<typeof insertConfigurationSchema>;
