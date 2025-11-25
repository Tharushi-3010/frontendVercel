import React, { useState, useContext } from "react";
import Modal from "./Modal";
import { AuthContext } from "../contexts/AuthContext";
import { useNotification } from "../contexts/NotificationContext";

const initialTxns = [
  { id: 10, type: "INCOME", category: "sponsor", amount: 20000, status: "CONFIRMED", event: "", timestamp: 1713450000, createdBy: "johnny" },
  { id: 12, type: "EXPENSE", category: "event-cost", amount: 5000, status: "CONFIRMED", event: "TechFest", timestamp: 1713500000, createdBy: "admin" },
];

export default function Transactions() {
  const { user } = useContext(AuthContext);
  const [txns, setTxns] = useState(initialTxns);
  const [modal, setModal] = useState(false);
  const { notify } = useNotification();
  const [form, setForm] = useState({
    type: "INCOME", category: "", amount: "", status: "CONFIRMED", event: "", notes: ""
  });

  const addTxn = () => {
    setTxns([
      ...txns,
      { ...form, id: Date.now(), timestamp: Math.floor(Date.now() / 1000), createdBy: user.username }
    ]);
    notify("Transaction added");
    setModal(false);
  };

  const unixToDate = (ts) => new Date(ts * 1000).toLocaleString();

  return (
    <div className="main-container">
      <div className="card">
        <h3>Transactions</h3>
        <button className="btn-primary" onClick={() => setModal(true)}>+ Add Transaction</button>
        <table style={{ width: "100%", marginTop: 18 }}>
          <thead>
            <tr style={{ background: "#eaf6fa" }}>
              <th>ID</th><th>Type</th><th>Category</th><th>Amount</th><th>Status</th>
              <th>Event</th><th>Timestamp</th><th>Created By</th>
            </tr>
          </thead>
          <tbody>
            {txns.map(t => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.type}</td>
                <td>{t.category}</td>
                <td className={t.type === "INCOME" ? "income" : "expense"}>{t.amount}</td>
                <td>{t.status}</td>
                <td>{t.event || "-"}</td>
                <td>{unixToDate(t.timestamp)}</td>
                <td>{t.createdBy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Add Transaction">
        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
          <option value="INCOME">Income</option>
          <option value="EXPENSE">Expense</option>
        </select>
        <input placeholder="Category" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} />
        <input placeholder="Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
          <option>CONFIRMED</option>
          <option>PLANNED</option>
          <option>RECURRING</option>
        </select>
        <input placeholder="Linked Event (optional)" value={form.event} onChange={e => setForm({ ...form, event: e.target.value })} />
        <input placeholder="Notes (optional)" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button className="btn-primary" onClick={addTxn}>Add Transaction</button>
      </Modal>
    </div>
  );
}

