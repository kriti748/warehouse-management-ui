import { useEffect, useState } from "react";
import api from "../services/api";

interface ShuttleData {
  shuttle_id: string;
  status: string;
  battery_percentage: number;
  updated_at: string;
}

function Shuttle() {
  const [shuttles, setShuttles] = useState<ShuttleData[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadShuttle = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/shuttle/", {
          headers: { Authorization: `Token ${token}` },
        });

        setShuttles(response.data);
        setError("");
      } catch {
        setError("Shuttle data load nahi hua.");
      }
    };

    loadShuttle();
    const timer = setInterval(loadShuttle, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Shuttle Status</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {shuttles.map((shuttle) => (
        <div
          key={shuttle.shuttle_id}
          style={{
            padding: 20,
            margin: 10,
            border: "1px solid gray",
            borderRadius: 10,
          }}
        >
          <h2>{shuttle.shuttle_id}</h2>
          <p>Status: {shuttle.status}</p>
          <p>Battery: {shuttle.battery_percentage}%</p>
          <p>Last Updated: {new Date(shuttle.updated_at).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}

export default Shuttle;
