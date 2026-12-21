
import React from "react";
import {
  Shield,
  LayoutDashboard,
  Camera,
  Video,
  Settings,
  Menu,
  X
} from "lucide-react";

export default function Sidebar({
  page,
  setPage,
  mobileOpen,
  setMobileOpen
}) {
  const links = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Cameras", icon: Camera },
    { name: "Recordings", icon: Video },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>

      <div className="logo">
        <Shield size={30} />
        <span>SmartCam</span>

        <button
          className="close-menu"
          onClick={() => setMobileOpen(false)}
        >
          <X />
        </button>
      </div>

      <p className="menu-label">MENU PRINCIPAL</p>

      <nav>
        {links.map((link) => {
          const Icon = link.icon;

          return (
            <button
              key={link.name}
              className={
                page === link.name
                  ? "nav-item active"
                  : "nav-item"
              }
              onClick={() => {
                setPage(link.name);
                setMobileOpen(false);
              }}
            >
              <Icon size={20} />
              <span>{link.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <Shield size={18} />
        <span>SmartCam Security v1.0</span>
      </div>

    </aside>
  );
}
