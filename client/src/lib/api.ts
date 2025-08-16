import { apiRequest } from "./queryClient";

export const api = {
  // Dashboard
  getDashboardMetrics: () => 
    apiRequest("GET", "/api/metrics/dashboard").then(res => res.json()),

  // Data Sources
  getDataSources: () => 
    apiRequest("GET", "/api/data-sources").then(res => res.json()),
  
  createDataSource: (data: any) =>
    apiRequest("POST", "/api/data-sources", data).then(res => res.json()),
  
  updateDataSource: (id: string, data: any) =>
    apiRequest("PATCH", `/api/data-sources/${id}`, data).then(res => res.json()),

  // Training
  getTrainingSessions: () =>
    apiRequest("GET", "/api/training/sessions").then(res => res.json()),
  
  getCurrentTrainingSession: () =>
    apiRequest("GET", "/api/training/current").then(res => res.json()),
  
  createTrainingSession: (data: any) =>
    apiRequest("POST", "/api/training/sessions", data).then(res => res.json()),
  
  updateTrainingSession: (id: string, data: any) =>
    apiRequest("PATCH", `/api/training/sessions/${id}`, data).then(res => res.json()),
  
  getCheckpoints: (sessionId?: string) =>
    apiRequest("GET", `/api/training/checkpoints${sessionId ? `?sessionId=${sessionId}` : ""}`).then(res => res.json()),

  // Chat
  sendMessage: (message: string, conversationId?: string) =>
    apiRequest("POST", "/api/chat", { message, conversationId }).then(res => res.json()),
  
  regenerateMessage: (messageId: string, strategy?: string) =>
    apiRequest("POST", "/api/chat/regenerate", { messageId, strategy }).then(res => res.json()),

  // Feedback
  submitFeedback: (messageId: string, type: "positive" | "negative", reason?: string) =>
    apiRequest("POST", "/api/feedback", { messageId, type, reason }).then(res => res.json()),
  
  getFeedback: (limit?: number, type?: string) =>
    apiRequest("GET", `/api/feedback?${new URLSearchParams({ 
      ...(limit && { limit: limit.toString() }),
      ...(type && { type })
    })}`).then(res => res.json()),
  
  getFeedbackStats: () =>
    apiRequest("GET", "/api/feedback/stats").then(res => res.json()),

  // Safety
  getSafetyEvents: (limit?: number) =>
    apiRequest("GET", `/api/safety/events${limit ? `?limit=${limit}` : ""}`).then(res => res.json()),
  
  getSafetyStats: () =>
    apiRequest("GET", "/api/safety/stats").then(res => res.json()),

  // Metrics
  getMetrics: (metricName?: string, limit?: number) =>
    apiRequest("GET", `/api/metrics?${new URLSearchParams({
      ...(metricName && { metricName }),
      ...(limit && { limit: limit.toString() })
    })}`).then(res => res.json()),

  // Configuration
  getConfiguration: () =>
    apiRequest("GET", "/api/config").then(res => res.json()),
  
  setConfiguration: (key: string, value: string, type?: string, description?: string) =>
    apiRequest("POST", "/api/config", { key, value, type, description }).then(res => res.json()),

  // Dataset and Training
  uploadDatasets: (files: any[]) =>
    apiRequest("POST", "/api/datasets/upload", { files }).then(res => res.json()),
  
  startTraining: () =>
    apiRequest("POST", "/api/training/start").then(res => res.json()),
  
  getTrainingStats: () =>
    apiRequest("GET", "/api/training/stats").then(res => res.json()),

  // Health
  getHealth: () =>
    apiRequest("GET", "/api/health").then(res => res.json()),
};
