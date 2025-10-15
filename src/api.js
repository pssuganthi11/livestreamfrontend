import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000/api", // Flask backend
});

export const getOverlays = () => API.get("/overlays");
export const createOverlay = (overlay) => API.post("/overlays", overlay);
export const updateOverlay = (id, overlay) => API.put(`/overlays/${id}`, overlay);
export const deleteOverlay = (id) => API.delete(`/overlays/${id}`);
