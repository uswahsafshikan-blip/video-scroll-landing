import React from "react";
import CanvasFrame from "./CanvasFrame.jsx";
import ChatWidget from "./ChatWidget.jsx";

export default function App() {
  return (
    <div>
      <section className="section">
        <div className="glass" style={{ padding: 28, maxWidth: 900, width: "100%" }}>
          <h1 className="h1">Drone Landing</h1>
          <p className="p">
            Cinematic scroll-based sequence rendered from frames for buttery smooth playback.
          </p>
        </div>
      </section>

      <CanvasFrame scrollLength={2500} />

      <section className="section">
        <div className="glass" style={{ padding: 28, maxWidth: 900, width: "100%" }}>
          <h2 style={{ margin: 0 }}>Next Section</h2>
          <p className="p">We can add any static sections before/after the animation.</p>
        </div>
      </section>

      <ChatWidget />
    </div>
  );
}