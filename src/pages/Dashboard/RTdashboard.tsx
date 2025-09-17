import { useEffect, useState } from "react";
import PageMeta from "../../components/common/PageMeta";
import EmployeeHeader from "../../components/KPI/EmployeeHeader";
import KPICards from "../../components/KPI/KPICards";
import EventTimeline from "../../components/KPI/EventTimeLine";
import EventDistributionChart from "../../components/KPI/EventDistributionChart";
import ActivityChart from "../../components/KPI/ActivityChart";
import HourlyKeystrokesChart from "../../components/KPI/HourlyKeystrokesChart";
import EventFrequencyHeatmap from "../../components/KPI/EventfrequencyHeatMap";
import KeystrokesVsIdleChart from "../../components/KPI/KeystrokesVsIdleChart";
import EmployeeList from "../../components/KPI/EmployeeList";
import EmployeeFilter from "../../components/KPI/EmployeeFilter";
import { ElasticsearchResponse, ProcessedEmployeeData } from "../../types/Employee-kpi";
import { 
  transformElasticsearchData, 
  generateEmployeeSummaries,
  getEventTypeCounts,
  generateHourlyKeystrokes,
  generateHeatmapData
} from "../../utils/DataTransformater";

export default function Dashboard() {
  const [data, setData] = useState<ProcessedEmployeeData[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  // Mock Elasticsearch response data
  useEffect(() => {
    const mockElasticsearchResponse: ElasticsearchResponse = {
      took: 0,
      timed_out: false,
      _shards: {
        total: 1,
        successful: 1,
        skipped: 0,
        failed: 0
      },
      hits: {
        total: {
          value: 3,
          relation: "eq"
        },
        max_score: 1.0,
        hits: [
          {
            _index: "employee_kpi_daily_v1",
            _id: "G50047910-5JjP5_2025-09-14",
            _score: 1.0,
            _source: {
              employee_id: "G50047910-5JjP5",
              date: 1757808000000,
              total_idle_today: 6117.772982597351,
              pauses_today: 1,
              total_pause_minutes_today: 0.5,
              keystrokes_today: 1216,
              last_idle_duration: 2912.9779274463654,
              last_event_time: 1757879185837,
              events_today: [
                "heartbeat", "clipboard_paste", "keystrokes", "keystrokes", "shortcut", "pause",
                "keystrokes", "window_switch", "keystrokes", "window_switch", "keystrokes",
                "keystrokes", "idle_end", "clipboard_paste", "keystrokes", "keystrokes",
                "shortcut", "keystrokes", "window_switch", "shortcut", "keystrokes",
                "window_switch", "keystrokes", "keystrokes", "shortcut", "keystrokes",
                "window_switch", "shortcut", "keystrokes", "window_switch", "keystrokes",
                "keystrokes", "keystrokes", "clipboard_paste", "keystrokes", "keystrokes",
                "keystrokes", "clipboard_paste", "keystrokes", "keystrokes", "keystrokes",
                "shortcut", "keystrokes", "window_switch", "keystrokes", "window_switch",
                "keystrokes", "shortcut", "keystrokes", "window_switch", "keystrokes",
                "keystrokes", "heartbeat", "idle_end", "heartbeat", "shortcut", "keystrokes"
              ],
              employee_status: "active",
              doc_id: "G50047910-5JjP5_2025-09-14"
            }
          },
          {
            _index: "employee_kpi_daily_v1",
            _id: "E40023456-8KlM2_2025-09-14",
            _score: 1.0,
            _source: {
              employee_id: "E40023456-8KlM2",
              date: 1757808000000,
              total_idle_today: 4200.5,
              pauses_today: 3,
              total_pause_minutes_today: 15.2,
              keystrokes_today: 2450,
              last_idle_duration: 1800.3,
              last_event_time: 1757880000000,
              events_today: [
                "heartbeat", "keystrokes", "window_switch", "keystrokes", "shortcut",
                "pause", "keystrokes", "clipboard_paste", "keystrokes", "idle_end",
                "keystrokes", "window_switch", "keystrokes", "shortcut", "keystrokes",
                "pause", "keystrokes", "window_switch", "keystrokes", "heartbeat"
              ],
              employee_status: "idle",
              doc_id: "E40023456-8KlM2_2025-09-14"
            }
          },
          {
            _index: "employee_kpi_daily_v1",
            _id: "F30012789-9NpQ3_2025-09-14",
            _score: 1.0,
            _source: {
              employee_id: "F30012789-9NpQ3",
              date: 1757808000000,
              total_idle_today: 2100.8,
              pauses_today: 2,
              total_pause_minutes_today: 8.7,
              keystrokes_today: 3200,
              last_idle_duration: 900.2,
              last_event_time: 1757881000000,
              events_today: [
                "heartbeat", "keystrokes", "keystrokes", "window_switch", "shortcut",
                "keystrokes", "clipboard_paste", "keystrokes", "keystrokes", "pause",
                "keystrokes", "window_switch", "keystrokes", "keystrokes", "shortcut",
                "keystrokes", "keystrokes", "window_switch", "keystrokes", "heartbeat",
                "keystrokes", "shortcut", "keystrokes", "pause", "keystrokes"
              ],
              employee_status: "active",
              doc_id: "F30012789-9NpQ3_2025-09-14"
            }
          }
        ]
      }
    };

    // TODO: Replace with actual API call
    // const response = await fetch('/api/employee-kpi');
    // const data = await response.json();
    
    setTimeout(() => {
      const transformedData = transformElasticsearchData(mockElasticsearchResponse);
      setData(transformedData);
      setLoading(false);
    }, 1000);
  }, []);

  const currentEmployee = selectedEmployee !== "all" 
    ? data.find(emp => emp.employee_id === selectedEmployee)
    : null;

  const employeeSummaries = generateEmployeeSummaries(data);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <PageMeta
        title="Employee KPI Dashboard"
        description="Real-time employee productivity and activity monitoring dashboard"
      />
      
      <div className="space-y-6">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Employee KPI Dashboard</h1>
              <p className="text-blue-100">Real-time productivity monitoring and analytics</p>
            </div>
            <EmployeeFilter
              employees={data.map(emp => emp.employee_id)}
              selectedEmployee={selectedEmployee}
              onEmployeeSelect={setSelectedEmployee}
            />
          </div>
        </div>

        {/* Employee Header - Show only when individual employee is selected */}
        {currentEmployee && (
          <EmployeeHeader employee={currentEmployee} />
        )}

        {/* KPI Cards */}
        {currentEmployee && (
          <KPICards employee={currentEmployee} />
        )}

        {/* Main Content Grid */}
       {/* Main Content Grid */}
{currentEmployee ? (
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">  

    {/* Middle Column - Charts organized */}
    <div className="xl:col-span-15 space-y-6">
      {/* Row 1: Event Distribution + Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <EventDistributionChart eventCounts={getEventTypeCounts(currentEmployee.events_today)} />
        <EventTimeline events={currentEmployee.events_today} />
        <KeystrokesVsIdleChart employee={currentEmployee} />

      </div>


      {/* Row 3: Heatmap + Keystrokes vs Idle */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EventFrequencyHeatmap data={generateHeatmapData(currentEmployee.events_today)} />
        <HourlyKeystrokesChart data={generateHourlyKeystrokes(currentEmployee.total_keystrokes, currentEmployee.events_today)} />

      </div>
      {/* Row 2: Activity Breakdown + Keystrokes by Hour */}
      <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
        <ActivityChart employee={currentEmployee} />
      </div>
    </div>
  </div>
) : (
  <div className="grid grid-cols-1 gap-6">
    <EmployeeList 
      employees={employeeSummaries}
      selectedEmployee={selectedEmployee}
      onEmployeeSelect={setSelectedEmployee}
    />
  </div>
)}

      </div>
    </>
  );
}