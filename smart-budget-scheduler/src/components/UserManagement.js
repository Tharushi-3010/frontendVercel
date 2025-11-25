import React, { useState } from "react";
import Modal from "./Modal";
import { useNotification } from "../contexts/NotificationContext";

const initialUsers = [
  { id: 1, name: "Main Admin", username: "admin", role: "ADMIN", status: "ACTIVE" },
  { id: 7, name: "John Treasurer", username: "johnny", role: "TREASURER", status: "ACTIVE" },
  { id: 8, name: "Aishwarya", username: "aishu", role: "MEMBER", status: "ACTIVE" },
];

export default function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [modal, setModal] = useState(null);
  const [selected, setSelected] = useState(null);
  const { notify } = useNotification();

  const openCreate = () => setModal("create");
  const openBulkUpload = () => setModal("bulk");
  const closeModal = () => { setModal(null); setSelected(null); };

  const [newUser, setNewUser] = useState({
    name: "", email: "", phone: "", username: "", password: "", role: "MEMBER"
  });
  const [bulkText, setBulkText] = useState("");

  const handleCreate = () => {
    setUsers([...users, { ...newUser, id: Date.now(), status: "ACTIVE" }]);
    notify("User created");
    closeModal();
  };

  const handleBulkUpload = () => {
    try {
      const { users: usersArr } = JSON.parse(bulkText);
      setUsers([...users, ...usersArr.map((u, i) => ({ ...u, id: Date.now() + i, status: "ACTIVE" }))]);
      notify("Users uploaded");
    } catch {
      notify("Invalid bulk JSON");
    }
    closeModal();
  };

  const handleDisable = (idx) => {
    const copy = [...users];
    copy[idx].status = "DISABLED";
    setUsers(copy);
    notify("User disabled");
  };

  return (
    <div className="main-container">
      <div className="card">
        <h3>User Management</h3>
        <button className="btn-primary" onClick={openCreate} style={{ marginRight: 10 }}>+ Create User</button>
        <button className="btn-accent" onClick={openBulkUpload}>+ Bulk Upload Users</button>
        <table style={{ width: "100%", marginTop: 18 }}>
          <thead>
            <tr style={{ background: "#eaf6fa" }}>
              <th>ID</th>
              <th>Name</th>
              <th>Username</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) =>
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.username}</td>
                <td>{u.role}</td>
                <td>{u.status}</td>
                <td>
                  {u.role !== "ADMIN" && (
                    <>
                      <button className="btn-primary" style={{ fontSize: "13px" }} onClick={() => setSelected(i)}>Edit Role</button>
                      <button className="btn-accent" style={{ fontSize: "13px", marginLeft: 7 }} onClick={() => handleDisable(i)}>Disable</button>
                    </>
                  )}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal open={modal === "create"} onClose={closeModal} title="Create User">
        <input placeholder="Full Name" value={newUser.name} onChange={e => setNewUser({ ...newUser, name: e.target.value })} />
        <input placeholder="Email" value={newUser.email} onChange={e => setNewUser({ ...newUser, email: e.target.value })} />
        <input placeholder="Phone" value={newUser.phone} onChange={e => setNewUser({ ...newUser, phone: e.target.value })} />
        <input placeholder="Username" value={newUser.username} onChange={e => setNewUser({ ...newUser, username: e.target.value })} />
        <input placeholder="Password" type="password" value={newUser.password} onChange={e => setNewUser({ ...newUser, password: e.target.value })} />
        <select value={newUser.role} onChange={e => setNewUser({ ...newUser, role: e.target.value })}>
          <option>MEMBER</option>
          <option>TREASURER</option>
        </select>
        <button className="btn-primary" onClick={handleCreate}>Create</button>
      </Modal>

      <Modal open={modal === "bulk"} onClose={closeModal} title="Bulk Upload Users">
        <textarea rows={6} value={bulkText} onChange={e => setBulkText(e.target.value)} placeholder='Paste: { "users": [ ... ] }' />
        <button className="btn-primary" onClick={handleBulkUpload}>Upload</button>
      </Modal>

      {selected !== null && (
        <Modal open={selected !== null} onClose={closeModal} title="Edit User Role">
          <select value={users[selected].role} onChange={e => {
            const copy = [...users];
            copy[selected].role = e.target.value;
            setUsers(copy);
          }}>
            <option>MEMBER</option>
            <option>TREASURER</option>
          </select>
          <button className="btn-primary" onClick={closeModal}>Save</button>
        </Modal>
      )}
    </div>
  );
}

