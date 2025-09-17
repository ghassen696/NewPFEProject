export interface EmployeeKPI {
  employee_id: string;
  total_events: number;
  keystroke_events: number;
  keystrokes_per_minute: number;
  active_minutes: number;
  employee_status: "active" | "idle" | "paused";
  kpi_window_start: number;
}

// New enhanced types for the dashboard
export interface ElasticsearchResponse {
  took: number;
  timed_out: boolean;
  _shards: {
    total: number;
    successful: number;
    skipped: number;
    failed: number;
  };
  hits: {
    total: {
      value: number;
      relation: string;
    };
    max_score: number;
    hits: ElasticsearchHit[];
  };
}

export interface ElasticsearchHit {
  _index: string;
  _id: string;
  _score: number;
  _source: EmployeeKPISource;
}

export interface EmployeeKPISource {
  employee_id: string;
  date: number;
  total_idle_today: number;
  pauses_today: number;
  total_pause_minutes_today: number;
  keystrokes_today: number;
  last_idle_duration: number;
  last_event_time: number;
  events_today: string[];
  employee_status: 'active' | 'idle' | 'paused';
  doc_id: string;
}

export interface ProcessedEmployeeData {
  employee_id: string;
  employee_status: 'active' | 'idle' | 'paused';
  last_event_time: number;
  total_keystrokes: number;
  total_idle_minutes: number;
  total_pauses: number;
  total_pause_minutes: number;
  keystrokes_per_minute: number;
  events_today: string[];
  active_minutes: number;
  productivity_score: number;
}

export interface EventTypeCounts {
  [key: string]: number;
}

export interface HourlyKeystrokes {
  hour: number;
  keystrokes: number;
}

export interface HeatmapData {
  hour: number;
  day: string;
  value: number;
  events: number;
}

export interface EmployeeSummary {
  employee_id: string;
  status: 'active' | 'idle' | 'paused';
  keystrokes: number;
  active_minutes: number;
  productivity_score: number;
  last_activity: number;
}