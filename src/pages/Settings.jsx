
import React, { useState } from "react";
import { Settings as SettingsIcon, Shield } from "lucide-react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <section className="content">

      <div className="welcome">
        <div>
          <h1>Application Settings</h1>
          <p>Configure your SmartCam application.</p>
        </div>
      </div>

      <div className="settings-card">

        <h3>
          <SettingsIcon size={20} />
          General Settings
        </h3>

        <div className="setting-row">
          <div>
            <strong>Dark Mode</strong>
            <p>Enable dark appearance.</p>
          </div>

          <input
            type="checkbox"
            checked={darkMode}
            onChange={e => setDarkMode(e.target.checked)}
          />
        </div>

        <div className="setting-row">
          <div>
            <strong>Notifications</strong>
            <p>Receive application notifications.</p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={e => setNotifications(e.target.checked)}
          />
        </div>

      </div>

      <div className="settings-card">

        <h3>
          <Shield size={20} />
          Camera Connection
        </h3>

        <div className="setting-row">
          <div>
            <strong>Connection Protocol</strong>
            <p>Camera protocol identification.</p>
          </div>

          <span className="status offline">Unknown</span>
        </div>

        <div className="setting-row">
          <div>
            <strong>Camera Model</strong>
            <p>PTZB196112VCOUT</p>
          </div>
        </div>

      </div>

      <p className="settings-note">
        SmartCam Security — Version 1.0
      </p>

    </section>
  );
}
