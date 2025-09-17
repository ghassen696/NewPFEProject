import { ProcessedEmployeeData } from '../../types/Employee-kpi';

interface KeystrokesVsIdleChartProps {
  employee: ProcessedEmployeeData;
}

export default function KeystrokesVsIdleChart({ employee }: KeystrokesVsIdleChartProps) {
  const totalMinutes = employee.active_minutes + employee.total_idle_minutes + employee.total_pause_minutes;
  
  const data = [
    {
      label: 'Active',
      value: employee.active_minutes,
      percentage: totalMinutes > 0 ? (employee.active_minutes / totalMinutes) * 100 : 0,
      color: 'bg-green-500',
      lightColor: 'bg-green-100',
      textColor: 'text-green-700'
    },
    {
      label: 'Idle',
      value: employee.total_idle_minutes,
      percentage: totalMinutes > 0 ? (employee.total_idle_minutes / totalMinutes) * 100 : 0,
      color: 'bg-yellow-500',
      lightColor: 'bg-yellow-100',
      textColor: 'text-yellow-700'
    },
    {
      label: 'Paused',
      value: employee.total_pause_minutes,
      percentage: totalMinutes > 0 ? (employee.total_pause_minutes / totalMinutes) * 100 : 0,
      color: 'bg-red-500',
      lightColor: 'bg-red-100',
      textColor: 'text-red-700'
    }
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-xl font-bold text-gray-900 mb-6">Activity Breakdown</h3>
      
      {/* Stacked Bar */}
      <div className="mb-6">
        <div className="flex rounded-lg overflow-hidden h-8 bg-gray-100">
          {data.map((item, index) => (
            <div
              key={index}
              className={`${item.color} transition-all duration-500 ease-out`}
              style={{ width: `${item.percentage}%` }}
              title={`${item.label}: ${item.value} minutes (${item.percentage.toFixed(1)}%)`}
            />
          ))}
        </div>
      </div>

      {/* Legend and Stats */}
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={index} className={`${item.lightColor} rounded-lg p-4`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 ${item.color} rounded-full`}></div>
                <span className="font-medium text-gray-900">{item.label}</span>
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${item.textColor}`}>
                  {item.value} min
                </div>
                <div className="text-sm text-gray-600">
                  {item.percentage.toFixed(1)}%
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Total Time</span>
          <span className="text-lg font-bold text-gray-900">{totalMinutes} minutes</span>
        </div>
      </div>
    </div>
  );
}