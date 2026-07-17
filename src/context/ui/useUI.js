// src/context/ui/useUI.js

import { useContext } from "react";

import { UIContext } from "./UIContext.jsx";

function useUI() {
  const context = useContext(UIContext);

  if (!context) {
    throw new Error(
      "useUI must be used inside UIProvider.",
    );
  }

  return context;
}

export default useUI;