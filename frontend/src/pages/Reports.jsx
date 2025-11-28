// frontend/src/pages/Reports.jsx
import React, { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

/**
 * Loads books and memberships (and attempts to load issues if API exposes them).
 * Displays simple tables and links to edit/update where appropriate.
 */

export default function Reports() {
  const [books, setBooks] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [issues, setIssues] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      setError("");
      try {
        const [bRes, mRes] = await Promise.all([API.get("/books"), API.get("/memberships").catch(() => ({ data: [] }))]);
        setBooks(bRes.data || []);
        setMemberships(mRes.data || []);
        // attempt to fetch issues if route exists
        try {
          const iRes = await API.get("/transactions/issues");
          setIssues(iRes.data || []);
        } catch {
          // ignore - route may not be present in starter backend
        }
      } catch (err) {
        setError(err.response?.data?.error || "Failed to load reports");
      }
    }
    load();
  }, []);

  return (
    <div>
      <h3>Reports</h3>
      {error && <div style={{ color: "red" }}>{error}</div>}

      <section style={{ marginTop: 12 }}>
        <h4>Books</h4>
        <div style={{ marginBottom: 8 }}>
          <Link to="/add-book">Add Book</Link>
        </div>
        <table border="1" cellPadding="6" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Type</th>
              <th>Serial</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.length === 0 ? (
              <tr>
                <td colSpan="6">No books found</td>
              </tr>
            ) : (
              books.map((b) => (
                <tr key={b._id || b.serial_no}>
                  <td>{b.title}</td>
                  <td>{b.author}</td>
                  <td>{b.type}</td>
                  <td>{b.serial_no}</td>
                  <td>{b.available ? "Yes" : "No"}</td>
                  <td>
                    {/* link to update; route expects id param */}
                    <Link to={`/update-book/${b._id || b.id || b.serial_no}`}>Update</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 18 }}>
        <h4>Memberships</h4>
        <div style={{ marginBottom: 8 }}>
          <Link to="/add-membership">Add Membership</Link>
        </div>
        <table border="1" cellPadding="6" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Membership No</th>
              <th>Name</th>
              <th>Start</th>
              <th>Expiry</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {memberships.length === 0 ? (
              <tr>
                <td colSpan="6">No memberships found</td>
              </tr>
            ) : (
              memberships.map((m) => (
                <tr key={m._id || m.membership_no}>
                  <td>{m.membership_no}</td>
                  <td>{m.name}</td>
                  <td>{m.start_date ? new Date(m.start_date).toLocaleDateString() : "-"}</td>
                  <td>{m.expiry_date ? new Date(m.expiry_date).toLocaleDateString() : "-"}</td>
                  <td>{m.status || "active"}</td>
                  <td>
                    <Link to={`/update-membership/${m.membership_no}`}>Update</Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </section>

      <section style={{ marginTop: 18 }}>
        <h4>Issued / Transactions</h4>
        {issues.length === 0 ? (
          <div>No issue records (or API not exposed)</div>
        ) : (
          <table border="1" cellPadding="6">
            <thead>
              <tr>
                <th>Serial</th>
                <th>Member</th>
                <th>Issue Date</th>
                <th>Return Date</th>
                <th>Returned</th>
                <th>Fine</th>
              </tr>
            </thead>
            <tbody>
              {issues.map((it) => (
                <tr key={it._id}>
                  <td>{it.serial_no}</td>
                  <td>{it.membership_no}</td>
                  <td>{it.issue_date ? new Date(it.issue_date).toLocaleDateString() : "-"}</td>
                  <td>{it.return_date ? new Date(it.return_date).toLocaleDateString() : "-"}</td>
                  <td>{it.returned ? "Yes" : "No"}</td>
                  <td>{it.fine_amount || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
