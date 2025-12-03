import React from "react";
import { useNavigate } from "react-router-dom";
import "./ConferencePlanner.css";

function ConferencePlanner() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <div className="overlay">
        <div className="content">
          <div className="left">
            <h1 className="title">Conference Expense Planner</h1>
            <p className="tagline">Plan your next major event with us!</p>
            <button className="btn" onClick={() => navigate("/product-selection")}>
              Get Started
            </button>
          </div>

          <div className="right">
            <p>
              Welcome to <strong>BudgetEase Solutions</strong>, your trusted partner in simplifying
              budget management and financial solutions. At BudgetEase, we understand the importance
              of effective budget planning and strive to provide intuitive, user-friendly solutions
              to meet the diverse needs of our clients.
            </p>

            <p>
              With a commitment to efficiency and innovation, we empower individuals and businesses
              to take control of their finances and achieve their goals with ease.
            </p>

            <p>
              At <strong>BudgetEase Solutions</strong>, our mission is to make budgeting effortless and
              accessible for everyone. Whether you're a small business owner, a busy professional, or
              an individual looking to manage your personal finances, we offer tailored solutions to
              streamline your budgeting process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConferencePlanner;
