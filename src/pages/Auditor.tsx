import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../services/api";

interface History {
  date: string;
  occupied_count: number;
  free_count: number;
}

function Auditor() {
  const [history, setHistory] = useState<History[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const response = await api.get("/dashboard/history/", {
          headers: {
            Authorization: `Token ${localStorage.getItem("token")}`,
          },
        });

        setHistory(response.data);
      } catch {
        setError("History data load nahi hua.");
      }
    };

    loadHistory();
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h1>Auditor Dashboard</h1>
      <h2>Last 7 Days Warehouse Occupancy</h2>

      {error && <p>{error}</p>}

      <div style={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          <BarChart data={history}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="occupied_count" fill="#dc2626" name="Occupied" />
            <Bar dataKey="free_count" fill="#16a34a" name="Free" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Auditor;
