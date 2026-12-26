import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import { App } from "./app";
import { AnchorRouter } from "./lib/anchor-router";
import "./styles.css";

const Router = import.meta.env.MODE === "preview" ? AnchorRouter : BrowserRouter;
const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>
);

// Built pages already contain their HTML. The dev server and the one-file preview do not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
