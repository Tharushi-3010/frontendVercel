import React, { useState } from "react";
import Modal from "./Modal";
import { useNotification } from "../contexts/NotificationContext";

const initialDeadlines = [
  { id: 1, title: "IEEE Grant", due: "2025-12-15", createdBy: "admin" },
  { id: 2, title: "Dept. Funding", due: "2026-01-05", createdBy: "admin" }
];

export default function Deadlines() {
  const [deadlines, setDeadlines] = useState(initialDeadlines);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ title: "", desc: "", due: "" });
  const { notify } = useNotification();

  const addDeadline = () => {
    setDeadlines([...deadlines, { ...form, id: Date.now(), createdBy: "admin" }]);
    notify("Deadline created");
    setModal(false);
  };

  return (
    <div className="main-container">
      <div className="card">
        <h3>Deadlines</h3>
        <button className="btn-primary" onClick={() => setModal(true)}>+ Create Deadline</button>
        <table style={{ width: "100%", marginTop: 18 }}>
          <thead>
            <tr style={{ background: "#eaf6fa" }}>
              <th>ID</th><th>Title</th><th>Due Date</th><th>Created By</th>
            </tr>
          </thead>
          <tbody>
            {deadlines.map(dl =>
              <tr key={dl.id}>
                <td>{dl.id}</td>
                <td>{dl.title}</td>
                <td>{dl.due}</td>
                <td>{dl.createdBy}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Create Deadline">
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <textarea placeholder="Description" value={form.desc} onChange={e => setForm({ ...form, desc: e.target.value })} />
        <input type="date" value={form.due} onChange={e => setForm({ ...form, due: e.target.value })} />
        <button className="btn-primary" onClick={addDeadline}>Create Deadline</button>
      </Modal>
    </div>
  );
}

