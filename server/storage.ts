import {
  type DataSource, type InsertDataSource,
  type TrainingData, type InsertTrainingData,
  type TrainingSession, type InsertTrainingSession,
  type Checkpoint, type InsertCheckpoint,
  type Conversation, type InsertConversation,
  type ChatMessage, type InsertChatMessage,
  type Feedback, type InsertFeedback,
  type RegenerationAttempt, type InsertRegenerationAttempt,
  type SafetyEvent, type InsertSafetyEvent,
  type SystemMetric, type InsertSystemMetric,
  type Configuration, type InsertConfiguration,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Data Sources
  getDataSources(): Promise<DataSource[]>;
  getDataSource(id: string): Promise<DataSource | undefined>;
  createDataSource(dataSource: InsertDataSource): Promise<DataSource>;
  updateDataSource(id: string, updates: Partial<InsertDataSource>): Promise<DataSource | undefined>;
  
  // Training Data
  getTrainingData(limit?: number, offset?: number): Promise<TrainingData[]>;
  createTrainingData(data: InsertTrainingData): Promise<TrainingData>;
  getTrainingDataBySource(sourceId: string): Promise<TrainingData[]>;
  
  // Training Sessions
  getTrainingSessions(): Promise<TrainingSession[]>;
  getCurrentTrainingSession(): Promise<TrainingSession | undefined>;
  createTrainingSession(session: InsertTrainingSession): Promise<TrainingSession>;
  updateTrainingSession(id: string, updates: Partial<InsertTrainingSession>): Promise<TrainingSession | undefined>;
  
  // Checkpoints
  getCheckpoints(sessionId?: string): Promise<Checkpoint[]>;
  createCheckpoint(checkpoint: InsertCheckpoint): Promise<Checkpoint>;
  getBestCheckpoint(): Promise<Checkpoint | undefined>;
  
  // Conversations & Messages
  getConversations(userHash: string): Promise<Conversation[]>;
  createConversation(conversation: InsertConversation): Promise<Conversation>;
  updateConversation(id: string, updates: Partial<InsertConversation>): Promise<Conversation | undefined>;
  getChatMessages(conversationId: string): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Feedback
  getFeedback(limit?: number, type?: string): Promise<Feedback[]>;
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;
  getFeedbackStats(): Promise<{ total: number; positive: number; negative: number; successRate: number }>;
  
  // Regeneration
  getRegenerationAttempts(messageId: string): Promise<RegenerationAttempt[]>;
  createRegenerationAttempt(attempt: InsertRegenerationAttempt): Promise<RegenerationAttempt>;
  getRegenerationStats(): Promise<{ total: number; successful: number; humanReview: number }>;
  
  // Safety
  getSafetyEvents(limit?: number): Promise<SafetyEvent[]>;
  createSafetyEvent(event: InsertSafetyEvent): Promise<SafetyEvent>;
  getSafetyStats(): Promise<{ piiDetected: number; toxicityDetected: number; totalScanned: number }>;
  
  // System Metrics
  getSystemMetrics(metricName?: string, limit?: number): Promise<SystemMetric[]>;
  createSystemMetric(metric: InsertSystemMetric): Promise<SystemMetric>;
  getLatestMetrics(): Promise<{ [key: string]: number }>;
  
  // Configuration
  getConfiguration(): Promise<Configuration[]>;
  getConfigValue(key: string): Promise<string | undefined>;
  setConfigValue(key: string, value: string, type?: string, description?: string): Promise<Configuration>;
}

