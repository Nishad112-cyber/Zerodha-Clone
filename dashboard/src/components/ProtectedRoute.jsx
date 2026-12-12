
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem("token");

    if (!token) {
    window.location.href = "http://localhost:5174/login";
    return null;
}

    return children;
};

export default ProtectedRoute;
