import React from "react";

function Header({ dark, setDark }) {
  return (
    <header className="topbar">
      <h3>AI WORKSPACE</h3>

      <div>
        <span>Personal Workspace</span>

        <button onClick={() => setDark(!dark)}>
          {dark ? "☀️" : "🌙"}
        </button>
      </div>
    </header>
  );
}

export default Header;