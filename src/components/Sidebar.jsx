import React from "react";

function Sidebar({ activeTool, setActiveTool, newChat }) {
  const tools = [
    ["💬", "AI Chat"],
    ["✍️", "Content Writer"],
    ["💻", "Code Assistant"],
    ["📄", "Summarizer"],
    ["📝", "Grammar Fixer"]
  ];

  return (
    <aside className="sidebar">
      <h2>✦ NovaAI</h2>

      <button className="new-chat" onClick={newChat}>
        + New Chat
      </button>

      <h4>WORKSPACE</h4>

      {tools.map(([icon, name]) => (
        <button
          key={name}
          className={`side-item ${
            activeTool === name ? "selected" : ""
          }`}
          onClick={() => setActiveTool(name)}
        >
          {icon} {name}
        </button>
      ))}
    </aside>
  );
}

export default Sidebar;