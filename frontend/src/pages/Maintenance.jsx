// frontend/src/pages/Maintenance.jsx
import React from "react";

/**
 * Minimal maintenance page. Only accessible to admin logically but routing/permission hiding
 * should be done in the Layout or route-level in App.jsx. This page is a placeholder UI
 * with quick links to common admin tasks (seed data, clear demo, etc).
 */

export default function Maintenance() {
  // role check can be added here if you want to hide actions from non-admins
  const role = localStorage.getItem("role") || "user";

  return (
    <div>
      <h3>Maintenance</h3>
      <p>
        This page is intended for admin tasks (seed data, create reports, backup, restore).
        In the starter app, run server-side seed endpoints or use DB tools.
      </p>

      {role !== "admin" && <div style={{ color: "red" }}>You are not an admin. Maintenance actions are restricted.</div>}

      <div style={{ marginTop: 12 }}>
        <ul>
          <li>Seed default users: POST <code>/api/auth/seed</code> (use a REST client)</li>
          <li>Manage database backups from server (not available in frontend)</li>
          <li>
            Quick links:
            <ul>
              <li>
                <a href="/add-book">Add Book</a>
              </li>
              <li>
                <a href="/reports">View Reports</a>
              </li>
              <li>
                <a href="/user-management">User Management</a>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}
