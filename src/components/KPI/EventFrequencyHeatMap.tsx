import { HeatmapData } from '../../types/Employee-kpi';

interface EventFrequencyHeatmapProps {
  data: HeatmapData[];
}

export default function EventFrequencyHeatmap({ data }: EventFrequencyHeatmapProps) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  const getIntensityColor = (value: number) => {
    if (value === 0) return 'bg-gray-100';
    if (value < 20) return 'bg-blue-100';
    if (value < 40) return 'bg-blue-200';
    if (value < 60) return 'bg-blue-300';
    if (value < 80) return 'bg-blue-400';
    return 'bg-blue-500';
  };

  const getTextColor = (value: number) => {
    return value > 60 ? 'text-white' : 'text-gray-700';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <span className="text-2xl">🔥</span>
        <h3 className="text-xl font-bold text-gray-900">Event Frequency Heatmap</h3>
      </div>
      
      <div className="overflow-x-auto">
        <div className="min-w-full">
          {/* Hour labels */}
          <div className="flex mb-2">
            <div className="w-12"></div>
            {hours.map(hour => (
              <div key={hour} className="w-8 text-xs text-gray-500 text-center">
                {hour}
              </div>
            ))}
          </div>
          
          {/* Heatmap grid */}
          {days.map(day => (
            <div key={day} className="flex items-center mb-1">
              <div className="w-12 text-sm font-medium text-gray-700 pr-2">
                {day}
              </div>
              {hours.map(hour => {
                const cellData = data.find(d => d.day === day && d.hour === hour);
                const value = cellData?.value || 0;
                const events = cellData?.events || 0;
                
                return (
                  <div
                    key={`${day}-${hour}`}
                    className={`w-8 h-8 mr-1 rounded ${getIntensityColor(value)} ${getTextColor(value)} 
                               flex items-center justify-center text-xs font-medium cursor-pointer
                               hover:scale-110 transition-transform duration-200`}
                    title={`${day} ${hour}:00 - ${events} events (${value}% intensity)`}
                  >
                    {events > 0 ? events : ''}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <span>Less</span>
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-gray-100 rounded"></div>
            <div className="w-3 h-3 bg-blue-100 rounded"></div>
            <div className="w-3 h-3 bg-blue-200 rounded"></div>
            <div className="w-3 h-3 bg-blue-300 rounded"></div>
            <div className="w-3 h-3 bg-blue-400 rounded"></div>
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
          </div>
          <span>More</span>
        </div>
        <div className="text-sm text-gray-500">
          Hover over cells for details
        </div>
      </div>
    </div>
  );
}