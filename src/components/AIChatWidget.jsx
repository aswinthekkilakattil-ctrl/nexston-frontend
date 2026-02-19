import { useState, useEffect, useRef } from "react";
import { FiMessageSquare, FiX } from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext";

export default function AIChatWidget() {
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async () => {
  if (!input.trim()) return;

  const userText = input;
  setMessages((prev) => [...prev, { role: "user", text: userText }]);
  setInput("");
  setLoading(true);

  try {
    const headers = {
      "Content-Type": "application/json",
    };

    // Send token ONLY if logged in
    if (token) {
      headers.Authorization = `Token ${token}`;
    }

    const res = await fetch("/api/chat/", {
      method: "POST",
      headers,
      body: JSON.stringify({ question: userText }),
    });

    const data = await res.json();

    // 🚫 Guest limit reached
    if (res.status === 403) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.answer },
      ]);
      return;
    }

    // Normal AI reply
    setMessages((prev) => [
      ...prev,
      { role: "ai", text: data.answer },
    ]);

    // // Optional: show remaining guest messages
    // if (data.remaining !== undefined) {
    //   setMessages((prev) => [
    //     ...prev,
    //     {
    //       role: "ai",
    //       text: `Free messages left: ${data.remaining}`,
    //     },
    //   ]);
    // }

  } catch (err) {
    setMessages((prev) => [
      ...prev,
      {
        role: "ai",
        text: "AI is temporarily unavailable. Please try again.",
      },
    ]);
  } finally {
    setLoading(false);
  }
};

  return (
  <div className="relative flex flex-col items-end">

    {/* AI Button */}
    <button
      onClick={() => setOpen(!open)}
      className="
        bg-gradient-to-r from-indigo-600 to-purple-600
        text-white p-4 rounded-full
        shadow-2xl hover:scale-105
        transition-all duration-300
      "
      aria-label="AI Chat"
    >
      {open ? <FiX size={22} /> : <FiMessageSquare size={22} />}
    </button>

    {/* Chat Window */}
    {open && (
      <div className="
        absolute bottom-20 right-0
        w-[360px] h-[500px]
        bg-white/95 backdrop-blur-lg
        rounded-2xl shadow-2xl
        border border-gray-200
        flex flex-col
        overflow-hidden
      ">

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-4 flex justify-between items-center">
          <div>
            <h2 className="font-semibold text-sm">Nexston AI</h2>
            <p className="text-xs opacity-80">Smart Career Assistant</p>
          </div>
          <button onClick={() => setOpen(false)}>
            <FiX size={18} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 p-4 space-y-3 overflow-y-auto text-sm">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${
                m.role === "user"
                  ? "ml-auto bg-indigo-600 text-white rounded-br-sm"
                  : "bg-gray-100 text-gray-800 rounded-bl-sm"
              }`}
            >
              {m.text}
            </div>
          ))}

          {loading && (
            <div className="text-gray-400 text-xs animate-pulse">
              Nexston AI is typing...
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="border-t bg-white p-3 flex items-center gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Nexston AI..."
            className="
              flex-1 px-3 py-2 text-sm
              border border-gray-300
              rounded-full
              focus:outline-none
              focus:ring-2 focus:ring-indigo-500
            "
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="
              bg-gradient-to-r from-indigo-600 to-purple-600
              text-white px-4 py-2
              rounded-full text-sm
              disabled:opacity-50
            "
          >
            Send
          </button>
        </div>
      </div>
    )}
  </div>
);


}
