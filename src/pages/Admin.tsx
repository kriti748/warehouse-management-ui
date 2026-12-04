import { useState } from "react";
import api from "../services/api";

function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("TECHNICIAN");
  const [resetUsername, setResetUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [removeUsername, setRemoveUsername] = useState("");
  const [message, setMessage] = useState("");

  const headers = {
    Authorization: `Token ${localStorage.getItem("token")}`,
  };

  const createUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post(
        "/users/create/",
        { username, password, role },
        { headers },
      );
      setMessage("User created successfully!");
      setUsername("");
      setPassword("");
    } catch (error: unknown) {
      const apiError = error as {
        response?: {
          data?: {
            error?: string;
          };
        };
      };

      console.log("Create User Error:", apiError.response?.data || error);

      setMessage(apiError.response?.data?.error || "User creation failed.");
    }
  };

  const resetPassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.post(
        "/users/reset-password/",
        { username: resetUsername, new_password: newPassword },
        { headers },
      );
      setMessage("Password reset successfully!");
      setResetUsername("");
      setNewPassword("");
    } catch {
      setMessage("Password reset failed.");
    }
  };

  const removeAccess = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await api.post(
        "/users/remove-access/",
        { username: removeUsername },
        { headers },
      );
      setMessage("User access removed successfully!");
      setRemoveUsername("");
    } catch {
      setMessage("Could not remove user access.");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h1>Admin User Management</h1>

      <h2>Create User</h2>
      <form onSubmit={createUser}>
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="TECHNICIAN">Technician</option>
          <option value="AUDITOR">Auditor</option>
        </select>
        <button type="submit">Create User</button>
      </form>

      <hr />

      <h2>Reset User Password</h2>
      <form onSubmit={resetPassword}>
        <input
          placeholder="Username"
          value={resetUsername}
          onChange={(e) => setResetUsername(e.target.value)}
          required
        />
        <input
          placeholder="New Password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <button type="submit">Reset Password</button>
      </form>

      <hr />

      <h2>Remove User Access</h2>
      <form onSubmit={removeAccess}>
        <input
          placeholder="Username"
          value={removeUsername}
          onChange={(e) => setRemoveUsername(e.target.value)}
          required
        />
        <button type="submit">Remove Access</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}

export default Admin;
