import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import "./AddOnsSelection.css";

import speakerImg from "../image/speaker.jpg";
import microphoneImg from "../image/microphone.jpg";
import whiteboardImg from "../image/whiteboard.png";
import projectorImg from "../image/projector.webp";
import signageImg from "../image/signage.jpg";

import { SelectionContext } from "./SelectionContext";
import ShowDetailsModal from "./ShowDetailsModal";

function AddOnsSelection() {
  const addOns = [
    { name: "Projectors", price: 200, image: projectorImg },
    { name: "Speakers", price: 35, image: speakerImg },
    { name: "Microphones", price: 45, image: microphoneImg },
    { name: "Whiteboards", price: 80, image: whiteboardImg },
    { name: "Signage", price: 80, image: signageImg },
  ];

  const {
    addonSelections,
    setAddonSelections,
    productSelections,
    mealSelections,
    totalCost,
  } = useContext(SelectionContext);

  const [quantities, setQuantities] = useState(
    addOns.map(
      (item) =>
        addonSelections.find((sel) => sel.name === item.name)?.quantity || 0
    )
  );
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const updatedSelections = addOns
      .map((item, i) => ({
        name: item.name,
        unitCost: item.price,
        quantity: quantities[i],
        subtotal: quantities[i] * item.price,
      }))
      .filter((item) => item.quantity > 0);

    setAddonSelections(updatedSelections);
  }, [quantities]);

  const pageTotal = quantities.reduce(
    (sum, qty, i) => sum + qty * addOns[i].price,
    0
  );

  const allSelections = [
    ...productSelections,
    ...addonSelections,
    ...mealSelections,
  ];

  return (
    <div className="addons-page">
      <nav className="navbar">
        <h2 className="logo">Conference Expense Planner</h2>
        <div className="nav-links">
          <Link to="/product-selection">Venue</Link>
          <Link to="/addons">Add-ons</Link>
          <Link to="/meals">Meals</Link>
        </div>
        <button className="details-btn" onClick={() => setShowModal(true)}>
          Show Details
        </button>
      </nav>

      <h2 className="section-title">Add-ons Selection</h2>

      <div className="addons-container">
        {addOns.map((item, i) => (
          <div key={i} className="addon-card">
            <img src={item.image} alt={item.name} className="addon-image" />
            <h3>{item.name}</h3>
            <p>${item.price}</p>

            <div className="counter">
              <button
                onClick={() =>
                  setQuantities((prev) =>
                    prev.map((q, idx) => (idx === i ? (q > 0 ? q - 1 : 0) : q))
                  )
                }
              >
                -
              </button>

              <span>{quantities[i]}</span>

              <button
                onClick={() =>
                  setQuantities((prev) =>
                    prev.map((q, idx) => (idx === i ? q + 1 : q))
                  )
                }
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="total">
        <h3>Total Cost: ${pageTotal}</h3>
      </div>

      <ShowDetailsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selections={allSelections}
        totalCost={totalCost}
      />
    </div>
  );
}

export default AddOnsSelection;
