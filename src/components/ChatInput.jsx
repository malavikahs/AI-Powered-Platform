import React from "react";

function ChatInput({
  message,
  setMessage,
  sendMessage,
  loading,
  activeTool
}) {
  return (
    <div className="composer">
      <h4>✦ {activeTool}</h4>

      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Ask NovaAI anything..."
      />

      <button
        onClick={() => sendMessage()}
        disabled={loading || !message.trim()}
      >
        ↑ Send
      </button>
    </div>
  );
}

export default ChatInput;