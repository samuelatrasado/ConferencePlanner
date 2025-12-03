import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import "./MealsSelection.css";

import { SelectionContext } from "./SelectionContext";
import ShowDetailsModal from "./ShowDetailsModal";

function MealsSelection() {
  const meals = [
    { name: "Breakfast", price: 50 },
    { name: "Lunch", price: 60 },
    { name: "High Tea", price: 25 },
    { name: "Dinner", price: 70 },
  ];

  const {
    mealSelections,
    setMealSelections,
    productSelections,
    addonSelections,
    totalCost,
  } = useContext(SelectionContext);

  const [numPeople, setNumPeople] = useState(
    mealSelections.length > 0 ? mealSelections[0].quantity : ""
  );
  const [selectedMeals, setSelectedMeals] = useState(
    mealSelections.map((m) => m.name)
  );
  const [showModal, setShowModal] = useState(false);


  useEffect(() => {
    const quantity = Number(numPeople) || 0;
    const updatedSelections = selectedMeals.map((mealName) => {
      const meal = meals.find((m) => m.name === mealName);
      return {
        name: meal.name,
        unitCost: meal.price,
        quantity,
        subtotal: meal.price * quantity,
      };
    });
    setMealSelections(updatedSelections);
  }, [selectedMeals, numPeople]);

  const pageTotal = selectedMeals.reduce((sum, mealName) => {
    const meal = meals.find((m) => m.name === mealName);
    const quantity = Number(numPeople) || 0;
    return sum + (meal ? meal.price * quantity : 0);
  }, 0);

  const allSelections = [
    ...productSelections,
    ...addonSelections,
    ...mealSelections,
  ];

  const handleCheckboxChange = (mealName) => {
    setSelectedMeals((prevSelected) =>
      prevSelected.includes(mealName)
        ? prevSelected.filter((name) => name !== mealName)
        : [...prevSelected, mealName]
    );
  };

  const handleNumChange = (e) => {
    const val = e.target.value;
    if (val === "" || /^\d+$/.test(val)) {
      setNumPeople(val);
    }
  };

  
  const handleNumBlur = () => {
    if (numPeople === "") setNumPeople(0);
  };

  return (
    <div className="meals-page">
      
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

      
      <h2 className="section-title meals-title">Meals Selection</h2>

      <div className="meals-container">
        
        <div className="people-input">
          <label>Number of People:</label>
          <input
            type="number"
            min="0"
            value={numPeople}
            onChange={handleNumChange}
            onBlur={handleNumBlur}
            
          />
        </div>
      
        <div className="meals-options">
          {meals.map((meal, index) => (
            <div key={index} className="meal-card">
              <label>
                <input
                  type="checkbox"
                  checked={selectedMeals.includes(meal.name)}
                  onChange={() => handleCheckboxChange(meal.name)}
                />
                {meal.name} – ${meal.price} per person
              </label>
            </div>
          ))}
        </div>

        <div className="total">
          <h3>Total Cost: ${pageTotal}</h3>
        </div>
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

export default MealsSelection;
