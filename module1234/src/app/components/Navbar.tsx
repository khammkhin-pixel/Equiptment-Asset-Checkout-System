
"use client";

import { useState } from "react";
import {
  Search,
  Bell,
  ChevronDown,
  User,
} from "lucide-react";

export default function Navbar() {
  const [search, setSearch] = useState("");

  return (
    <header className="navbar">
      {/* Search */}
      <div className="navbar-search">
        <Search size={19} color="#64748b" />

        <input
          type="text"
          placeholder="Search anything..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Right Section */}
      <div className="navbar-right">

        {/* Notification */}
        <button
          className="notification-btn"
          aria-label="Notifications"
          type="button"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        {/* Divider */}
        <div className="navbar-divider"></div>

        {/* Admin Profile */}
        <button className="navbar-profile" type="button">
          <div className="profile-avatar">
            A
          </div>

          <div className="profile-info">
            <strong>Admin</strong>
            <span>Administrator</span>
          </div>

          <ChevronDown size={17} className="profile-chevron" />
        </button>

      </div>
    </header>
  );
}
