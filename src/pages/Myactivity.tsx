// pages/MyActivity.tsx
import { useState, useEffect } from "react";

export default function MyActivity() {
  const [logs, setLogs] = useState<any[]>([]);
  const [idleIntervals, setIdleIntervals] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().substring(0, 10)
  );

  const [selectedInterval, setSelectedInterval] = useState("");
  const [pauseType, setPauseType] = useState("lunch");
  const [reason, setReason] = useState("");

  // Simulate data fetch (replace with API calls)
  useEffect(() => {
    setLogs([
      { id: 1, timestamp: "2025-09-16 09:00", event: "keystroke", app: "VSCode", text: "Typed 'const'" },
      { id: 2, timestamp: "2025-09-16 09:05", event: "idle_start", app: "", text: "" },
      { id: 3, timestamp: "2025-09-16 09:20", event: "resume", app: "", text: "" },
    ]);

    setIdleIntervals([{ id: 1, start: "09:05", end: "09:20", duration: "15 min" }]);

    setRequests([{ id: 1, type: "replace_idle_with_pause", status: "pending", reason: "Lunch break" }]);
  }, [selectedDate]);

  const handleCorrectionSubmit = () => {
    if (!selectedInterval) {
      alert("Please select an idle interval first.");
      return;
    }
    alert(`Correction submitted for interval ${selectedInterval} as ${pauseType} with reason: ${reason}`);
    // TODO: call backend API
  };

  const handleExcludeDay = () => {
    alert(`Exclude request for ${selectedDate} submitted.`);
    // TODO: call backend API
  };

  return (
    <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-6 py-8 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="mx-auto w-full max-w-6xl">
        <h2 className="mb-6 text-2xl font-semibold text-gray-800 dark:text-white/90">
          👤 My Activity & Data Correction
        </h2>

        {/* Date Picker */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select Day
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>

        {/* Logs Table */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium text-gray-800">📋 Activity Logs</h3>
          {logs.length === 0 ? (
            <p className="text-gray-500">No logs found.</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100 text-left">
                  <tr>
                    <th className="px-4 py-2">Timestamp</th>
                    <th className="px-4 py-2">Event</th>
                    <th className="px-4 py-2">Application</th>
                    <th className="px-4 py-2">Text</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id} className="border-t">
                      <td className="px-4 py-2">{log.timestamp}</td>
                      <td className="px-4 py-2">{log.event}</td>
                      <td className="px-4 py-2">{log.app}</td>
                      <td className="px-4 py-2">{log.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Idle Intervals */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium text-gray-800">🕵️ Detected Idle Intervals</h3>
          {idleIntervals.length === 0 ? (
            <p className="text-gray-500">No idle intervals detected.</p>
          ) : (
            <ul className="space-y-2">
              {idleIntervals.map((itv) => (
                <li
                  key={itv.id}
                  className="rounded-md border p-3 text-sm text-gray-700 bg-gray-50"
                >
                  {itv.start} → {itv.end} ({itv.duration})
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Correction Form */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium text-gray-800">✏️ Correct Idle as Pause</h3>
          <select
            value={selectedInterval}
            onChange={(e) => setSelectedInterval(e.target.value)}
            className="mb-3 block w-full rounded-md border px-3 py-2"
          >
            <option value="">Select Idle Interval</option>
            {idleIntervals.map((itv) => (
              <option key={itv.id} value={itv.id}>
                {itv.start} → {itv.end} ({itv.duration})
              </option>
            ))}
          </select>

          <select
            value={pauseType}
            onChange={(e) => setPauseType(e.target.value)}
            className="mb-3 block w-full rounded-md border px-3 py-2"
          >
            <option value="lunch">Lunch</option>
            <option value="bathroom">Bathroom</option>
            <option value="phone_call">Phone Call</option>
            <option value="meeting">Meeting</option>
            <option value="personal_break">Personal Break</option>
          </select>

          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter justification..."
            className="mb-3 block w-full rounded-md border px-3 py-2"
          />

          <button
            onClick={handleCorrectionSubmit}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Submit Correction
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium text-gray-800">🔁 Quick Actions</h3>
          <p className="text-sm text-gray-600 mb-3">
            If your session had connection issues, you can exclude this day from scoring.
          </p>
          <button
            onClick={handleExcludeDay}
            className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
          >
            Exclude Day
          </button>
        </div>

        {/* Requests List */}
        <div className="mb-8">
          <h3 className="mb-3 text-lg font-medium text-gray-800">📨 Your Requests</h3>
          {requests.length === 0 ? (
            <p className="text-gray-500">No requests submitted.</p>
          ) : (
            <ul className="space-y-2">
              {requests.map((req) => (
                <li
                  key={req.id}
                  className="rounded-md border p-3 text-sm bg-gray-50 flex justify-between"
                >
                  <span>
                    {req.type} — {req.reason}
                  </span>
                  <span className="font-medium text-gray-700">{req.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
