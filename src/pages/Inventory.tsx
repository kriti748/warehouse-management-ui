import { useState, type FormEvent } from "react";
import axios from "axios";
import api from "../services/api";

function Inventory() {
  const [form, setForm] = useState({
    pallet_number: "",
    barcode: "",
    item_name: "",
    quantity: "",
    location: "",
  });

  const [unloadNumber, setUnloadNumber] = useState("");
  const [message, setMessage] = useState("");

  const headers = {
    Authorization: `Token ${localStorage.getItem("token")}`,
  };

  const handleLoad = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.post("/inventory/load/", form, { headers });

      setMessage("Product loaded successfully!");

      setForm({
        pallet_number: "",
        barcode: "",
        item_name: "",
        quantity: "",
        location: "",
      });
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data as { error?: string } | undefined;
        setMessage(data?.error || "Loading failed");
      } else {
        setMessage("Loading failed");
      }
    }
  };

  const handleUnload = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await api.post(
        "/inventory/unload/",
        { pallet_number: unloadNumber },
        { headers },
      );

      setMessage("Product unloaded successfully!");
      setUnloadNumber("");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        const data = error.response?.data as { error?: string } | undefined;
        setMessage(data?.error || "Unloading failed");
      } else {
        setMessage("Unloading failed");
      }
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Inventory Management</h1>

      <h2>Load Product</h2>

      <form onSubmit={handleLoad}>
        {Object.keys(form).map((key) => (
          <div key={key} style={{ margin: 10 }}>
            <input
              placeholder={key.replace("_", " ")}
              value={form[key as keyof typeof form]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              required
              style={{ padding: 10 }}
            />
          </div>
        ))}

        <button type="submit">Load Product</button>
      </form>

      <hr />

      <h2>Unload Product</h2>

      <form onSubmit={handleUnload}>
        <input
          placeholder="Enter Pallet Number"
          value={unloadNumber}
          onChange={(e) => setUnloadNumber(e.target.value)}
          required
          style={{ padding: 10 }}
        />

        <button type="submit">Unload Product</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Inventory;
