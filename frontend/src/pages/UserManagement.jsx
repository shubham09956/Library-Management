import React, { useState } from "react";
import api from "../api/api";

const UserManagement = () => {
  const [mode, setMode] = useState("new"); // default new user

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "user",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!form.username) {
      setError("Name is mandatory.");
      return;
    }

    if (mode === "new" && !form.password) {
      setError("Password is required for new user.");
      return;
    }

    setError("");

    try {
      if (mode === "new") {
        await api.post("/auth/register", form);
        alert("User created.");
      } else {
        await api.put(`/auth/user/${form.username}`, form);
        alert("User updated.");
      }
    } catch {
      setError("Failed to process request.");
    }
  };

  return (
    <div>
      <h2>User Management</h2>

      <label>
        <input
          type="radio"
          checked={mode === "new"}
          onChange={() => setMode("new")}
        />
        New User
      </label>

      <label>
        <input
          type="radio"
          checked={mode === "existing"}
          onChange={() => setMode("existing")}
        />
        Existing User
      </label>

      <input
        type="text"
        name="username"
        placeholder="User Name"
        value={form.username}
        onChange={handleChange}
      />

      {mode === "new" && (
        <input
          type="password"
          name="password"
          placeholder="Password (hidden)"
          value={form.password}
          onChange={handleChange}
        />
      )}

      <select name="role" value={form.role} onChange={handleChange}>
        <option value="admin">Admin</option>
        <option value="user">User</option>
      </select>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleSubmit}>
        {mode === "new" ? "Create User" : "Update User"}
      </button>
    </div>
  );
};

export default UserManagement;
