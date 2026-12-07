import React from "react";

function History({ history, loadHistory }) {
  return (
    <div className="history">
      <h4>RECENT HISTORY</h4>

      {history.map(item => (
        <button
          key={item.id}
          onClick={() => loadHistory(item)}
        >
          🕘 {item.title}
        </button>
      ))}
    </div>
  );
}

export default History;