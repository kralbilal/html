import { cn } from "@/lib/utils";
import { ProcessingPipelineStep } from "@/types";

const mockSteps: ProcessingPipelineStep[] = [
  {
    id: '1',
    name: 'Veri Temizleme',
    description: 'HTML/URL temizleme ve normalleştirme',
    status: 'completed'
  },
  {
    id: '2',
    name: 'PII Tespiti',
    description: 'Kişisel veri tespiti ve anonimleştirme',
    status: 'running',
    progress: 73
  },
  {
    id: '3',
    name: 'Kategori Etiketleme',
    description: 'Dialog/QA/FAQ/Empathetic kategorilerine ayırma',
    status: 'pending'
  },
];

export function ProcessingPipeline() {
  const getStepIcon = (status: string, progress?: number) => {
    switch (status) {
      case 'completed':
        return <i className="fas fa-check text-white text-sm"></i>;
      case 'running':
        return <i className="fas fa-spinner animate-spin text-white text-sm"></i>;
      case 'pending':
        return <i className="fas fa-clock text-white text-sm"></i>;
      case 'failed':
        return <i className="fas fa-times text-white text-sm"></i>;
      default:
        return <i className="fas fa-clock text-white text-sm"></i>;
    }
  };

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500 border-green-200';
      case 'running': return 'bg-yellow-500 border-yellow-200';
      case 'pending': return 'bg-gray-400 border-gray-200';
      case 'failed': return 'bg-red-500 border-red-200';
      default: return 'bg-gray-400 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Tamamlandı';
      case 'running': return 'İşleniyor';
      case 'pending': return 'Bekliyor';
      case 'failed': return 'Başarısız';
      default: return status;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Ön İşleme Pipeline</h3>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {mockSteps.map((step, index) => (
            <div
              key={step.id}
              className={cn(
                "flex items-center space-x-4 p-4 rounded-lg border",
                step.status === 'completed' && "bg-green-50 border-green-200",
                step.status === 'running' && "bg-yellow-50 border-yellow-200",
                step.status === 'pending' && "bg-gray-50 border-gray-200",
                step.status === 'failed' && "bg-red-50 border-red-200"
              )}
            >
              <div className={cn("w-8 h-8 rounded-full flex items-center justify-center", getStepColor(step.status))}>
                {getStepIcon(step.status, step.progress)}
              </div>
              <div className="flex-1">
                <p className="font-medium text-gray-900">{step.name}</p>
                <p className="text-sm text-gray-600">{step.description}</p>
                {step.status === 'running' && step.progress && (
                  <div className="w-full bg-yellow-200 rounded-full h-2 mt-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${step.progress}%` }}
                    ></div>
                  </div>
                )}
              </div>
              <span className={cn(
                "text-sm font-medium",
                step.status === 'completed' && "text-green-600",
                step.status === 'running' && "text-yellow-600",
                step.status === 'pending' && "text-gray-500",
                step.status === 'failed' && "text-red-600"
              )}>
                {step.status === 'running' && step.progress ? `${step.progress}%` : getStatusText(step.status)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
