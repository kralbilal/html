interface SystemStatusProps {
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
}

export function SystemStatus({ cpuUsage, memoryUsage, diskUsage }: SystemStatusProps) {
  const getStatusColor = (usage: number) => {
    if (usage > 80) return "bg-red-500";
    if (usage > 60) return "bg-yellow-500";
    return "bg-green-500";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Sistem Durumu</h3>
      </div>
      <div className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">CPU Kullanımı</span>
          <span className="text-sm font-medium text-gray-900">{cpuUsage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`${getStatusColor(cpuUsage)} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${cpuUsage}%` }}
          ></div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Bellek Kullanımı</span>
          <span className="text-sm font-medium text-gray-900">{memoryUsage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`${getStatusColor(memoryUsage)} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${memoryUsage}%` }}
          ></div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Disk Kullanımı</span>
          <span className="text-sm font-medium text-gray-900">{diskUsage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className={`${getStatusColor(diskUsage)} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${diskUsage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
