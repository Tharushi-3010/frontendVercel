import React from "react";
export default function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{title}</h3>
        <div>{children}</div>
        <button className="close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
