import React, { useState, useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import "./ProductSelection.css";

import conferenceImg from "../image/conference.webp";
import auditoriumImg from "../image/auditorium.jpg";
import presentationImg from "../image/presentation.jpg";
import largeMeetingImg from "../image/largeMeeting.jpg";
import smallMeetingImg from "../image/smallMeeting.jpeg";

import { SelectionContext } from "./SelectionContext";
import ShowDetailsModal from "./ShowDetailsModal";

function ProductSelection() {
  const rooms = [
    { name: "Conference Room (Capacity:15)", price: 1500, image: conferenceImg, capacity: 15 },
    { name: "Auditorium Hall (Capacity:200)", price: 5500, image: auditoriumImg, capacity: 200 },
    { name: "Presentation Room (Capacity:50)", price: 3500, image: presentationImg, capacity: 50 },
    { name: "Large Meeting Room (Capacity:10)", price: 1000, image: largeMeetingImg, capacity: 10 },
    { name: "Small Meeting Room (Capacity:5)", price: 800, image: smallMeetingImg, capacity: 5 },
  ];

  const { productSelections, setProductSelections, addonSelections, mealSelections, totalCost } =
    useContext(SelectionContext);

  const [quantities, setQuantities] = useState(
    rooms.map(room => productSelections.find(sel => sel.name === room.name)?.quantity || 0)
  );
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const updatedSelections = rooms
      .map((room, i) => ({
        name: room.name,
        unitCost: room.price,
        quantity: quantities[i],
        subtotal: quantities[i] * room.price,
      }))
      .filter(item => item.quantity > 0);

    setProductSelections(updatedSelections);
  }, [quantities]);

  const pageTotal = quantities.reduce((sum, qty, i) => sum + qty * rooms[i].price, 0);
  const allSelections = [...productSelections, ...addonSelections, ...mealSelections];

  return (
    <div className="product-page">
      <nav className="navbar">
        <h2 className="logo">Conference Expense Planner</h2>
        <div className="nav-links">
          <Link to="/product-selection">Venue</Link>
          <Link to="/addons">Add-ons</Link>
          <Link to="/meals">Meals</Link>
        </div>
        <button className="details-btn" onClick={() => setShowModal(true)}>Show Details</button>
      </nav>

      <section id="venue" className="section">
        <h2 className="section-title">Venue Room Selection</h2>
        <div className="room-container">
          {rooms.map((room, i) => (
            <div key={i} className="room-card">
              <img src={room.image} alt={room.name} className="room-image" />
              <h3>{room.name}</h3>
              <p>${room.price}</p>
              <div className="counter">
                <button
                  onClick={() =>
                    setQuantities(prev =>
                      prev.map((q, idx) => (idx === i ? (q > 0 ? q - 1 : 0) : q))
                    )
                  }
                >
                  -
                </button>

                <span>{quantities[i]}</span>

                <button
                  onClick={() =>
                    setQuantities(prev =>
                      prev.map((q, idx) =>
                        idx === i ? (q < room.capacity ? q + 1 : q) : q
                      )
                    )
                  }
                  disabled={quantities[i] >= room.capacity}
                >
                  +
                </button>
              </div>

              {quantities[i] >= room.capacity && (
                <p className="capacity-warning">Reached maximum capacity!</p>
              )}
            </div>
          ))}
        </div>

        <div className="total">
          <h3>Total Cost: ${pageTotal}</h3>
        </div>
      </section>

      <ShowDetailsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        selections={allSelections}
        totalCost={totalCost}
      />
    </div>
  );
}

export default ProductSelection;
