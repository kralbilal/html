import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { MetricsCard } from "@/components/dashboard/metrics-card";
import { SystemStatus } from "@/components/dashboard/system-status";
import { DataSources } from "@/components/data/data-sources";
import { ProcessingPipeline } from "@/components/data/processing-pipeline";
import { CurriculumStages } from "@/components/training/curriculum-stages";
import { TrainingMetrics } from "@/components/training/training-metrics";
import { ChatInterface } from "@/components/chat/chat-interface";
import { FeedbackOverview } from "@/components/feedback/feedback-overview";
import { SafetyOverview } from "@/components/safety/safety-overview";
import { ModelConfiguration } from "@/components/settings/model-config";

const tabConfig = {
  'dashboard': {
    title: 'Kontrol Paneli',
    subtitle: 'Sistem durumu ve genel metrikler'
  },
  'data': {
    title: 'Veri İşleme',
    subtitle: 'Veri kaynakları ve ön işleme pipeline\'ı'
  },
  'training': {
    title: 'Model Eğitimi',
    subtitle: 'Curriculum learning ve eğitim metrikleri'
  },
  'chatbot': {
    title: 'Chatbot Test',
    subtitle: 'Model test arayüzü ve geri bildirim toplama'
  },
  'feedback': {
    title: 'Geri Bildirim Yönetimi',
    subtitle: 'Kullanıcı geri bildirimleri ve regeneration logs'
  },
  'safety': {
    title: 'Güvenlik ve Moderasyon',
    subtitle: 'PII koruması, toksisite tespiti ve güvenlik kontrolleri'
  },
  'settings': {
    title: 'Sistem Ayarları',
    subtitle: 'Model konfigürasyonu ve pipeline parametreleri'
  }
};

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const { data: dashboardData } = useQuery({
    queryKey: ["/api/metrics/dashboard"],
    queryFn: () => api.getDashboardMetrics(),
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const config = tabConfig[activeTab as keyof typeof tabConfig];

  // Recent Activity Component
  function RecentActivity() {
    const activities = [
      { text: "Veri seti başarıyla güncellendi", time: "5 dakika önce", type: "success" },
      { text: "Model eğitimi başladı", time: "12 dakika önce", type: "info" },
      { text: "PII tespit edildi ve anonimleştirildi", time: "28 dakika önce", type: "warning" },
    ];

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Son Aktiviteler</h3>
        </div>
        <div className="p-6 space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'success' ? 'bg-green-500' :
                activity.type === 'info' ? 'bg-blue-500' : 'bg-yellow-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm text-gray-900">{activity.text}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Data Statistics Component
  function DataStatistics() {
    const stats = [
      { label: "Toplam Satır", value: "56.2K", color: "text-gray-900" },
      { label: "İşlenen", value: "41.8K", color: "text-green-600" },
      { label: "PII Tespit", value: "234", color: "text-yellow-600" },
      { label: "Hatalı Satır", value: "157", color: "text-red-600" },
    ];

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">İstatistikler</h3>
        </div>
        <div className="p-6 space-y-4">
          {stats.map((stat, index) => (
            <div key={index} className="flex justify-between items-center">
              <span className="text-sm text-gray-600">{stat.label}</span>
              <span className={`font-semibold ${stat.color}`}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Training Controls Component
  function TrainingControls() {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Eğitim Kontrolü</h3>
        </div>
        <div className="p-6 space-y-4">
          <button className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 font-medium transition-colors">
            <i className="fas fa-play mr-2"></i>
            Devam Et
          </button>
          <button className="w-full px-4 py-3 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 font-medium transition-colors">
            <i className="fas fa-pause mr-2"></i>
            Duraklat
          </button>
          <button className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium transition-colors">
            <i className="fas fa-stop mr-2"></i>
            Durdur
          </button>
          <hr className="my-4" />
          <button className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors">
            <i className="fas fa-save mr-2"></i>
            Checkpoint Kaydet
          </button>
        </div>
      </div>
    );
  }

  // Checkpoints Component
  function CheckpointsList() {
    const checkpoints = [
      { name: "checkpoint-500", time: "2 saat önce", isBest: false },
      { name: "checkpoint-1000", time: "4 saat önce • En iyi", isBest: true },
      { name: "checkpoint-1500", time: "7 saat önce", isBest: false },
    ];

    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Checkpoint'ler</h3>
        </div>
        <div className="p-6 space-y-3">
          {checkpoints.map((checkpoint, index) => (
            <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${
              checkpoint.isBest ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
            }`}>
              <div>
                <p className={`text-sm font-medium ${
                  checkpoint.isBest ? 'text-blue-900' : 'text-gray-900'
                }`}>{checkpoint.name}</p>
                <p className={`text-xs ${
                  checkpoint.isBest ? 'text-blue-600' : 'text-gray-500'
                }`}>{checkpoint.time}</p>
              </div>
              <button className="text-blue-600 hover:text-blue-800 text-sm">
                <i className="fas fa-download"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Quick Controls Component
  function QuickControls() {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Hızlı Kontrol</h3>
        </div>
        <div className="p-6 space-y-4">
          <button className="w-full px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium transition-colors">
            <i className="fas fa-play mr-2"></i>
            Pipeline Başlat
          </button>
          <button className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors">
            <i className="fas fa-pause mr-2"></i>
            Duraklat
          </button>
          <button className="w-full px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-medium transition-colors">
            <i className="fas fa-stop mr-2"></i>
            Durdur
          </button>
        </div>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Metrics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricsCard
                title="Toplam Veri"
                value={dashboardData?.metrics?.total_data ? `${(dashboardData.metrics.total_data / 1000).toFixed(1)}K` : "127.5K"}
                change={{ value: "+12%", type: "positive", period: "bu hafta" }}
                icon="fa-database"
                iconBgColor="bg-blue-100 text-blue-600"
              />
              <MetricsCard
                title="Model Performansı"
                value={dashboardData?.metrics?.model_performance ? `${dashboardData.metrics.model_performance.toFixed(1)}%` : "94.2%"}
                change={{ value: "+2.1%", type: "positive", period: "geçen ay" }}
                icon="fa-chart-line"
                iconBgColor="bg-green-100 text-green-600"
              />
              <MetricsCard
                title="Günlük Sorgu"
                value={dashboardData?.metrics?.daily_queries ? `${(dashboardData.metrics.daily_queries / 1000).toFixed(1)}K` : "2.8K"}
                change={{ value: "-5%", type: "negative", period: "dün" }}
                icon="fa-comments"
                iconBgColor="bg-yellow-100 text-yellow-600"
              />
              <MetricsCard
                title="Olumlu Oran"
                value={dashboardData?.feedback?.successRate ? `${dashboardData.feedback.successRate.toFixed(1)}%` : "87.4%"}
                change={{ value: "+3.2%", type: "positive", period: "bu ay" }}
                icon="fa-thumbs-up"
                iconBgColor="bg-green-100 text-green-600"
              />
            </div>

            {/* Recent Activity & System Status */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentActivity />
              <SystemStatus
                cpuUsage={dashboardData?.metrics?.cpu_usage || 45}
                memoryUsage={dashboardData?.metrics?.memory_usage || 67}
                diskUsage={dashboardData?.metrics?.disk_usage || 23}
              />
            </div>
          </div>
        );

      case 'data':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 space-y-6">
              <DataSources />
              <ProcessingPipeline />
            </div>
            <div className="space-y-6">
              <DataStatistics />
              <QuickControls />
            </div>
          </div>
        );

      case 'training':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <CurriculumStages />
              <TrainingMetrics />
            </div>
            <div className="space-y-6">
              <TrainingControls />
              <CheckpointsList />
            </div>
          </div>
        );

      case 'chatbot':
        return <ChatInterface />;

      case 'feedback':
        return <FeedbackOverview />;

      case 'safety':
        return <SafetyOverview />;

      case 'settings':
        return <ModelConfiguration />;

      default:
        return <div>Tab content not found</div>;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title={config?.title || 'Dashboard'} 
          subtitle={config?.subtitle || 'System overview'} 
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {renderTabContent()}
        </main>
      </div>
    </div>
  );
}
