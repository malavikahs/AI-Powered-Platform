import React from "react";
import ChatMessage from "./ChatMessage";

function ChatWindow({ chats, activeTool, loading }) {
  return (
    <div className="chat-area">
      <h2>{activeTool}</h2>

      {chats.map((chat, index) => (
        <ChatMessage
          key={index}
          role={chat.role}
          content={chat.content}
        />
      ))}

      {loading && <p>NovaAI is thinking...</p>}
    </div>
  );
}

export default ChatWindow;