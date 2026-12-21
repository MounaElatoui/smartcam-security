
import React, { useState } from "react";
import {
  Shield, Camera, LayoutDashboard, Video,
  Image, Bell, Settings, Plus, Wifi,
  CircleAlert, Monitor, Menu, X
} from "lucide-react";
import "./App.css";

function App() {
  const [page, setPage] = useState("Dashboard");
  const [cameraName, setCameraName] = useState("Camera principale");
  const [connected, setConnected] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Cameras", icon: Camera },
    { name: "Recordings", icon: Video },
    { name: "Photos", icon: Image },
    { name: "Alerts", icon: Bell },
    { name: "Settings", icon: Settings }
  ];

  function takeSnapshot() {
    alert("La capture sera disponible après activation du flux vidéo.");
  }

  return (
    <div className="app">

      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="logo">
          <Shield size={30} />
          <span>SmartCam</span>
          <button className="close-menu"
            onClick={() => setMobileMenu(false)}>
            <X />
          </button>
        </div>

        <p className="menu-title">MENU PRINCIPAL</p>

        {navigation.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${page === item.name ? "active" : ""}`}
            onClick={() => {
              setPage(item.name);
              setMobileMenu(false);
            }}
          >
            <item.icon size={20} />
            {item.name}
          </button>
        ))}

        <div className="sidebar-bottom">
          <Shield size={20} />
          <span>SmartCam Security v1.0</span>
        </div>
      </aside>

      <main className="main">

        <header className="header">
          <button className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}>
            <Menu />
          </button>

          <div>
            <h2>{page}</h2>
            <p>Bienvenue dans votre espace de surveillance</p>
          </div>

          <div className="header-right">
            <Bell size={22} />
            <div className="avatar">SC</div>
          </div>
        </header>

        {page === "Dashboard" && (
          <section className="content">

            <div className="welcome">
              <div>
                <h1>Smart Surveillance</h1>
                <p>Gérez votre système de vidéosurveillance.</p>
              </div>
              <button className="primary-btn"
                onClick={() => setShowForm(true)}>
                <Plus size={18} /> Ajouter caméra
              </button>
            </div>

            <div className="stats">

              <div className="stat-card">
                <Camera />
                <div>
                  <p>Total caméras</p>
                  <h2>1</h2>
                </div>
              </div>

              <div className="stat-card">
                <Wifi />
                <div>
                  <p>Caméras connectées</p>
                  <h2>{connected ? 1 : 0}</h2>
                </div>
              </div>

              <div className="stat-card">
                <Video />
                <div>
                  <p>Enregistrements</p>
                  <h2>0</h2>
                </div>
              </div>

              <div className="stat-card">
                <Bell />
                <div>
                  <p>Alertes</p>
                  <h2>0</h2>
                </div>
              </div>

            </div>

            <div className="section-title">
              <h2>Mes caméras</h2>
              <span className="camera-count">1 appareil</span>
            </div>

            <div className="camera-card">

              <div className="camera-heading">
                <div>
                  <h3>{cameraName}</h3>
                  <p>Modèle : PTZB196112VCOUT</p>
                </div>

                <span className={connected ? "status online" : "status offline"}>
                  {connected ? "Connectée" : "Non connectée"}
                </span>
              </div>

              <div className="video-screen">
                <div className="video-placeholder">
                  <Monitor size={55} />
                  <h3>Aucun flux vidéo disponible</h3>
                  <p>
                    Configurez la connexion de votre caméra
                    pour afficher la vidéo en direct.
                  </p>
                  <span>MODE DÉMONSTRATION</span>
                </div>
              </div>

              <div className="camera-controls">
                <button onClick={takeSnapshot}>
                  <Image size={18} /> Capture
                </button>

                <button onClick={() =>
                  alert("Le contrôle PTZ sera activé après identification du protocole.")}>
                  <Camera size={18} /> Contrôle PTZ
                </button>

                <button onClick={() =>
                  alert("Le flux vidéo doit être configuré avant l'enregistrement.")}>
                  <Video size={18} /> Enregistrer
                </button>
              </div>

            </div>

            <div className="notice">
              <CircleAlert size={20} />
              <div>
                <strong>Configuration nécessaire</strong>
                <p>
                  La caméra est enregistrée dans l'interface,
                  mais sa connexion réelle reste à configurer.
                </p>
              </div>
            </div>

            {showForm && (
              <div className="modal">
                <div className="modal-box">
                  <h2>Ajouter une caméra</h2>
                  <label>Nom de la caméra</label>
                  <input
                    value={cameraName}
                    onChange={(e) => setCameraName(e.target.value)}
                  />
                  <label>Identifiant du modèle</label>
                  <input value="PTZB196112VCOUT" readOnly />
                  <div className="modal-actions">
                    <button onClick={() => setShowForm(false)}>
                      Annuler
                    </button>
                    <button className="primary-btn"
                      onClick={() => setShowForm(false)}>
                      Ajouter
                    </button>
                  </div>
                </div>
              </div>
            )}

          </section>
        )}

        {page !== "Dashboard" && (
          <section className="content">
            <div className="empty-page">
              <Monitor size={45} />
              <h2>{page}</h2>
              <p>Ce module sera développé dans les prochaines étapes.</p>
            </div>
          </section>
        )}

      </main>
    </div>
  );
}

export default App;
