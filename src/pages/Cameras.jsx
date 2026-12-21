
import React, { useState } from "react";
import {
  Camera,
  Plus,
  Trash2,
  WifiOff
} from "lucide-react";

export default function Cameras({ cameras, setCameras }) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [model, setModel] = useState("");

  function addCamera(e) {
    e.preventDefault();

    if (!name.trim() || !model.trim()) {
      alert("Veuillez remplir tous les champs.");
      return;
    }

    const newCamera = {
      id: Date.now(),
      name: name.trim(),
      model: model.trim(),
      status: "Offline",
      protocol: "Unknown"
    };

    setCameras(previous => [...previous, newCamera]);

    setName("");
    setModel("");
    setShowForm(false);
  }

  function deleteCamera(id) {
    if (window.confirm("Supprimer cette caméra ?")) {
      setCameras(previous =>
        previous.filter(camera => camera.id !== id)
      );
    }
  }

  return (
    <section className="content">

      <div className="welcome">
        <div>
          <h1>Camera Management</h1>
          <p>Manage all your surveillance devices.</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} />
          Add Camera
        </button>
      </div>

      {showForm && (
        <form className="camera-form" onSubmit={addCamera}>

          <h3>Add New Camera</h3>

          <label>Camera Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Example: Main Camera"
            required
          />

          <label>Camera Model</label>
          <input
            value={model}
            onChange={e => setModel(e.target.value)}
            placeholder="Example: PTZB196112VCOUT"
            required
          />

          <div className="form-actions">

            <button
              type="button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button className="primary-btn" type="submit">
              Save Camera
            </button>

          </div>

        </form>
      )}

      <div className="camera-list">

        {cameras.map(camera => (
          <div className="device-card" key={camera.id}>

            <Camera size={35} />

            <div className="device-info">
              <h3>{camera.name}</h3>
              <p>Model: {camera.model}</p>
              <small>
                Protocol: {camera.protocol}
              </small>

              <span className="status offline">
                <WifiOff size={13} />
                {camera.status}
              </span>
            </div>

            <button
              className="delete-btn"
              onClick={() => deleteCamera(camera.id)}
              title="Delete camera"
            >
              <Trash2 size={19} />
            </button>

          </div>
        ))}

      </div>

      {cameras.length === 0 && (
        <div className="empty-state">
          <Camera size={45} />
          <h3>No cameras available</h3>
          <p>Add a camera to your system.</p>
        </div>
      )}

    </section>
  );
}
