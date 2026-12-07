import React from "react";

function PromptSuggestions({ sendMessage }) {
  const prompts = [
    "Explain JavaScript",
    "Create a React project",
    "Explain SQL joins",
    "Write a professional resume"
  ];

  return (
    <div className="suggestions">
      <h4>TRY THESE PROMPTS</h4>

      {prompts.map(prompt => (
        <button
          key={prompt}
          onClick={() => sendMessage(prompt)}
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

export default PromptSuggestions;