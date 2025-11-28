import React, { useState } from "react";
import api from "../api/api";

const UpdateMembership = () => {
  const [membershipNo, setMembershipNo] = useState("");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    validity: "",
  });

  const [extend, setExtend] = useState("6"); // default 6-month extension
  const [error, setError] = useState("");

  const fetchMembership = async () => {
    if (!membershipNo) {
      setError("Membership number is mandatory.");
      return;
    }
    setError("");

    try {
      const res = await api.get(`/memberships/${membershipNo}`);
      setForm(res.data);
    } catch {
      setError("Membership not found.");
    }
  };

  const handleSubmit = async () => {
    if (!membershipNo) {
      setError("Membership number required.");
      return;
    }

    setError("");

    try {
      await api.put(`/memberships/${membershipNo}`, { extend });
      alert("Membership updated.");
    } catch {
      setError("Failed to update.");
    }
  };

  return (
    <div>
      <h2>Update Membership</h2>

      <input
        type="text"
        placeholder="Membership No"
        value={membershipNo}
        onChange={(e) => setMembershipNo(e.target.value)}
      />
      <button onClick={fetchMembership}>Fetch</button>

      <input type="text" value={form.name} disabled />
      <input type="text" value={form.phone} disabled />
      <input type="text" value={form.validity} disabled />

      <h4>Extend Membership:</h4>
      <label>
        <input
          type="radio"
          checked={extend === "6"}
          onChange={() => setExtend("6")}
        />
        6 Months
      </label>

      <label>
        <input
          type="radio"
          checked={extend === "12"}
          onChange={() => setExtend("12")}
        />
        1 Year
      </label>

      <label>
        <input
          type="radio"
          checked={extend === "24"}
          onChange={() => setExtend("24")}
        />
        2 Years
      </label>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleSubmit}>Update</button>
    </div>
  );
};

export default UpdateMembership;
