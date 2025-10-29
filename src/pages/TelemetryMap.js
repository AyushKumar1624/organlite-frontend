// src/pages/TelemetryMap.js
import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import axios from "../utils/axios";

// Fix missing marker icons
import "leaflet-defaulticon-compatibility";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";

const TelemetryMap = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTelemetry = async () => {
    try {
      const res = await axios.get("/telemetry/latest");
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 5000); // Auto refresh every 5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ height: "90vh", width: "100%", borderRadius: "12px" }}>
      {loading ? (
        <h2 style={{ textAlign: "center" }}>Loading live drone data…</h2>
      ) : (
        <MapContainer
          center={[20.5937, 78.9629]} // India center
          zoom={5}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; Map data'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {data.map((d, i) => (
            <Marker key={i} position={[d.lat, d.lon]}>
              <Popup>
                <b>Drone ID:</b> {d.droneId} <br />
                <b>Transport:</b> {d.transportId} <br />
                <b>Battery:</b> {d.batteryPct}% ⚡ <br />
                <b>Temp:</b> {d.tempC}°C ❄️ <br />
                <b>Altitude:</b> {d.alt}m <br />
                <i>Last update: {new Date(d.timestamp).toLocaleTimeString()}</i>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}
    </div>
  );
};

export default TelemetryMap;
