
"use client";

import { useState } from "react";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <header className="navbar">
      <div className="navbar-search">
        <span>⌕</span>
        <input
          type="text"
          placeholder="Search anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="navbar-right">
        <button className="notification-btn">
          ♧
        </button>

        <div className="profile">
          <div className="profile-avatar">
            A
          </div>

          <div className="profile-info">
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>

          <span>⌄</span>
        </div>
      </div>
    </header>
  );
}
