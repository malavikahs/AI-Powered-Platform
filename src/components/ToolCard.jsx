import React from "react";

function ToolCard({ icon, name, description, onClick }) {
  return (
    <button className="tool-card" onClick={onClick}>
      <span className="tool-icon">{icon}</span>
      <h3>{name}</h3>
      <p>{description}</p>
    </button>
  );
}

export default ToolCard;