import React from "react";
import ToolCard from "./ToolCard";

function Dashboard({ setActiveTool }) {
  const tools = [
    {
      icon: "💬",
      name: "AI Chat",
      description: "Ask anything"
    },
    {
      icon: "✍️",
      name: "Content Writer",
      description: "Create content"
    },
    {
      icon: "💻",
      name: "Code Assistant",
      description: "Generate code"
    },
    {
      icon: "📄",
      name: "Summarizer",
      description: "Summarize text"
    },
    {
      icon: "📝",
      name: "Grammar Fixer",
      description: "Correct grammar"
    }
  ];

  return (
    <section className="dashboard">
      <h1>Welcome to NovaAI ✨</h1>
      <p>Your intelligent AI workspace</p>

      <div className="tool-grid">
        {tools.map(tool => (
          <ToolCard
            key={tool.name}
            {...tool}
            onClick={() => setActiveTool(tool.name)}
          />
        ))}
      </div>
    </section>
  );
}

export default Dashboard;