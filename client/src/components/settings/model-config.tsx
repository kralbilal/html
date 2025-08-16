import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";

export function ModelConfiguration() {
  const queryClient = useQueryClient();
  const [configs, setConfigs] = useState<{ [key: string]: string }>({});

  const { data: configuration = [], isLoading } = useQuery({
    queryKey: ["/api/config"],
    queryFn: () => api.getConfiguration(),
  });

  // Update configs when data changes
  useEffect(() => {
    if (configuration && configuration.length > 0) {
      const configMap: { [key: string]: string } = {};
      configuration.forEach((config: any) => {
        configMap[config.key] = config.value;
      });
      setConfigs(configMap);
    }
  }, [configuration]);

  const updateConfigMutation = useMutation({
    mutationFn: ({ key, value, type, description }: { key: string; value: string; type?: string; description?: string }) =>
      api.setConfiguration(key, value, type, description),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/config"] });
    }
  });

  const handleConfigChange = (key: string, value: string) => {
    setConfigs(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    Object.entries(configs).forEach(([key, value]) => {
      const configItem = configuration.find((c: any) => c.key === key);
      if (configItem && configItem.value !== value) {
        updateConfigMutation.mutate({
          key,
          value,
          type: configItem.type,
          description: configItem.description
        });
      }
    });
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-48">
      <i className="fas fa-spinner animate-spin text-2xl text-gray-400"></i>
    </div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Model Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Model Konfigürasyonu</h3>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Temperature</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={configs['model.temperature'] || '0.7'}
              onChange={(e) => handleConfigChange('model.temperature', e.target.value)}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0.0</span>
              <span>{configs['model.temperature'] || '0.7'}</span>
              <span>1.0</span>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Max Tokens</label>
            <input
              type="number"
              value={configs['model.max_tokens'] || '512'}
              onChange={(e) => handleConfigChange('model.max_tokens', e.target.value)}
              min="50"
              max="2048"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Top P</label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={configs['model.top_p'] || '0.9'}
              onChange={(e) => handleConfigChange('model.top_p', e.target.value)}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0.0</span>
              <span>{configs['model.top_p'] || '0.9'}</span>
              <span>1.0</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pipeline Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Pipeline Ayarları</h3>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Batch Size</label>
            <select
              value={configs['pipeline.batch_size'] || '4'}
              onChange={(e) => handleConfigChange('pipeline.batch_size', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            >
              <option value="2">2</option>
              <option value="4">4</option>
              <option value="8">8</option>
              <option value="16">16</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Learning Rate</label>
            <input
              type="text"
              value={configs['pipeline.learning_rate'] || '5e-5'}
              onChange={(e) => handleConfigChange('pipeline.learning_rate', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Safety Settings */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Güvenlik Ayarları</h3>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">PII Tespiti</span>
            <input
              type="checkbox"
              checked={configs['safety.pii_detection'] === 'true'}
              onChange={(e) => handleConfigChange('safety.pii_detection', e.target.checked ? 'true' : 'false')}
              className="w-4 h-4 text-primary rounded focus:ring-primary"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-700">Toksisite Filtresi</span>
            <input
              type="checkbox"
              checked={configs['safety.toxicity_filter'] === 'true'}
              onChange={(e) => handleConfigChange('safety.toxicity_filter', e.target.checked ? 'true' : 'false')}
              className="w-4 h-4 text-primary rounded focus:ring-primary"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rate Limit (req/min)</label>
            <input
              type="number"
              value={configs['safety.rate_limit'] || '60'}
              onChange={(e) => handleConfigChange('safety.rate_limit', e.target.value)}
              min="10"
              max="1000"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            />
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="lg:col-span-2">
        <div className="flex justify-end space-x-4">
          <button 
            onClick={() => setConfigs({})}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
          >
            İptal
          </button>
          <button 
            onClick={handleSave}
            disabled={updateConfigMutation.isPending}
            className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium disabled:opacity-50 transition-colors"
          >
            <i className="fas fa-save mr-2"></i>
            {updateConfigMutation.isPending ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
          </button>
        </div>
      </div>
    </div>
  );
}
