import React, { useState } from "react";
import Modal from "./Modal";
import { useNotification } from "../contexts/NotificationContext";

const initialBudgets = [
  { id: 3, name: "General Budget", year: "2024–2025", amount: 120000 }
];

export default function Budgets() {
  const [budgets, setBudgets] = useState(initialBudgets);
  const [modal, setModal] = useState(false);
  const { notify } = useNotification();
  const [form, setForm] = useState({ name: "", year: "", amount: "" });

  const addBudget = () => {
    setBudgets([...budgets, { ...form, id: Date.now() }]);
    notify("Budget created");
    setModal(false);
  };

  return (
    <div className="main-container">
      <div className="card">
        <h3>Budgets</h3>
        <button className="btn-primary" onClick={() => setModal(true)}>+ Create Budget</button>
        <table style={{ width: "100%", marginTop: 18 }}>
          <thead>
            <tr style={{ background: "#eaf6fa" }}>
              <th>ID</th>
              <th>Name</th>
              <th>Academic Year</th>
              <th>Initial Amount</th>
            </tr>
          </thead>
          <tbody>
            {budgets.map(b => (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.name}</td>
                <td>{b.year}</td>
                <td className="income">₹{b.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Create Budget">
        <input placeholder="Budget Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Academic Year" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
        <input placeholder="Initial Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <button className="btn-primary" onClick={addBudget}>Create Budget</button>
      </Modal>
    </div>
  );
}


