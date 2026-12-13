
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        axios.get("http://localhost:3000/profile", {
            withCredentials: true
        })
        .then(() => {
            setIsAuthenticated(true);
        })
        .catch(() => {
            setIsAuthenticated(false);
        });
    }, []);

    if (isAuthenticated === null) {
        return <h3>Checking Authentication...</h3>;
    }

    if (!isAuthenticated) {
       window.location.href = "http://localhost:5173/login";
        return null;
    }

    return children;
};

export default ProtectedRoute;