export interface DashboardMetrics {
  totalData: number;
  modelPerformance: number;
  dailyQueries: number;
  positiveRate: number;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
}

export interface FeedbackStats {
  total: number;
  positive: number;
  negative: number;
  successRate: number;
}

export interface RegenerationStats {
  total: number;
  successful: number;
  humanReview: number;
}

export interface SafetyStats {
  piiDetected: number;
  toxicityDetected: number;
  totalScanned: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  content: string;
  timestamp: Date;
  confidence?: number;
  messageId?: string;
}

export interface RegenerationAttempt {
  id: string;
  attemptNumber: number;
  strategy: string;
  response: string;
  confidence: number;
  accepted: boolean;
}

export interface ProcessingPipelineStep {
  id: string;
  name: string;
  description: string;
  status: 'completed' | 'running' | 'pending' | 'failed';
  progress?: number;
}

export interface TrainingStage {
  id: string;
  name: string;
  description: string;
  status: 'completed' | 'running' | 'pending';
  progress?: number;
  samples: number;
  epochs: number;
}
