"use client";

import { useState } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

interface Task {
  description: string;
}

interface Candidate {
  employee_id: string;
  final_score: number;
  llm_explanation: string;
}

export default function TaskAssistant() {
  const [taskInput, setTaskInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [candidates, setCandidates] = useState<Record<number, Candidate[]>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  const handleAddTasks = () => {
    if (!taskInput.trim()) return;
    const newTasks = taskInput
      .split("\n")
      .map((t) => t.trim())
      .filter((t) => t.length > 0)
      .map((t) => ({ description: t }));
    setTasks(newTasks);

    // Placeholder candidates for now
    const placeholderCandidates: Candidate[] = [
      {
        employee_id: "EMP001",
        final_score: 0.87,
        llm_explanation: "Strong background in sales reporting and data analysis.",
      },
      {
        employee_id: "EMP002",
        final_score: 0.73,
        llm_explanation: "Experience with cloud deployments and infrastructure.",
      },
    ];

    const candidateMap: Record<number, Candidate[]> = {};
    newTasks.forEach((_, idx) => {
      candidateMap[idx] = placeholderCandidates;
    });
    setCandidates(candidateMap);
  };

  const handleFeedback = (taskIdx: number, employeeId: string, value: string) => {
    setFeedback((prev) => ({
      ...prev,
      [`${taskIdx}-${employeeId}`]: value,
    }));
  };

  const handleSubmitFeedback = () => {
    console.log("Submitted Feedback:", feedback);
    alert("✅ Feedback submitted (check console log).");
  };

  return (
    <div>
      <PageMeta
        title="Huawei Task Assistant | TailAdmin"
        description="Predict suitable employees for tasks using AI insights."
      />
      <PageBreadcrumb pageTitle="Huawei Task Assistant" />

      <main className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
        <div className="mx-auto w-full max-w-3xl">
          {/* Title */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white/90">
              📝 Huawei Task Assistant
            </h1>
            <p className="mt-2 text-gray-600 dark:text-gray-400">
              Predict the most suitable employee(s) for each task using AI insights.
            </p>
          </div>

          {/* Task Input */}
          <textarea
            className="w-full h-40 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4"
            placeholder="✏️ Enter Task Description Here (one per line)..."
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
          />

          <button
            onClick={handleAddTasks}
            className="mb-6 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            ➕ Add Tasks
          </button>

          {/* Tasks and Candidates */}
          {tasks.length === 0 ? (
            <p className="text-center text-gray-400 dark:text-gray-500">
              No tasks added yet. Enter some tasks above 👆
            </p>
          ) : (
            tasks.map((task, idx) => (
              <div
                key={idx}
                className="mb-6 rounded-lg border border-gray-200 dark:border-gray-700 p-4 bg-gray-50 dark:bg-gray-900"
              >
                <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  🔹 Task {idx + 1}: {task.description}
                </h3>

                {candidates[idx]?.map((c, rank) => (
                  <div key={c.employee_id} className="mb-3 pl-4">
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {rank + 1}. <b>{c.employee_id}</b> — Score:{" "}
                      {c.final_score.toFixed(2)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                      → {c.llm_explanation}
                    </p>
                    <div className="flex gap-4 text-sm">
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name={`feedback-${idx}-${c.employee_id}`}
                          value="accepted"
                          checked={
                            feedback[`${idx}-${c.employee_id}`] === "accepted"
                          }
                          onChange={(e) =>
                            handleFeedback(idx, c.employee_id, e.target.value)
                          }
                        />
                        Accepted
                      </label>
                      <label className="flex items-center gap-1">
                        <input
                          type="radio"
                          name={`feedback-${idx}-${c.employee_id}`}
                          value="rejected"
                          checked={
                            feedback[`${idx}-${c.employee_id}`] === "rejected"
                          }
                          onChange={(e) =>
                            handleFeedback(idx, c.employee_id, e.target.value)
                          }
                        />
                        Rejected
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            ))
          )}

          {/* Submit Feedback */}
          {tasks.length > 0 && (
            <button
              onClick={handleSubmitFeedback}
              className="mt-4 px-4 py-2 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition"
            >
              💾 Submit All Feedbacks
            </button>
          )}
        </div>
      </main>
    </div>
  );
}
