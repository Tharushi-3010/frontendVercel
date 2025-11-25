import React from "react";

export default function Dashboard() {
  // Demo data — replace with your backend/API when ready!
  const monthly = {
    income: 205450,
    expense: 5,
    expensesList: [
      { label: "Rent", value: 70000, color: "#E05850", percent: 30 },
      { label: "Groocies", value: 150000, color: "#60B79B", percent: 70 }
    ],
    entertainment: [
      { label: "Rent", percent: 20, color: "#E05850" },
      { label: "Entertainment", percent: 80, color: "#C4521C4" }
    ],
    categories: [
      { label: "Rent", color: "#C4521C4", percent: 40 },
      { label: "Groocies", color: "#60B79B", percent: 60 }
    ]
  };

  return (
    <div className="main-container">
      {/* Simulate palette blocks and $ values at top */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 22 }}>
        <button className="btn-primary" style={{ marginRight: 10, fontWeight: 'bold' }}>#60B79B12</button>
        <button className="btn-accent" style={{ fontWeight: 'bold' }}>#E05850</button>
        <span className="icon-yellow" style={{ marginLeft: 14, marginRight: 12, fontSize:22 }}>🔔</span>
        <span style={{ marginRight: 12, fontSize: 22, color: "#FFD700" }}>⬢</span>
        <span style={{ fontWeight: "bold", fontSize: 22 }}> $33333 </span>
      </div>

      {/* Monthly Overview Card */}
      <div className="card">
        <h3>Monthly Overview</h3>
        <div className="monthly-overview">
          <div>
            <span className="text-label">Total income</span><br />
            <span className="income">${monthly.income}</span>
          </div>
          <div style={{ textAlign: "right" }}>
            <span className="text-label">Expense</span><br />
            <span className="expense">${monthly.expense}</span>
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#a2a2a2", fontSize: "15px", marginTop: 8 }}>
          <span>Getal incem auget toad</span>
          <span style={{ color: "#E14AF51" }}>Uedrat adge on from</span>
        </div>
      </div>

      {/* Budget Categories Card Example */}
      <div className="card">
        <h3>Budget Categories</h3>
        <div className="categories-list">
          {/* Rent */}
          <div className="category-bar" style={{ marginBottom: "13px" }}>
            <span className="category-label">Rent</span>
            <div className="progress-bar" style={{ marginRight: 10 }}>
              <div className="progress-fill-red" style={{ width: "30%" }}></div>
            </div>
            <span style={{ marginLeft: 5, color: "#C4521C4" }}>#C4521C4</span>
          </div>
          {/* Groocies */}
          <div className="category-bar">
            <span className="category-label">Groocies</span>
            <div className="progress-bar" style={{ marginRight: 10 }}>
              <div className="progress-fill-blue" style={{ width: "70%" }}></div>
            </div>
            <button className="add-btn" title="Add">+</button>
          </div>
        </div>
      </div>

      {/* Entertainment Category Card */}
      <div className="card">
        <h3>Budget Categories</h3>
        <div className="categories-list">
          {/* Rent */}
          <div className="category-bar" style={{ marginBottom: "13px" }}>
            <span className="category-label">Rent</span>
            <div className="progress-bar" style={{ marginRight: 10 }}>
              <div className="progress-fill-red" style={{ width: "20%" }}></div>
            </div>
            <span style={{ marginLeft: 5, color: "#C4521C4" }}>#C4521C44</span>
          </div>
          {/* Entertainment */}
          <div className="category-bar">
            <span className="category-label">Entertainment</span>
            <div className="progress-bar" style={{ marginRight: 10 }}>
              <div className="progress-fill-red" style={{ width: "60%" }}></div>
            </div>
            <span style={{ marginLeft: 5, color: "#C4521C4" }}>#C4521C44</span>
          </div>
        </div>
      </div>

      {/* Add Transaction Card */}
      <div className="card">
        <h3>Addet Transaction</h3>
        <div className="categories-list">
          {/* Example Transaction Row */}
          <div className="category-bar" style={{ marginBottom: 9 }}>
            <span className="category-label">Rent</span>
            <div className="progress-bar" style={{ marginRight: 10 }}>
              <div className="progress-fill-red" style={{ width: "15%" }}></div>
            </div>
            <span className="icon-yellow" style={{ fontSize: 20, marginLeft: 4 }}>📍</span>
          </div>
        </div>
      </div>
    </div>
  );
}
