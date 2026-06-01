

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChecklistProvider } from "./context/ChecklistContext";
import App from "./App";
import './styles/global.css'
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ChecklistProvider>
      <App />
    </ChecklistProvider>
  </StrictMode>
);