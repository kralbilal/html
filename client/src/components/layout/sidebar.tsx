import { cn } from "@/lib/utils";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navigation = [
  { id: 'dashboard', name: 'Kontrol Paneli', icon: 'fa-chart-line' },
  { id: 'data', name: 'Veri İşleme', icon: 'fa-database' },
  { id: 'training', name: 'Model Eğitimi', icon: 'fa-cogs' },
  { id: 'chatbot', name: 'Chatbot Test', icon: 'fa-comments' },
  { id: 'feedback', name: 'Geri Bildirim', icon: 'fa-thumbs-up' },
  { id: 'safety', name: 'Güvenlik', icon: 'fa-shield-alt' },
  { id: 'settings', name: 'Ayarlar', icon: 'fa-cog' },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <i className="fas fa-robot text-white text-lg"></i>
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Türkçe Diyalog AI</h1>
            <p className="text-xs text-gray-500">ML Pipeline Platform</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors",
              activeTab === item.id
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-gray-600 hover:bg-gray-100"
            )}
          >
            <i className={`fas ${item.icon} w-5`}></i>
            <span>{item.name}</span>
          </button>
        ))}
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">A</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900">Admin User</p>
            <p className="text-xs text-gray-500">Sistem Yöneticisi</p>
          </div>
        </div>
      </div>
    </div>
  );
}
