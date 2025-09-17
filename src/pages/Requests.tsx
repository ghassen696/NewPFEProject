import { useState } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

// Types
interface Request {
  id: string;
  employee_id: string;
  request_type: string;
  start_time: string;
  end_time: string;
  reason: string;
  requested_at: string;
  status: "pending" | "approved" | "declined";
  activities?: Activity[];
}

interface Activity {
  timestamp: string;
  event: string;
  application: string;
  control: string;
}

export default function Requests() {
  // Mock Data (replace with backend later)
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "1",
      employee_id: "emp001",
      request_type: "Idle Correction",
      start_time: "2025-09-15T09:00:00Z",
      end_time: "2025-09-15T09:30:00Z",
      reason: "System marked idle but I was on a call.",
      requested_at: "2025-09-15T10:00:00Z",
      status: "pending",
      activities: [
        {
          timestamp: "2025-09-15T09:05:00Z",
          event: "App Open",
          application: "Zoom",
          control: "Meeting",
        },
        {
          timestamp: "2025-09-15T09:20:00Z",
          event: "Keystroke",
          application: "Outlook",
          control: "Email",
        },
      ],
    },
    {
      id: "2",
      employee_id: "emp002",
      request_type: "Activity Deletion",
      start_time: "2025-09-14T14:00:00Z",
      end_time: "2025-09-14T14:15:00Z",
      reason: "Break was wrongly logged as activity.",
      requested_at: "2025-09-14T15:00:00Z",
      status: "pending",
      activities: [],
    },
  ]);

  const [employeeFilter, setEmployeeFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState<string[]>([]);

  // Derive available request types
  const requestTypes = Array.from(new Set(requests.map((r) => r.request_type)));

  // Filtering logic
  const filtered = requests.filter((r) => {
    const matchesEmployee =
      !employeeFilter || r.employee_id.includes(employeeFilter);
    const matchesType =
      typeFilter.length === 0 || typeFilter.includes(r.request_type);
    return matchesEmployee && matchesType && r.status === "pending";
  });

  const handleDecision = (id: string, decision: "approved" | "declined") => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: decision } : r
      )
    );
  };

  return (
    <div>
      <PageMeta
        title="Requests | Dashboard"
        description="Manage employee modification requests."
      />
      <PageBreadcrumb pageTitle="🛠️ Employee Modification Requests" />

      <div className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto max-w-5xl">
          {/* Filters */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Filter by Employee ID
              </label>
              <input
                type="text"
                value={employeeFilter}
                onChange={(e) => setEmployeeFilter(e.target.value)}
                placeholder="Enter employee ID"
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600">
                Request Type
              </label>
              <select
                multiple
                value={typeFilter}
                onChange={(e) =>
                  setTypeFilter(
                    Array.from(e.target.selectedOptions, (opt) => opt.value)
                  )
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              >
                {requestTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Requests */}
          <h3 className="text-lg font-semibold mb-4">
            Pending Requests ({filtered.length})
          </h3>

          {filtered.length === 0 && (
            <p className="text-gray-500">No pending modification requests.</p>
          )}

          <div className="space-y-4">
            {filtered.map((req) => (
              <details
                key={req.id}
                className="rounded-lg border border-gray-200 bg-gray-50 p-4"
              >
                <summary className="cursor-pointer font-medium">
                  Employee: {req.employee_id} | Type: {req.request_type}
                </summary>
                <div className="mt-2 space-y-2 text-sm text-gray-700">
                  <p>
                    <strong>Requested at:</strong>{" "}
                    {new Date(req.requested_at).toLocaleString()}
                  </p>
                  <p>
                    <strong>Time Interval:</strong>{" "}
                    {new Date(req.start_time).toLocaleString()} →{" "}
                    {new Date(req.end_time).toLocaleString()}
                  </p>
                  <p>
                    <strong>Reason:</strong> {req.reason}
                  </p>

                  {/* Activities */}
                  {req.activities && req.activities.length > 0 ? (
                    <div className="overflow-x-auto mt-3">
                      <table className="min-w-full border border-gray-200 text-sm">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="border px-3 py-2 text-left">
                              Timestamp
                            </th>
                            <th className="border px-3 py-2 text-left">
                              Event
                            </th>
                            <th className="border px-3 py-2 text-left">
                              Application
                            </th>
                            <th className="border px-3 py-2 text-left">
                              Control
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {req.activities.map((a, i) => (
                            <tr key={i}>
                              <td className="border px-3 py-2">
                                {new Date(a.timestamp).toLocaleString()}
                              </td>
                              <td className="border px-3 py-2">{a.event}</td>
                              <td className="border px-3 py-2">{a.application}</td>
                              <td className="border px-3 py-2">{a.control}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-gray-500 mt-2">
                      No activity found for this interval.
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-4 flex space-x-4">
                    <button
                      onClick={() => handleDecision(req.id, "approved")}
                      className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
                    >
                      ✅ Approve
                    </button>
                    <button
                      onClick={() => handleDecision(req.id, "declined")}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                    >
                      ❌ Decline
                    </button>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
