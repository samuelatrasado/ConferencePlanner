import React, { useContext } from "react";
import "./ShowDetailsModal.css";
import { SelectionContext } from "./SelectionContext";

const ShowDetailsModal = ({ isOpen, onClose, selections, totalCost }) => {
  const {
    setProductSelections,
    setAddonSelections,
    setMealSelections,
  } = useContext(SelectionContext);

  if (!isOpen) return null;

  const handleClear = () => {
    setProductSelections([]);
    setAddonSelections([]);
    setMealSelections([]);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <h2 className="modal-title">Total Cost for the Event</h2>
        <h1 className="modal-total">${totalCost.toLocaleString()}</h1>

        <table className="details-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit Cost</th>
              <th>Quantity</th>
              <th>Total Cost</th>
            </tr>
          </thead>
          <tbody>
            {selections.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>
                  No selections yet.
                </td>
              </tr>
            ) : (
              selections.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>${item.unitCost}</td>
                  <td>{item.quantity}</td>
                  <td>${item.subtotal}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="modal-buttons">
          <button className="close-btn" onClick={onClose}>
            Close
          </button>
          <button className="clear-btn" onClick={handleClear}>
            Clear All
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShowDetailsModal;
