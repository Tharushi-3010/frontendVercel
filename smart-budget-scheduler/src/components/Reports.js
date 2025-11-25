import React from "react";
export default function Reports() {
  return (
    <div className="main-container">
      <div className="card">
        <h3>Export Reports</h3>
        <p>Export Reports for Budget: <span className="income">2024–2025</span></p>
        <button className="btn-primary">Download CSV</button>
        <button className="btn-accent" style={{ marginLeft: 10 }}>Download PDF</button>
        {/* Connect these to API endpoints for real download */}
      </div>
    </div>
  );
}
