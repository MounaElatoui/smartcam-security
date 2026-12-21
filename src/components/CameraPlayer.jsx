
import React, { useRef } from "react";
import {
  Camera,
  Video,
  Maximize,
  Circle,
  WifiOff
} from "lucide-react";

export default function CameraPlayer({
  camera,
  onSnapshot,
  onRecord
}) {
  const videoRef = useRef(null);

  function takeSnapshot() {
    const video = videoRef.current;

    if (!video || video.readyState < 2) {
      alert("Aucun flux vidéo disponible.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    context.drawImage(video, 0, 0);

    const link = document.createElement("a");
    link.download = "smartcam-capture.png";
    link.href = canvas.toDataURL("image/png");
    link.click();

    onSnapshot?.();
  }

  function fullscreen() {
    const player = videoRef.current?.parentElement;

    if (player?.requestFullscreen) {
      player.requestFullscreen();
    }
  }

  return (
    <div className="camera-card">

      <div className="camera-heading">

        <div>
          <h3>{camera.name}</h3>
          <p>Model: {camera.model}</p>
        </div>

        <span className="status offline">
          <WifiOff size={14} />
          Offline
        </span>

      </div>

      <div className="video-screen">

        <video
          ref={videoRef}
          className="video-element"
          controls
          playsInline
          hidden
        />

        <div className="video-placeholder">
          <Camera size={55} />

          <h3>Aucun flux vidéo disponible</h3>

          <p>
            Configurez la connexion de votre caméra
            pour afficher la vidéo en direct.
          </p>

          <span className="demo-label">
            MODE DÉMONSTRATION
          </span>
        </div>

      </div>

      <div className="camera-controls">

        <button onClick={takeSnapshot}>
          <Camera size={17} />
          Capture
        </button>

        <button onClick={() => onRecord?.()}>
          <Circle size={15} />
          Enregistrer
        </button>

        <button onClick={fullscreen}>
          <Maximize size={17} />
          Plein écran
        </button>

      </div>

    </div>
  );
}
