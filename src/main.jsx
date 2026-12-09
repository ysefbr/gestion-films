import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FilmsProvider } from "./context/FilmsContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <FilmsProvider>
      <App />
    </FilmsProvider>
  </StrictMode>
);