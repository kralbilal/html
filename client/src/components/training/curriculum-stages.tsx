import { cn } from "@/lib/utils";
import { TrainingStage } from "@/types";

const mockStages: TrainingStage[] = [
  {
    id: '1',
    name: 'Warm-up',
    description: 'Yüksek kaliteli küçük Türkçe subset',
    status: 'completed',
    samples: 5000,
    epochs: 1,
    progress: 100
  },
  {
    id: '2',
    name: 'Core Dialogs',
    description: 'Dialog, persona, empatik setler',
    status: 'running',
    samples: 32000,
    epochs: 3,
    progress: 67
  },
  {
    id: '3',
    name: 'QA/Knowledge',
    description: 'QA/FAQ setleri ile adaptasyon',
    status: 'pending',
    samples: 18000,
    epochs: 2
  },
  {
    id: '4',
    name: 'Final Fine-tune',
    description: 'Tüm veri ile son ayarlama',
    status: 'pending',
    samples: 56000,
    epochs: 1
  },
];

export function CurriculumStages() {
  const getStageIcon = (status: string, stageNumber: number) => {
    switch (status) {
      case 'completed':
        return <i className="fas fa-check text-white"></i>;
      case 'running':
        return <i className="fas fa-spinner animate-spin text-white"></i>;
      case 'pending':
        return <span className="text-gray-600 font-medium">{stageNumber}</span>;
      default:
        return <span className="text-gray-600 font-medium">{stageNumber}</span>;
    }
  };

  const getStageColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'running': return 'bg-blue-500';
      case 'pending': return 'bg-gray-300';
      default: return 'bg-gray-300';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return '✓ Tamamlandı';
      case 'running': return '🔄 İşleniyor';
      case 'pending': return '⏸️ Bekliyor';
      default: return status;
    }
  };

  const getTextColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-gray-900';
      case 'running': return 'text-gray-900';
      case 'pending': return 'text-gray-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Curriculum Learning Aşamaları</h3>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">Aşama 2/4</span>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-6">
          {mockStages.map((stage, index) => (
            <div key={stage.id} className="relative">
              <div className="flex items-center space-x-4">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", getStageColor(stage.status))}>
                  {getStageIcon(stage.status, index + 1)}
                </div>
                <div className="flex-1">
                  <h4 className={cn("font-medium", getTextColor(stage.status))}>{stage.name}</h4>
                  <p className={cn("text-sm", getTextColor(stage.status))}>{stage.description}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className={cn("text-xs", getTextColor(stage.status))}>
                      {stage.samples.toLocaleString()} örneklem • {stage.epochs} epoch
                    </span>
                    <span className={cn("text-xs", 
                      stage.status === 'completed' && "text-green-600",
                      stage.status === 'running' && "text-blue-600",
                      stage.status === 'pending' && "text-gray-400"
                    )}>
                      {getStatusText(stage.status)}
                    </span>
                  </div>
                  {stage.status === 'running' && stage.progress && (
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${stage.progress}%` }}
                      ></div>
                    </div>
                  )}
                </div>
              </div>
              {index < mockStages.length - 1 && (
                <div className="absolute left-5 top-10 w-px h-6 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
