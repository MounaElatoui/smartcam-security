
import React from "react";
import { Video, Clock, FolderOpen } from "lucide-react";

export default function Recordings({ recordings }) {
  return (
    <section className="content">

      <div className="welcome">
        <div>
          <h1>Video Recordings</h1>
          <p>View and manage your recordings.</p>
        </div>
      </div>

      {recordings.length > 0 ? (
        <div className="recordings-grid">

          {recordings.map(record => (
            <div className="recording-card" key={record.id}>

              <Video size={35} />

              <h3>{record.cameraName}</h3>

              <p>
                <Clock size={15} />
                {record.date}
              </p>

              <a
                href={record.url}
                download
                className="download-link"
              >
                Download video
              </a>

            </div>
          ))}

        </div>
      ) : (
        <div className="empty-state">
          <FolderOpen size={48} />

          <h3>No recordings available</h3>

          <p>
            Your saved videos will appear here.
          </p>
        </div>
      )}

    </section>
  );
}
