import React, { useState } from "react";
import Modal from "./Modal";
import { useNotification } from "../contexts/NotificationContext";

const initialEvents = [
  { id: 4, name: "Tech Fest", amount: 30000, budget: "2024–2025" }
];

export default function Events() {
  const [events, setEvents] = useState(initialEvents);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({ name: "", amount: "", budget: "" });
  const { notify } = useNotification();

  const addEvent = () => {
    setEvents([...events, { ...form, id: Date.now() }]);
    notify("Event created");
    setModal(false);
  };

  return (
    <div className="main-container">
      <div className="card">
        <h3>Events</h3>
        <button className="btn-primary" onClick={() => setModal(true)}>+ Create Event</button>
        <table style={{ width: "100%", marginTop: 18 }}>
          <thead>
            <tr style={{ background: "#eaf6fa" }}>
              <th>ID</th><th>Event Name</th><th>Allocated Amount</th><th>Budget</th>
            </tr>
          </thead>
          <tbody>
            {events.map(e =>
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.name}</td>
                <td className="income">₹{e.amount}</td>
                <td>{e.budget}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal open={modal} onClose={() => setModal(false)} title="Create Event">
        <input placeholder="Event Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Allocated Amount" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
        <input placeholder="Budget" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
        <button className="btn-primary" onClick={addEvent}>Create Event</button>
      </Modal>
    </div>
  );
}
