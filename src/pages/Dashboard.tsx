import { useEffect, useState } from "react";
import api from "../services/api";

interface Pallet {
  id: number;
  pallet_number: string;
  barcode: string;
  item_name: string;
  quantity: number;
  location: string;
  loaded_at: string;
  loaded_by: string | null;
}

const locations = Array.from({ length: 24 }, (_, i) => {
  const index = i + 1;
  return `${String.fromCharCode(65 + Math.floor(index / 5))}${(index % 5) + 1}`;
});

function Dashboard() {
  const [occupied, setOccupied] = useState<string[]>([]);

  const [stats, setStats] = useState({
    total: 24,
    occupied: 0,
    free: 24,
  });

  const [error, setError] = useState("");
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [selectedPallet, setSelectedPallet] = useState<Pallet | null>(null);
  const [detailError, setDetailError] = useState("");

  useEffect(() => {
    const loadWarehouse = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await api.get("/warehouse/locations/", {
          headers: { Authorization: `Token ${token}` },
        });

        const data = response.data;

        const occupiedList = Array.isArray(data.locations)
          ? data.locations
              .filter(
                (item: { location: string; status: string }) =>
                  item.status === "OCCUPIED",
              )
              .map(
                (item: { location: string; status: string }) => item.location,
              )
          : [];

        setOccupied(occupiedList);

        setStats({
          total: data.total_locations ?? 24,
          occupied: data.occupied ?? occupiedList.length,
          free: data.free ?? 24 - occupiedList.length,
        });

        setError("");
      } catch {
        setError("Warehouse data load nahi hua. Backend/API check karein.");
      }
    };

    loadWarehouse();

    const timer = setInterval(loadWarehouse, 4000);

    return () => clearInterval(timer);
  }, []);

  const handleLocationClick = async (location: string) => {
    setSelectedLocation(location);
    setSelectedPallet(null);
    setDetailError("");

    if (!occupied.includes(location)) {
      setDetailError(
        location === "A1"
          ? "A1 is the transfer point."
          : "This location is currently free.",
      );
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await api.get("/inventory/pallets/", {
        headers: { Authorization: `Token ${token}` },
      });

      const pallet = response.data.find(
        (item: Pallet) => item.location === location,
      );

      if (pallet) {
        setSelectedPallet(pallet);
      } else {
        setDetailError("Pallet details not found.");
      }
    } catch {
      setDetailError("Unable to load pallet details.");
    }
  };

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h1>Smart Warehouse Dashboard</h1>

      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <h3>Total: {stats.total}</h3>
        <h3>Occupied: {stats.occupied}</h3>
        <h3>Free: {stats.free}</h3>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <h2>Warehouse Map</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 80px)",
          gap: 10,
        }}
      >
        {locations.map((location) => {
          const isTransfer = location === "A1";
          const isOccupied = occupied.includes(location);

          return (
            <button
              key={location}
              onClick={() => handleLocationClick(location)}
              style={{
                padding: 20,
                textAlign: "center",
                borderRadius: 8,
                border: "none",
                color: "white",
                cursor: "pointer",
                background: isTransfer
                  ? "#2563eb"
                  : isOccupied
                    ? "#dc2626"
                    : "#16a34a",
              }}
            >
              {location}
              <br />
              {isTransfer ? "Transfer" : isOccupied ? "Occupied" : "Free"}
            </button>
          );
        })}
      </div>

      {selectedLocation && (
        <div
          style={{
            marginTop: 25,
            padding: 20,
            border: "1px solid #ccc",
            borderRadius: 10,
            maxWidth: 400,
          }}
        >
          <h2>Location Details: {selectedLocation}</h2>

          {detailError && <p>{detailError}</p>}

          {selectedPallet && (
            <>
              <p>
                <b>Pallet Number:</b> {selectedPallet.pallet_number}
              </p>
              <p>
                <b>Barcode:</b> {selectedPallet.barcode}
              </p>
              <p>
                <b>Item Name:</b> {selectedPallet.item_name}
              </p>
              <p>
                <b>Quantity:</b> {selectedPallet.quantity}
              </p>
              <p>
                <b>Location:</b> {selectedPallet.location}
              </p>
              <p>
                <b>Loaded By:</b> {selectedPallet.loaded_by || "Unknown"}
              </p>
            </>
          )}

          <button onClick={() => setSelectedLocation(null)}>Close</button>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
