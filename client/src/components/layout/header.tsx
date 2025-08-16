interface HeaderProps {
  title: string;
  subtitle: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-600">Sistem Aktif</span>
          </div>
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <i className="fas fa-bell text-lg"></i>
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-600">
            <i className="fas fa-question-circle text-lg"></i>
          </button>
        </div>
      </div>
    </header>
  );
}
