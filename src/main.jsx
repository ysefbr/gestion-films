import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { FilmsProvider } from "./context/FilmsContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <FilmsProvider>
        <App />
      </FilmsProvider>
    </BrowserRouter>
  </StrictMode>
);
