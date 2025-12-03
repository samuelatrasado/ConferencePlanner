import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import ConferencePlanner from "./components/ConferencePlanner";
import ProductSelection from "./components/ProductSelection";
import AddOnsSelection from "./components/AddOnsSelection";
import MealsSelection from "./components/MealsSelection";


import { SelectionProvider } from "./components/SelectionContext";

function App() {
  return (
    <SelectionProvider>
      <Router>
        <Routes>
          
          <Route path="/" element={<ConferencePlanner />} />

          
          <Route path="/product-selection" element={<ProductSelection />} />

          
          <Route path="/addons" element={<AddOnsSelection />} />

          
          <Route path="/meals" element={<MealsSelection />} />
        </Routes>
      </Router>
    </SelectionProvider>
  );
}

export default App;
