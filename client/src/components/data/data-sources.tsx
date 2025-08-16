import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { DatasetUpload } from "./dataset-upload";

export function DataSources() {
  const { data: dataSources = [], isLoading } = useQuery({
    queryKey: ["/api/data-sources"],
    queryFn: () => api.getDataSources(),
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-48">
      <i className="fas fa-spinner animate-spin text-2xl text-gray-400"></i>
    </div>;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (type: string) => {
    switch (type) {
      case 'dialog': return 'fa-comments text-blue-600';
      case 'qa': return 'fa-question-circle text-yellow-600';
      case 'empathetic': return 'fa-heart text-green-600';
      case 'faq': return 'fa-list text-purple-600';
      default: return 'fa-database text-gray-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Aktif';
      case 'processing': return 'İşleniyor';
      case 'inactive': return 'Pasif';
      default: return status;
    }
  };

  return (
    <div className="space-y-6">
      {/* Dataset Upload Section */}
      <DatasetUpload />
      
      {/* Data Sources List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Yüklenen Veri Setleri</h3>
            <div className="text-sm text-gray-500">
              Toplam: {dataSources.reduce((sum, source) => sum + (source.count || 0), 0).toLocaleString()} eğitim çifti
            </div>
          </div>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {dataSources.map((source: any) => (
              <div key={source.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                    <i className={cn("fas", getStatusIcon(source.type))}></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{source.name}</p>
                    <p className="text-sm text-gray-500">
                      {source.count?.toLocaleString()} eğitim çifti • {source.type.toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={cn("px-2 py-1 text-xs rounded-full", getStatusColor(source.status))}>
                    {getStatusText(source.status)}
                  </span>
                  <button className="text-gray-400 hover:text-gray-600">
                    <i className="fas fa-ellipsis-v"></i>
                  </button>
                </div>
              </div>
            ))}
            
            {dataSources.length === 0 && (
              <div className="text-center py-8">
                <i className="fas fa-database text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">Henüz dataset yüklenmemiş</p>
                <p className="text-sm text-gray-400 mt-1">
                  Yukarıdaki bölümden JSON, JSONL, TXT veya CSV formatında verilerinizi yükleyin
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
