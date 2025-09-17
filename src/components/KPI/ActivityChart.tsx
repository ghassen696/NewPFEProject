import { ProcessedEmployeeData } from '../../types/Employee-kpi';

interface ActivityChartProps {
  employee: ProcessedEmployeeData;
}

export default function ActivityChart({ employee }: ActivityChartProps) {
  // Generate hourly activity data simulation
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const activityData = hours.map(hour => {
    const isWorkingHour = hour >= 9 && hour <= 17;
    const baseActivity = isWorkingHour ? 60 + Math.random() * 40 : Math.random() * 20;
    const idleMinutes = Math.max(0, 60 - baseActivity);
    
    return {
      hour,
      active: Math.round(baseActivity),
      idle: Math.round(idleMinutes)
    };
  });

  const maxValue = Math.max(...activityData.map(d => d.active + d.idle));

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Active vs Idle Minutes</h3>
      
      <div className="space-y-2">
        {activityData.filter(d => d.active > 10 || d.idle > 10).map(data => (
          <div key={data.hour} className="flex items-center space-x-3">
            <div className="w-12 text-sm text-gray-600 text-right">
              {data.hour}:00
            </div>
            <div className="flex-1 flex space-x-1">
              <div 
                className="bg-green-500 h-4 rounded-l"
                style={{ width: `${(data.active / maxValue) * 100}%` }}
                title={`Active: ${data.active} minutes`}
              />
              <div 
                className="bg-yellow-400 h-4 rounded-r"
                style={{ width: `${(data.idle / maxValue) * 100}%` }}
                title={`Idle: ${data.idle} minutes`}
              />
            </div>
            <div className="text-xs text-gray-500 w-20">
              {data.active}m / {data.idle}m
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-center space-x-4 mt-4 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded"></div>
          <span>Active</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-400 rounded"></div>
          <span>Idle</span>
        </div>
      </div>
    </div>
  );
}