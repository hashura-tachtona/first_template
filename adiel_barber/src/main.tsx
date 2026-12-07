import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { business } from "../business/data";
import "./styles.css";

// Theme from data.ts (also inlined into index.html at build time to avoid a flash)
const root = document.documentElement.style;
root.setProperty("--bg", business.theme.bg);
root.setProperty("--accent", business.theme.accent);
root.setProperty("--text", business.theme.text);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
