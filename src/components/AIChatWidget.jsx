import { useState, useEffect, useRef } from "react";
import { FiMessageSquare, FiX } from "react-icons/fi";
import { useAuth } from "../contexts/AuthContext";

export default function AIChatWidget() {
  const { token } = useAuth();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim() || isTyping) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userText },
    ]);

    setInput("");
    setIsTyping(true);
    setLoading(true);

    try {
      const headers = {
        "Content-Type": "application/json",
      };

      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch("/api/chat/", {
        method: "POST",
        headers,
        body: JSON.stringify({ question: userText }),
      });

      const data = await res.json();

      setTimeout(() => {
        setIsTyping(false);
        setLoading(false);

        setMessages((prev) => [
          ...prev,
          { role: "ai", text: data.answer },
        ]);
      }, 800);

    } catch (err) {
      setIsTyping(false);
      setLoading(false);

      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: "AI is temporarily unavailable. Please try again.",
        },
      ]);
    }
  };

  useEffect(() => {
    if (!open) return;
    if (messages.length > 0) return;

    const fullText =
      "Hi 👋 I'm Nexston AI. How are you? What can I help you with at Nexston Corporations today?";

    setIsTyping(true);

    let index = 0;

    const interval = setInterval(() => {
      setMessages((prev) => {
        const existing = prev[0]?.text || "";
        const nextChar = fullText[index];
        return [{ role: "ai", text: existing + nextChar }];
      });

      index++;

      if (index >= fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [open]);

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
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] px-4 py-2 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    m.role === "user"
                      ? "bg-indigo-600 text-white rounded-br-sm"
                      : "bg-gray-100 text-gray-800 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-500 px-4 py-2 rounded-2xl text-xs flex items-center gap-1">
                  <span>Nexston AI is typing</span>
                  <span className="animate-bounce">.</span>
                  <span className="animate-bounce delay-100">.</span>
                  <span className="animate-bounce delay-200">.</span>
                </div>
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
