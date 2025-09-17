import { useState } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

interface TaskMatch {
  task_description: string;
  time_spent_minutes: number;
  match_score: number;
  reasoning: string;
}

export default function WorkAllignement() {
  const [employee, setEmployee] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [taskMode, setTaskMode] = useState<"manual" | "upload">("manual");
  const [manualTasks, setManualTasks] = useState<string>("");
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<TaskMatch[]>([]);
  const [metrics, setMetrics] = useState<{
    productivity: number;
    completion: number;
    efficiency: number;
  } | null>(null);

  const handleRunAlignment = () => {
    // TODO: connect to backend later
    // Mock data
    const mockResults: TaskMatch[] = [
      {
        task_description: "Prepare project report",
        time_spent_minutes: 120,
        match_score: 0.85,
        reasoning: "Aligned with documentation activity logs",
      },
      {
        task_description: "Client meeting",
        time_spent_minutes: 60,
        match_score: 0.92,
        reasoning: "Detected meeting activity in calendar logs",
      },
    ];
    const mockMetrics = {
      productivity: 0.82,
      completion: 0.75,
      efficiency: 0.9,
    };
    setResults(mockResults);
    setMetrics(mockMetrics);
  };

  return (
    <div>
      <PageMeta
        title="Work Alignment | Dashboard"
        description="Align tasks with employee activity and track productivity."
      />
      <PageBreadcrumb pageTitle="📝 Work Alignment" />

      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        {/* Form Section */}
        <div className="mx-auto max-w-3xl space-y-6">
          <h3 className="mb-2 font-semibold text-gray-800 text-2xl dark:text-white/90">
            Align Tasks with Employee Activities
          </h3>

          {/* Employee & Dates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Select Employee
              </label>
              <select
                value={employee}
                onChange={(e) => setEmployee(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring focus:ring-indigo-500"
              >
                <option value="">-- Choose --</option>
                <option value="emp1">Employee 1</option>
                <option value="emp2">Employee 2</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Task Input Method */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Input Tasks
            </label>
            <div className="mt-2 flex space-x-4">
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="manual"
                  checked={taskMode === "manual"}
                  onChange={() => setTaskMode("manual")}
                />
                <span>Manual Entry</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="radio"
                  value="upload"
                  checked={taskMode === "upload"}
                  onChange={() => setTaskMode("upload")}
                />
                <span>Upload Excel</span>
              </label>
            </div>
          </div>

          {taskMode === "manual" ? (
            <textarea
              value={manualTasks}
              onChange={(e) => setManualTasks(e.target.value)}
              rows={4}
              placeholder="Enter tasks (one per line, format: description; ddl: m/d/Y; priority: high/medium/low; notes: ...)"
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
          ) : (
            <input
              type="file"
              accept=".xlsx"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="block text-sm text-gray-500"
            />
          )}

          {/* Run Button */}
          <button
            onClick={handleRunAlignment}
            disabled={
              !employee || !startDate || !endDate || (taskMode === "manual" && !manualTasks)
            }
            className="rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 disabled:bg-gray-400"
          >
            🔎 Match Tasks to Activities
          </button>
        </div>

        {/* Results Section */}
        {results.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl space-y-6">
            <h4 className="text-xl font-semibold">✅ Task Matching Results</h4>
            {results.map((match, i) => (
              <details
                key={i}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4"
              >
                <summary className="cursor-pointer font-medium">
                  {match.task_description}
                </summary>
                <div className="mt-2 space-y-1 text-sm text-gray-700">
                  <p>
                    <strong>Time Spent:</strong> {match.time_spent_minutes} min
                  </p>
                  <p>
                    <strong>Match Score:</strong> {match.match_score.toFixed(2)}
                  </p>
                  <p>
                    <strong>Reasoning:</strong> {match.reasoning}
                  </p>
                </div>
              </details>
            ))}

            {/* Metrics */}
            {metrics && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-lg bg-green-100 p-4 text-center">
                  <p className="text-sm text-gray-700">Productivity Score</p>
                  <p className="text-xl font-bold">
                    {metrics.productivity.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-lg bg-yellow-100 p-4 text-center">
                  <p className="text-sm text-gray-700">Completion Rate</p>
                  <p className="text-xl font-bold">
                    {metrics.completion.toFixed(2)}
                  </p>
                </div>
                <div className="rounded-lg bg-blue-100 p-4 text-center">
                  <p className="text-sm text-gray-700">Time Efficiency</p>
                  <p className="text-xl font-bold">
                    {metrics.efficiency.toFixed(2)}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
