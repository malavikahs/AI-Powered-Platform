import React, { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import PromptSuggestions from "./components/PromptSuggestions";

import "./App.css";

function App() {
  const [activeTool, setActiveTool] = useState("AI Chat");
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [history, setHistory] = useState([]);
  const [dark, setDark] = useState(true);
  const [loading, setLoading] = useState(false);

  function sendMessage(text = message) {
    if (!text.trim() || loading) return;

    const userText = text.trim();

    setChats(prev => [
      ...prev,
      { role: "user", content: userText }
    ]);

    setMessage("");
    setLoading(true);

    // Demo response
    setTimeout(() => {
      setChats(prev => [
        ...prev,
        {
          role: "assistant",
          content: "Welcome to NovaAI! Connect your AI backend to get real answers."
        }
      ]);

      setLoading(false);
    }, 1000);
  }

  function newChat() {
    if (chats.length) {
      setHistory(prev => [
        {
          id: Date.now(),
          title: chats.find(c => c.role === "user")?.content || "Chat",
          chats: chats
        },
        ...prev
      ]);
    }

    setChats([]);
    setActiveTool("AI Chat");
  }

  function loadHistory(item) {
    setChats(item.chats);
  }

  return (
    <div className={dark ? "app dark" : "app light"}>

      <Sidebar
        activeTool={activeTool}
        setActiveTool={setActiveTool}
        newChat={newChat}
      />

      <main className="main">

        <Header
          dark={dark}
          setDark={setDark}
        />

        {chats.length === 0 ? (
          <>
            <Dashboard setActiveTool={setActiveTool} />

            <PromptSuggestions sendMessage={sendMessage} />
          </>
        ) : (
          <ChatWindow
            chats={chats}
            activeTool={activeTool}
            loading={loading}
          />
        )}

        <ChatInput
          message={message}
          setMessage={setMessage}
          sendMessage={sendMessage}
          loading={loading}
          activeTool={activeTool}
        />

      </main>
    </div>
  );
}

export default App;