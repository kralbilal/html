import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function FeedbackOverview() {
  const { data: feedback = [], isLoading } = useQuery({
    queryKey: ["/api/feedback"],
    queryFn: () => api.getFeedback(20),
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/feedback/stats"],
    queryFn: () => api.getFeedbackStats(),
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-48">
      <i className="fas fa-spinner animate-spin text-2xl text-gray-400"></i>
    </div>;
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Toplam Feedback</span>
            <span className="font-semibold text-gray-900">{stats?.total || 0}</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Olumlu</span>
            <span className="font-semibold text-green-600">{stats?.positive || 0}</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Olumsuz</span>
            <span className="font-semibold text-red-600">{stats?.negative || 0}</span>
          </div>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Başarı Oranı</span>
            <span className="font-semibold text-green-600">{stats?.successRate.toFixed(1) || 0}%</span>
          </div>
        </div>
      </div>

      {/* Feedback List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Son Geri Bildirimler</h3>
        </div>
        <div className="p-6">
          {feedback.length === 0 ? (
            <div className="text-center py-8">
              <i className="fas fa-comment-slash text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Henüz geri bildirim yok</p>
            </div>
          ) : (
            <div className="space-y-4">
              {feedback.map((item: any) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                          item.type === 'positive' 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-red-100 text-red-600'
                        }`}>
                          <i className={`fas ${item.type === 'positive' ? 'fa-thumbs-up' : 'fa-thumbs-down'}`}></i>
                        </span>
                        <span className="text-sm text-gray-500">
                          {new Date(item.createdAt).toLocaleString('tr-TR')}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        <strong>Feedback:</strong> {item.type === 'positive' ? 'Olumlu' : 'Olumsuz'}
                      </p>
                      {item.reason && (
                        <p className="text-sm text-gray-600">
                          <strong>Neden:</strong> {item.reason}
                        </p>
                      )}
                    </div>
                    <button className="text-gray-400 hover:text-gray-600 ml-4">
                      <i className="fas fa-ellipsis-v"></i>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
