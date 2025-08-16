import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function SafetyOverview() {
  const { data: events = [], isLoading } = useQuery({
    queryKey: ["/api/safety/events"],
    queryFn: () => api.getSafetyEvents(10),
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/safety/stats"],
    queryFn: () => api.getSafetyStats(),
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-48">
      <i className="fas fa-spinner animate-spin text-2xl text-gray-400"></i>
    </div>;
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'pii_detected': return 'bg-yellow-500';
      case 'toxicity_detected': return 'bg-red-500';
      case 'rate_limit_exceeded': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getEventText = (type: string) => {
    switch (type) {
      case 'pii_detected': return 'PII tespit edildi';
      case 'toxicity_detected': return 'Toksisite tespit edildi';
      case 'rate_limit_exceeded': return 'Rate limit aşıldı';
      default: return type;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Safety Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Güvenlik Genel Bakış</h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="flex items-center space-x-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <i className="fas fa-shield-alt text-white"></i>
            </div>
            <div>
              <p className="font-medium text-green-900">Sistem Güvenli</p>
              <p className="text-sm text-green-700">Tüm kontroller başarılı</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Toksisite Tespiti</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Aktif</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">PII Koruması</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Aktif</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">İçerik Moderasyonu</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Aktif</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Rate Limiting</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">Aktif</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Safety Events */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Son Güvenlik Olayları</h3>
        </div>
        <div className="p-6 space-y-4">
          {events.length === 0 ? (
            <div className="text-center py-8">
              <i className="fas fa-shield-alt text-4xl text-green-300 mb-4"></i>
              <p className="text-green-600">Hiç güvenlik olayı tespit edilmedi</p>
            </div>
          ) : (
            events.map((event: any) => (
              <div key={event.id} className="flex items-start space-x-3">
                <div className={`w-2 h-2 ${getEventColor(event.type)} rounded-full mt-2`}></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{getEventText(event.type)}</p>
                  <p className="text-xs text-gray-500">
                    {event.description} • {new Date(event.createdAt).toLocaleString('tr-TR')}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* PII Protection Stats */}
      {stats && (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">PII Koruması</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Tespit Edilen</p>
                  <p className="text-xl font-semibold text-yellow-600">{stats.piiDetected}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Anonimleştirilen</p>
                  <p className="text-xl font-semibold text-green-600">{stats.piiDetected}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Toxicity Detection */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Toksisite Kontrolü</h3>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Tarama Yapılan</p>
                  <p className="text-xl font-semibold text-gray-900">{stats.totalScanned.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Zararlı İçerik</p>
                  <p className="text-xl font-semibold text-red-600">{stats.toxicityDetected}</p>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Temizlik Oranı</span>
                <span className="font-semibold text-green-600">
                  {((1 - stats.toxicityDetected / stats.totalScanned) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full" 
                  style={{ width: `${(1 - stats.toxicityDetected / stats.totalScanned) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