export class MemStorage implements IStorage {
  private dataSources: Map<string, DataSource> = new Map();
  private trainingData: Map<string, TrainingData> = new Map();
  private trainingSessions: Map<string, TrainingSession> = new Map();
  private checkpoints: Map<string, Checkpoint> = new Map();
  private conversations: Map<string, Conversation> = new Map();
  private chatMessages: Map<string, ChatMessage> = new Map();
  private feedback: Map<string, Feedback> = new Map();
  private regenerationAttempts: Map<string, RegenerationAttempt> = new Map();
  private safetyEvents: Map<string, SafetyEvent> = new Map();
  private systemMetrics: Map<string, SystemMetric> = new Map();
  private configuration: Map<string, Configuration> = new Map();

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize with some default data sources
    const defaultSources: InsertDataSource[] = [
      { name: "Türkçe Diyalog Seti v1", type: "dialog", count: 25400, license: "MIT License", status: "active", url: "https://example.com/turkish-dialogs" },
      { name: "Soru-Cevap Veri Seti", type: "qa", count: 18700, license: "Creative Commons", status: "processing", url: "https://example.com/qa-dataset" },
      { name: "Empatik Diyaloglar", type: "empathetic", count: 12100, license: "Apache 2.0", status: "active", url: "https://example.com/empathetic" },
    ];

    defaultSources.forEach(source => {
      this.createDataSource(source);
    });

    // Initialize default configuration
    const defaultConfig = [
      { key: "model.temperature", value: "0.7", type: "number", description: "Model temperature setting" },
      { key: "model.max_tokens", value: "512", type: "number", description: "Maximum tokens per response" },
      { key: "model.top_p", value: "0.9", type: "number", description: "Top-p sampling parameter" },
      { key: "pipeline.batch_size", value: "4", type: "number", description: "Training batch size" },
      { key: "pipeline.learning_rate", value: "5e-5", type: "string", description: "Learning rate for training" },
      { key: "safety.pii_detection", value: "true", type: "boolean", description: "Enable PII detection" },
      { key: "safety.toxicity_filter", value: "true", type: "boolean", description: "Enable toxicity filtering" },
      { key: "safety.rate_limit", value: "60", type: "number", description: "Rate limit per minute" },
    ];

    defaultConfig.forEach(config => {
      this.setConfigValue(config.key, config.value, config.type, config.description);
    });

    // Initialize system metrics
    const metrics = [
      { metricName: "cpu_usage", metricValue: 45, metricUnit: "%" },
      { metricName: "memory_usage", metricValue: 67, metricUnit: "%" },
      { metricName: "disk_usage", metricValue: 23, metricUnit: "%" },
      { metricName: "total_data", metricValue: 127500, metricUnit: "records" },
      { metricName: "model_performance", metricValue: 94.2, metricUnit: "%" },
      { metricName: "daily_queries", metricValue: 2800, metricUnit: "count" },
      { metricName: "positive_rate", metricValue: 87.4, metricUnit: "%" },
    ];

