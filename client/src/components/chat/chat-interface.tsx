import { useState, useRef, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { ChatMessage } from "@/types";
import { cn } from "@/lib/utils";

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      content: 'Merhaba! Ben Türkçe diyalog asistanınızım. Size nasıl yardımcı olabilirim?',
      timestamp: new Date(),
      confidence: 96,
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessageMutation = useMutation({
    mutationFn: (message: string) => api.sendMessage(message),
    onSuccess: (response) => {
      const botMessage: ChatMessage = {
        id: response.messageId,
        role: 'bot',
        content: response.reply,
        timestamp: new Date(),
        confidence: Math.round(response.confidence * 100),
        messageId: response.messageId,
      };
      setMessages(prev => [...prev, botMessage]);
    },
    onError: () => {
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'bot',
        content: 'Üzgünüm, bir hata oluştu. Lütfen tekrar deneyin.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  });

  const feedbackMutation = useMutation({
    mutationFn: ({ messageId, type }: { messageId: string; type: 'positive' | 'negative' }) => 
      api.submitFeedback(messageId, type),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/feedback'] });
    }
  });

  const regenerateMutation = useMutation({
    mutationFn: (messageId: string) => api.regenerateMessage(messageId),
    onSuccess: (response, messageId) => {
      // Update the message with regenerated content
      setMessages(prev => 
        prev.map(msg => 
          msg.messageId === messageId 
            ? { ...msg, content: response.reply, confidence: Math.round(response.confidence * 100) }
            : msg
        )
      );
    }
  });

  const handleSendMessage = () => {
    if (!inputValue.trim() || sendMessageMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    sendMessageMutation.mutate(inputValue);
    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleFeedback = (messageId: string, type: 'positive' | 'negative') => {
    if (messageId) {
      feedbackMutation.mutate({ messageId, type });
    }
  };

  const handleRegenerate = (messageId: string) => {
    if (messageId) {
      regenerateMutation.mutate(messageId);
    }
  };

  const clearChat = () => {
    setMessages([{
      id: 'welcome',
      role: 'bot',
      content: 'Merhaba! Ben Türkçe diyalog asistanınızım. Size nasıl yardımcı olabilirim?',
      timestamp: new Date(),
      confidence: 96,
    }]);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-[700px] flex flex-col">
        {/* Chat Header */}
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Chatbot Test Arayüzü</h3>
            <p className="text-sm text-gray-500">Model: chatbot_model_v1.2 • Güven: 94.2%</p>
          </div>
          <div className="flex items-center space-x-3">
            <button 
              onClick={clearChat}
              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 text-sm transition-colors"
            >
              <i className="fas fa-trash mr-1"></i>
              Temizle
            </button>
            <button className="px-3 py-1 bg-primary text-white rounded-lg hover:bg-primary/90 text-sm transition-colors">
              <i className="fas fa-cog mr-1"></i>
              Ayarlar
            </button>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "flex items-start space-x-3",
                message.role === 'user' ? "justify-end" : ""
              )}
            >
              {message.role === 'bot' && (
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-robot text-white text-sm"></i>
                </div>
              )}
              
              <div className={cn("flex-1", message.role === 'user' ? "flex justify-end" : "")}>
                <div className={cn(
                  "rounded-lg p-4 max-w-md",
                  message.role === 'user' 
                    ? "bg-primary text-white" 
                    : "bg-gray-100"
                )}>
                  <p className={message.role === 'user' ? "text-white" : "text-gray-900"}>
                    {message.content}
                  </p>
                </div>
                
                {message.role === 'bot' && (
                  <div className="flex items-center space-x-2 mt-2">
                    <button 
                      onClick={() => message.messageId && handleFeedback(message.messageId, 'positive')}
                      className="text-gray-400 hover:text-green-600 transition-colors"
                      disabled={feedbackMutation.isPending}
                    >
                      <i className="fas fa-thumbs-up"></i>
                    </button>
                    <button 
                      onClick={() => message.messageId && handleFeedback(message.messageId, 'negative')}
                      className="text-gray-400 hover:text-red-600 transition-colors"
                      disabled={feedbackMutation.isPending}
                    >
                      <i className="fas fa-thumbs-down"></i>
                    </button>
                    <button 
                      onClick={() => message.messageId && handleRegenerate(message.messageId)}
                      className="text-gray-400 hover:text-blue-600 text-xs transition-colors"
                      disabled={regenerateMutation.isPending}
                    >
                      <i className="fas fa-redo mr-1"></i>
                      {regenerateMutation.isPending ? 'Üretiliyor...' : 'Yeniden oluştur'}
                    </button>
                    {message.confidence && (
                      <span className="text-xs text-gray-500 ml-2">Güven: {message.confidence}%</span>
                    )}
                  </div>
                )}
              </div>

              {message.role === 'user' && (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-600 text-sm font-medium">U</span>
                </div>
              )}
            </div>
          ))}
          
          {sendMessageMutation.isPending && (
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                <i className="fas fa-robot text-white text-sm"></i>
              </div>
              <div className="flex-1">
                <div className="bg-gray-100 rounded-lg p-4 max-w-md">
                  <div className="flex items-center space-x-2">
                    <i className="fas fa-spinner animate-spin text-gray-400"></i>
                    <span className="text-gray-500">Yazıyor...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-gray-200">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Mesajınızı yazın..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              disabled={sendMessageMutation.isPending}
            />
            <button
              onClick={handleSendMessage}
              disabled={sendMessageMutation.isPending || !inputValue.trim()}
              className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>Model: GPT-TR-v1.2</span>
              <span>Temperature: 0.7</span>
              <span>Max tokens: 512</span>
            </div>
            <div className="text-sm text-gray-500">
              {messages.length - 1}/100 mesaj
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
