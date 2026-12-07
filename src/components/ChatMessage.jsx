import React from "react";

function ChatMessage({ role, content }) {
  return (
    <div className={'message-row ${role} '}>
      <strong>
        {role === "user" ? " You" : "✦ NovaAI"}
      </strong>

      <p>{content}</p>
    </div>
  );
}

export default ChatMessage;