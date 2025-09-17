import React, { useState, useRef, useEffect } from "react";
import PageBreadcrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

export default function IaAssistant() {
  const [chatHistory, setChatHistory] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const getTimestamp = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleSend = () => {
    if (!userInput.trim()) return;

    // Append user message
    const newHistory = [
      ...chatHistory,
      { role: "user", content: userInput, timestamp: getTimestamp() },
    ];
    setChatHistory(newHistory);
    setUserInput("");
    setLoading(true);

    // Simulate assistant reply delay
    setTimeout(() => {
      setChatHistory((prev: Message[]) => [
        ...prev,
        {
          role: "assistant",
          content:
            "🤖 (Static response) This is where I’ll answer using the Huawei Cloud knowledge base.",
          timestamp: getTimestamp(),
        } as Message,
      ]);
      setLoading(false);
    }, 1200);
  };

  // Scroll to latest message
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, loading]);

  return (
    <div>
      <PageMeta
        title="Huawei Cloud AI Assistant | TailAdmin"
        description="Ask questions about Huawei Cloud services, deployments, and best practices."
      />
      <PageBreadcrumb pageTitle="Huawei Cloud AI Assistant" />

      <main className="min-h-screen rounded-2xl border border-gray-200 bg-white px-5 py-7 dark:border-gray-800 dark:bg-white/[0.03] xl:px-10 xl:py-12">
  <div className="w-full flex flex-col h-[700px]">
          {/* Sticky Chat Header */}
          <div className="sticky top-0 z-10 bg-white dark:bg-gray-900 rounded-t-lg border-b border-gray-200 dark:border-gray-700 py-6 mb-0 shadow-sm flex flex-col items-center justify-center">
            <div className="flex flex-col items-center w-full">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="inline-block w-7 h-8 text-white rounded-full flex items-center justify-center text-2xl ">🤖</span>
                <h1 className="text-3xl font-extrabold text-gray-800 dark:text-white/90 tracking-tight text-center">Huawei Cloud AI Assistant</h1>
              </div>
              <div className="w-full flex flex-col items-center">
                <div className="w-full max-w-xl">
                  <p className="mt-2 text-base text-gray-700 dark:text-gray-300 text-center font-medium">
                    Ask me anything about <span className="font-semibold text-red-600 dark:text-red-400">Huawei Cloud</span> services, deployments, logs, and best practices.
                  </p>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 text-center italic">
                    I will fetch answers from your knowledge base!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Chat Window */}
          <div className="flex-1 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-b-lg p-4 bg-gray-50 dark:bg-gray-900 relative">
            {chatHistory.length === 0 && !loading && (
              <p className="text-center text-gray-400 dark:text-gray-500 mt-32">
                No messages yet. Start by asking a question below 👇
              </p>
            )}

            {chatHistory.map((msg: Message, idx: number) => (
              <div
                key={idx}
                className={`mb-4 flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <span className="mr-2 flex items-end">
                    <img src="/images/brand/brand-01.svg" alt="AI" className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-700 shadow" />
                  </span>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[75%] text-sm shadow-md flex flex-col gap-1 ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white items-end"
                      : "bg-white dark:bg-gray-700 dark:text-gray-100 border border-gray-200 dark:border-gray-600 items-start"
                  }`}
                >
                  <span className="break-words w-full">{msg.content}</span>
                  <span className="text-xs text-gray-400 dark:text-gray-300 mt-1 self-end">
                    {msg.timestamp}
                  </span>
                </div>
                {msg.role === "user" && (
                  <span className="ml-2 flex items-end">
                    <img src="/images/user/user-01.png" alt="User" className="w-8 h-8 rounded-full border border-blue-400 dark:border-blue-600 shadow" />
                  </span>
                )}
              </div>
            ))}

            {/* Loading indicator for assistant */}
            {loading && (
              <div className="mb-4 flex justify-start">
                <span className="mr-2 flex items-end">
                  <img src="/images/brand/brand-01.svg" alt="AI" className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-700 shadow" />
                </span>
                <div className="px-4 py-3 rounded-2xl max-w-[75%] text-sm shadow-md bg-white dark:bg-gray-700 dark:text-gray-100 border border-gray-200 dark:border-gray-600 flex items-center gap-2">
                  <span className="animate-pulse">Thinking...</span>
                  <svg className="w-4 h-4 text-blue-500 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path></svg>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Sticky Input Box */}
          <div className="sticky bottom-0 z-20 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 py-4 px-2 flex items-center gap-2 rounded-b-lg shadow-lg">
            <input
              type="text"
              className="flex-1 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-2 text-sm text-gray-800 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ask your question..."
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              disabled={loading}
            />
            <button
              onClick={handleSend}
              className={`px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition flex items-center gap-1 ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={loading}
            >
              <span>Send</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" /></svg>
            </button>
          </div>

          <div className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
            Powered by Ollama, Elasticsearch & Huawei Cloud Knowledge Base.
          </div>
        </div>
      </main>
    </div>
  );
}
