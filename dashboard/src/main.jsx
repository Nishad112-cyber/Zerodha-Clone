import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";
import ProtectedRoute from "./components/ProtectedRoute";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
         path="/*"
          element={
        <ProtectedRoute>
            <Home />
        </ProtectedRoute>
    }
/>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);