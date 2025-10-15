import React, { useState, useEffect } from "react";
import { getOverlays, createOverlay, deleteOverlay } from "../api";

const OverlayControls = ({ onOverlaysChange }) => {
  const [overlays, setOverlays] = useState([]);
  const [text, setText] = useState("");

  const fetchOverlays = async () => {
    const { data } = await getOverlays();
    setOverlays(data);
    onOverlaysChange(data);
  };

  const addOverlay = async () => {
    const newOverlay = {
      userId: "user1",
      livestreamId: "stream1",
      type: "text",
      content: text,
      position: { x: 100, y: 50 },
      size: { width: 200, height: 50 },
    };
    await createOverlay(newOverlay);
    setText("");
    fetchOverlays();
  };

  const removeOverlay = async (id) => {
    await deleteOverlay(id);
    fetchOverlays();
  };

  useEffect(() => {
    fetchOverlays();
  }, []);

  return (
    <div style={{ margin: "20px", textAlign: "center" }}>
      <h3>🎛 Overlay Controls</h3>
      <input
        type="text"
        placeholder="Enter overlay text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button onClick={addOverlay} style={{ marginLeft: "10px", padding: "8px 12px" }}>
        Add Overlay
      </button>

      <ul style={{ marginTop: "20px", listStyle: "none" }}>
        {overlays.map((o) => (
          <li key={o._id} style={{ marginBottom: "10px" }}>
            {o.content}{" "}
            <button onClick={() => removeOverlay(o._id)} style={{ marginLeft: "10px" }}>
              ❌ Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default OverlayControls;
