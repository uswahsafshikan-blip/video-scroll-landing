import React, { useEffect, useRef, useState } from "react";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([
    { role: "bot", content: "Hey! Ask me anything about this page." },
  ]);

  const listRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [open, messages.length]);

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((m) => [...m, { role: "user", content: trimmed }]);
    setText("");

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { role: "bot", content: "Got it. We’ll connect this to n8n next." },
      ]);
    }, 300);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          position: "fixed",
          right: 20,
          bottom: 20,
          width: 56,
          height: 56,
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg, #111827, #1f2937)",
          color: "white",
          boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
          cursor: "pointer",
          display: "grid",
          placeItems: "center",
          fontSize: 22,
          zIndex: 9999,
        }}
      >
        💬
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            right: 20,
            bottom: 90,
            width: 360,
            height: 440,
            borderRadius: 16,
            background: "#ffffff",
            boxShadow: "0 20px 50px rgba(0,0,0,0.18)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            fontFamily:
              "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif",
            zIndex: 9999,
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: "14px 16px",
              borderBottom: "1px solid #e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#ffffff",
            }}
          >
            <div style={{ fontWeight: 600, color: "#111827" }}>
              Assistant
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{
                border: "none",
                background: "transparent",
                fontSize: 14,
                color: "#6b7280",
                cursor: "pointer",
              }}
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            style={{
              flex: 1,
              padding: 16,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              overflowY: "auto",
              background: "#fafafa",
            }}
          >
            {messages.map((m, i) => (
              <div
                key={i}
                style={{
                  alignSelf: m.role === "user" ? "flex-end" : "flex-start",
                  maxWidth: "80%",
                  padding: "10px 14px",
                  borderRadius:
                    m.role === "user"
                      ? "16px 16px 4px 16px"
                      : "16px 16px 16px 4px",
                  background:
                    m.role === "user"
                      ? "linear-gradient(135deg, #2563eb, #1d4ed8)"
                      : "#ffffff",
                  color: m.role === "user" ? "#ffffff" : "#111827",
                  fontSize: 14,
                  lineHeight: 1.5,
                  boxShadow:
                    m.role === "user"
                      ? "0 6px 18px rgba(37,99,235,0.35)"
                      : "0 4px 14px rgba(0,0,0,0.08)",
                }}
              >
                {m.content}
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              padding: 12,
              borderTop: "1px solid #e5e7eb",
              background: "#ffffff",
            }}
          >
            <div style={{ display: "flex", gap: 8 }}>
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Type your message…"
                style={{
                  flex: 1,
                  borderRadius: 12,
                  border: "1px solid #e5e7eb",
                  padding: "10px 14px",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <button
                onClick={send}
                style={{
                  borderRadius: 12,
                  border: "none",
                  background: "#2563eb",
                  color: "white",
                  padding: "0 16px",
                  fontWeight: 500,
                  cursor: "pointer",
                }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
