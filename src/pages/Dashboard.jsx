
import React from "react";
import {
  Camera,
  Wifi,
  Video,
  Bell,
  Plus
} from "lucide-react";

import CameraPlayer from "../components/CameraPlayer";

export default function Dashboard({
  cameras,
  onAddCamera,
  onSnapshot,
  onRecord
}) {
  const connected = cameras.filter(
    camera => camera.status === "Online"
  ).length;

  const statistics = [
    {
      title: "Total Cameras",
      value: cameras.length,
      icon: Camera
    },
    {
      title: "Connected Cameras",
      value: connected,
      icon: Wifi
    },
    {
      title: "Recordings",
      value: 0,
      icon: Video
    },
    {
      title: "Alerts",
      value: 0,
      icon: Bell
    }
  ];

  return (
    <section className="content">

      <div className="welcome">

        <div>
          <h1>Smart Surveillance</h1>
          <p>
            Monitor and manage your security cameras.
          </p>
        </div>

        <button
          className="primary-btn"
          onClick={onAddCamera}
        >
          <Plus size={18} />
          Add Camera
        </button>

      </div>

      <div className="stats">

        {statistics.map((item) => {
          const Icon = item.icon;

          return (
            <div className="stat-card" key={item.title}>
              <div className="stat-icon">
                <Icon size={25} />
              </div>

              <div>
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            </div>
          );
        })}

      </div>

      <div className="section-title">
        <h2>My Cameras</h2>
        <span>{cameras.length} Devices</span>
      </div>

      {cameras.length > 0 ? (
        cameras.map(camera => (
          <CameraPlayer
            key={camera.id}
            camera={camera}
            onSnapshot={onSnapshot}
            onRecord={() => onRecord(camera)}
          />
        ))
      ) : (
        <div className="empty-state">
          <Camera size={45} />
          <h3>No cameras found</h3>
          <p>Add your first camera to start.</p>
        </div>
      )}

      <div className="notice">
        <Bell size={21} />

        <div>
          <strong>Camera configuration</strong>
          <p>
            Your camera is registered in the interface.
            Real video connection is not configured yet.
          </p>
        </div>
      </div>

    </section>
  );
}
