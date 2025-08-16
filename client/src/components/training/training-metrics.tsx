export function TrainingMetrics() {
  const metrics = [
    { label: 'Training Loss', value: '2.34', change: '↓ -0.12 son checkpoint', changeColor: 'text-green-600' },
    { label: 'Validation Perplexity', value: '10.23', change: '↓ -1.45 son checkpoint', changeColor: 'text-green-600' },
    { label: 'Learning Rate', value: '5e-5', change: 'Sabit oran', changeColor: 'text-gray-500' },
    { label: 'Epoch Progress', value: '2/3', change: '67% tamamlandı', changeColor: 'text-blue-600' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Eğitim Metrikleri</h3>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-2 gap-6">
          {metrics.map((metric, index) => (
            <div key={index}>
              <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
              <p className="text-2xl font-semibold text-gray-900">{metric.value}</p>
              <p className={`text-xs ${metric.changeColor}`}>{metric.change}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