    metrics.forEach(metric => {
      this.createSystemMetric(metric);
    });
  }

  // Data Sources
  async getDataSources(): Promise<DataSource[]> {
    return Array.from(this.dataSources.values());
  }

  async getDataSource(id: string): Promise<DataSource | undefined> {
    return this.dataSources.get(id);
  }

  async createDataSource(dataSource: InsertDataSource): Promise<DataSource> {
    const id = randomUUID();
    const now = new Date();
    const newDataSource: DataSource = {
      ...dataSource,
      id,
      createdAt: now,
      updatedAt: now,
      status: dataSource.status || null,
      url: dataSource.url || null,
      count: dataSource.count || null,
      license: dataSource.license || null,
    };
    this.dataSources.set(id, newDataSource);
    return newDataSource;
  }

  async updateDataSource(id: string, updates: Partial<InsertDataSource>): Promise<DataSource | undefined> {
    const existing = this.dataSources.get(id);
    if (!existing) return undefined;
    
    const updated: DataSource = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.dataSources.set(id, updated);
    return updated;
  }

  // Training Data
  async getTrainingData(limit = 100, offset = 0): Promise<TrainingData[]> {
    const data = Array.from(this.trainingData.values());
    return data.slice(offset, offset + limit);
  }

  async createTrainingData(data: InsertTrainingData): Promise<TrainingData> {
    const id = randomUUID();
    const newData: TrainingData = {
      ...data,
      id,
      createdAt: new Date(),
      metadata: data.metadata || {},
      category: data.category || null,
      variantType: data.variantType || null,
      register: data.register || null,
      sourceId: data.sourceId || null,
      similarityScore: data.similarityScore || null,
      piiFlag: data.piiFlag || null,
      processed: data.processed || null,
    };
    this.trainingData.set(id, newData);
    return newData;
  }

  async getTrainingDataBySource(sourceId: string): Promise<TrainingData[]> {
    return Array.from(this.trainingData.values()).filter(data => data.sourceId === sourceId);
  }

  // Training Sessions
  async getTrainingSessions(): Promise<TrainingSession[]> {
    return Array.from(this.trainingSessions.values()).sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async getCurrentTrainingSession(): Promise<TrainingSession | undefined> {
    const sessions = Array.from(this.trainingSessions.values());
    return sessions.find(session => session.status === "running");
  }

  async createTrainingSession(session: InsertTrainingSession): Promise<TrainingSession> {
    const id = randomUUID();
    const newSession: TrainingSession = {
      ...session,
      id,
      createdAt: new Date(),
    };
    this.trainingSessions.set(id, newSession);
    return newSession;
  }

  async updateTrainingSession(id: string, updates: Partial<InsertTrainingSession>): Promise<TrainingSession | undefined> {
    const existing = this.trainingSessions.get(id);
    if (!existing) return undefined;
    
    const updated: TrainingSession = { ...existing, ...updates };
    this.trainingSessions.set(id, updated);
    return updated;
  }

  // Checkpoints
  async getCheckpoints(sessionId?: string): Promise<Checkpoint[]> {
    let checkpoints = Array.from(this.checkpoints.values());
    if (sessionId) {
      checkpoints = checkpoints.filter(cp => cp.sessionId === sessionId);
    }
    return checkpoints.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createCheckpoint(checkpoint: InsertCheckpoint): Promise<Checkpoint> {
    const id = randomUUID();
    const newCheckpoint: Checkpoint = {
      ...checkpoint,
      id,
      createdAt: new Date(),
    };
    this.checkpoints.set(id, newCheckpoint);
    return newCheckpoint;
  }

  async getBestCheckpoint(): Promise<Checkpoint | undefined> {
    return Array.from(this.checkpoints.values()).find(cp => cp.isBest);
  }

  // Conversations & Messages
  async getConversations(userHash: string): Promise<Conversation[]> {
    return Array.from(this.conversations.values()).filter(conv => conv.userHash === userHash);
  }

  async createConversation(conversation: InsertConversation): Promise<Conversation> {
    const id = randomUUID();
    const now = new Date();
    const newConversation: Conversation = {
      ...conversation,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.conversations.set(id, newConversation);
    return newConversation;
  }

  async updateConversation(id: string, updates: Partial<InsertConversation>): Promise<Conversation | undefined> {
    const existing = this.conversations.get(id);
    if (!existing) return undefined;
    
    const updated: Conversation = {
      ...existing,
      ...updates,
      updatedAt: new Date(),
    };
    this.conversations.set(id, updated);
    return updated;
  }

  async getChatMessages(conversationId: string): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.conversationId === conversationId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  async createChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const id = randomUUID();
    const newMessage: ChatMessage = {
      ...message,
      id,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, newMessage);
    return newMessage;
  }

  // Feedback
  async getFeedback(limit = 100, type?: string): Promise<Feedback[]> {
    let feedback = Array.from(this.feedback.values());
    if (type) {
      feedback = feedback.filter(f => f.type === type);
    }
    return feedback
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }

  async createFeedback(feedback: InsertFeedback): Promise<Feedback> {
    const id = randomUUID();
    const newFeedback: Feedback = {
      ...feedback,
      id,
      createdAt: new Date(),
    };
    this.feedback.set(id, newFeedback);
    return newFeedback;
  }

  async getFeedbackStats(): Promise<{ total: number; positive: number; negative: number; successRate: number }> {
    const allFeedback = Array.from(this.feedback.values());
    const total = allFeedback.length;
    const positive = allFeedback.filter(f => f.type === "positive").length;
    const negative = allFeedback.filter(f => f.type === "negative").length;
    const successRate = total > 0 ? (positive / total) * 100 : 0;
    
    return { total, positive, negative, successRate };
  }

  // Regeneration
  async getRegenerationAttempts(messageId: string): Promise<RegenerationAttempt[]> {
    return Array.from(this.regenerationAttempts.values())
      .filter(attempt => attempt.originalMessageId === messageId)
      .sort((a, b) => a.attemptNumber - b.attemptNumber);
  }

  async createRegenerationAttempt(attempt: InsertRegenerationAttempt): Promise<RegenerationAttempt> {
    const id = randomUUID();
    const newAttempt: RegenerationAttempt = {
      ...attempt,
      id,
      createdAt: new Date(),
    };
    this.regenerationAttempts.set(id, newAttempt);
    return newAttempt;
  }

  async getRegenerationStats(): Promise<{ total: number; successful: number; humanReview: number }> {
    const attempts = Array.from(this.regenerationAttempts.values());
    const total = attempts.length;
    const successful = attempts.filter(a => a.accepted).length;
    const humanReview = attempts.filter(a => !a.accepted && a.attemptNumber >= 3).length;
    
    return { total, successful, humanReview };
  }

  // Safety
  async getSafetyEvents(limit = 100): Promise<SafetyEvent[]> {
    return Array.from(this.safetyEvents.values())
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }

  async createSafetyEvent(event: InsertSafetyEvent): Promise<SafetyEvent> {
    const id = randomUUID();
    const newEvent: SafetyEvent = {
      ...event,
      id,
      createdAt: new Date(),
    };
    this.safetyEvents.set(id, newEvent);
    return newEvent;
  }

  async getSafetyStats(): Promise<{ piiDetected: number; toxicityDetected: number; totalScanned: number }> {
    const events = Array.from(this.safetyEvents.values());
    const piiDetected = events.filter(e => e.type === "pii_detected").length;
    const toxicityDetected = events.filter(e => e.type === "toxicity_detected").length;
    const totalScanned = 12400; // Mock value
    
    return { piiDetected, toxicityDetected, totalScanned };
  }

  // System Metrics
  async getSystemMetrics(metricName?: string, limit = 100): Promise<SystemMetric[]> {
    let metrics = Array.from(this.systemMetrics.values());
    if (metricName) {
      metrics = metrics.filter(m => m.metricName === metricName);
    }
    return metrics
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  async createSystemMetric(metric: InsertSystemMetric): Promise<SystemMetric> {
    const id = randomUUID();
    const newMetric: SystemMetric = {
      ...metric,
      id,
      timestamp: new Date(),
    };
    this.systemMetrics.set(id, newMetric);
    return newMetric;
  }

  async getLatestMetrics(): Promise<{ [key: string]: number }> {
    const metrics = Array.from(this.systemMetrics.values());
    const latest: { [key: string]: number } = {};
    
    // Get latest value for each metric name
    metrics.forEach(metric => {
      if (!latest[metric.metricName] || new Date(metric.timestamp) > new Date(latest[metric.metricName + '_timestamp'])) {
        latest[metric.metricName] = metric.metricValue;
        latest[metric.metricName + '_timestamp'] = metric.timestamp.getTime();
      }
    });
    
    // Clean up timestamp keys
    Object.keys(latest).forEach(key => {
      if (key.endsWith('_timestamp')) {
        delete latest[key];
      }
    });
    
    return latest;
  }

  // Configuration
  async getConfiguration(): Promise<Configuration[]> {
    return Array.from(this.configuration.values());
  }

  async getConfigValue(key: string): Promise<string | undefined> {
    return this.configuration.get(key)?.value;
  }

  async setConfigValue(key: string, value: string, type = "string", description?: string): Promise<Configuration> {
    const existing = this.configuration.get(key);
    const config: Configuration = {
      id: existing?.id || randomUUID(),
      key,
      value,
      type,
      description,
      updatedAt: new Date(),
    };
    this.configuration.set(key, config);
    return config;
  }
}

export const storage = new MemStorage();
