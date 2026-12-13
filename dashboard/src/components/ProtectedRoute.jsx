
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);

    useEffect(() => {
        axios.get("https://zerodha-clone-3-si1w.onrender.com/profile", {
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
       window.location.href = "https://zerodha-clone-5-jddr.onrender.com/login";
        return null;
    }

    return children;
};

export default ProtectedRoute;