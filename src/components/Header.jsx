
import React from "react";
import { Bell, Menu } from "lucide-react";

export default function Header({ page, setMobileOpen }) {
  return (
    <header className="header">

      <div className="header-left">

        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(true)}
        >
          <Menu size={23} />
        </button>

        <div>
          <h2>{page}</h2>
          <p>Bienvenue dans SmartCam Security</p>
        </div>

      </div>

      <div className="header-right">

        <button className="notification">
          <Bell size={22} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <span>SC</span>
          <div>
            <strong>Administrator</strong>
            <small>Security Manager</small>
          </div>
        </div>

      </div>

    </header>
  );
}
