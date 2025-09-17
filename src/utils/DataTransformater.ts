import { ElasticsearchResponse, ProcessedEmployeeData, EventTypeCounts, HourlyKeystrokes, HeatmapData, EmployeeSummary } from '../types/Employee-kpi';

export const transformElasticsearchData = (response: ElasticsearchResponse): ProcessedEmployeeData[] => {
  return response.hits.hits.map(hit => {
    const source = hit._source;
    const totalMinutesInDay = 24 * 60;
    const activeMinutes = totalMinutesInDay - (source.total_idle_today / 60);
    const productivityScore = Math.min(100, Math.round((activeMinutes / (8 * 60)) * 100));
    
    return {
      employee_id: source.employee_id,
      employee_status: source.employee_status,
      last_event_time: source.last_event_time,
      total_keystrokes: source.keystrokes_today,
      total_idle_minutes: Math.round(source.total_idle_today / 60),
      total_pauses: source.pauses_today,
      total_pause_minutes: Math.round(source.total_pause_minutes_today),
      keystrokes_per_minute: activeMinutes > 0 ? Math.round((source.keystrokes_today / activeMinutes) * 100) / 100 : 0,
      events_today: source.events_today,
      active_minutes: Math.round(activeMinutes),
      productivity_score: productivityScore
    };
  });
};

export const generateEmployeeSummaries = (employees: ProcessedEmployeeData[]): EmployeeSummary[] => {
  return employees.map(emp => ({
    employee_id: emp.employee_id,
    status: emp.employee_status,
    keystrokes: emp.total_keystrokes,
    active_minutes: emp.active_minutes,
    productivity_score: emp.productivity_score,
    last_activity: emp.last_event_time
  }));
};

export const generateHeatmapData = (events: string[]): HeatmapData[] => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  return days.flatMap(day => 
    hours.map(hour => {
      // Simulate event frequency based on working hours
      const isWorkingDay = !['Sat', 'Sun'].includes(day);
      const isWorkingHour = hour >= 9 && hour <= 17;
      const baseActivity = isWorkingDay && isWorkingHour ? 20 + Math.random() * 80 : Math.random() * 15;
      const eventCount = Math.floor(baseActivity / 10);
      
      return {
        hour,
        day,
        value: Math.round(baseActivity),
        events: eventCount
      };
    })
  );
};

export const getEventTypeCounts = (events: string[]): EventTypeCounts => {
  return events.reduce((counts, event) => {
    counts[event] = (counts[event] || 0) + 1;
    return counts;
  }, {} as EventTypeCounts);
};

export const generateHourlyKeystrokes = (totalKeystrokes: number, events: string[]): HourlyKeystrokes[] => {
  // Simulate hourly distribution based on events
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const keystrokeEvents = events.filter(event => event === 'keystrokes').length;
  const avgKeystrokesPerEvent = keystrokeEvents > 0 ? totalKeystrokes / keystrokeEvents : 0;
  
  return hours.map(hour => {
    // Simulate realistic working hours distribution (9-17 higher activity)
    const isWorkingHour = hour >= 9 && hour <= 17;
    const multiplier = isWorkingHour ? Math.random() * 2 + 0.5 : Math.random() * 0.3;
    const hourlyEvents = Math.floor(keystrokeEvents * multiplier / 9);
    
    return {
      hour,
      keystrokes: Math.round(hourlyEvents * avgKeystrokesPerEvent)
    };
  });
};

export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString();
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'active': return 'text-green-600 bg-green-100';
    case 'idle': return 'text-yellow-600 bg-yellow-100';
    case 'paused': return 'text-red-600 bg-red-100';
    default: return 'text-gray-600 bg-gray-100';
  }
};