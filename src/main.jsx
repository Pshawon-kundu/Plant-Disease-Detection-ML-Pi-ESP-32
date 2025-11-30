/**
 * Plant Sense - Smart Plant Care Management Application
 * Main entry point for the React application
 *
 * @author Plant Sense Team
 * @version 1.0.0
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./Routes/Routes";

// Initialize React root and render the application
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div className="primary-font-roboto">
      <RouterProvider router={router} />
    </div>
  </StrictMode>
);
