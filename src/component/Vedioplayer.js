import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

const VideoPlayer = ({ overlays }) => {
  const videoRef = useRef(null);
const videoSrc = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";

  useEffect(() => {
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(videoRef.current);
    } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = videoSrc;
    }
  }, []);

  return (
    <div style={{ position: "relative", width: "80%", margin: "auto" }}>
      <video
        ref={videoRef}
        controls
        style={{ width: "100%", borderRadius: "10px", background: "#000" }}
      />
      {overlays.map((overlay) => (
        <div
          key={overlay._id}
          style={{
            position: "absolute",
            top: overlay.position?.y || 0,
            left: overlay.position?.x || 0,
            width: overlay.size?.width || 100,
            height: overlay.size?.height || 50,
            color: "white",
            background: "rgba(0,0,0,0.4)",
            textAlign: "center",
            lineHeight: `${overlay.size?.height || 50}px`,
            borderRadius: "5px",
          }}
        >
          {overlay.type === "text" ? overlay.content : null}
          {overlay.type === "logo" ? (
            <img
              src={overlay.content}
              alt="overlay logo"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
};

export default VideoPlayer;
