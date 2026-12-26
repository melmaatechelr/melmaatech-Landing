import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

const root = document.getElementById("root");
if (!root) throw new Error("Root element not found");

const app = <BrowserRouter><App /></BrowserRouter>;
// An interest query replaces the static project form with a program-specific form.
const hasInterest = location.pathname === "/contact" && new URLSearchParams(location.search).has("interest");
if (root.dataset.page === location.pathname && !hasInterest) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
