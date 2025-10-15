
import React, { useState } from "react";
import VideoPlayer from "./component/Vedioplayer";
import OverlayControls from "./component/OverlayControl";

function App() {
  const [overlays, setOverlays] = useState([]);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>🎥 LiveStream App</h2>
      <VideoPlayer overlays={overlays} />
      <OverlayControls onOverlaysChange={setOverlays} />
    </div>
  );
}

export default App;
