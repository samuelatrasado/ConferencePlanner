import React, { createContext, useState } from "react";

export const SelectionContext = createContext();

export const SelectionProvider = ({ children }) => {
  const [productSelections, setProductSelections] = useState([]);
  const [addonSelections, setAddonSelections] = useState([]);
  const [mealSelections, setMealSelections] = useState([]);

  const totalCost =
    [...productSelections, ...addonSelections, ...mealSelections].reduce(
      (sum, item) => sum + (item.subtotal || 0),
      0
    );

  return (
    <SelectionContext.Provider
      value={{
        productSelections,
        addonSelections,
        mealSelections,
        setProductSelections,
        setAddonSelections,
        setMealSelections,
        totalCost,
      }}
    >
      {children}
    </SelectionContext.Provider>
  );
};
