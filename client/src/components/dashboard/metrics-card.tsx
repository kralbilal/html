import { cn } from "@/lib/utils";

interface MetricsCardProps {
  title: string;
  value: string | number;
  change?: {
    value: string;
    type: 'positive' | 'negative' | 'neutral';
    period: string;
  };
  icon: string;
  iconBgColor: string;
}

export function MetricsCard({ title, value, change, icon, iconBgColor }: MetricsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-semibold text-gray-900">{value}</p>
          {change && (
            <p className={cn(
              "text-xs flex items-center mt-1",
              change.type === 'positive' && "text-green-600",
              change.type === 'negative' && "text-red-600",
              change.type === 'neutral' && "text-gray-500"
            )}>
              <i className={cn(
                "fas mr-1",
                change.type === 'positive' && "fa-arrow-up",
                change.type === 'negative' && "fa-arrow-down",
                change.type === 'neutral' && "fa-minus"
              )}></i>
              {change.value} {change.period}
            </p>
          )}
        </div>
        <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center", iconBgColor)}>
          <i className={cn("fas", icon, "text-lg")}></i>
        </div>
      </div>
    </div>
  );
}
