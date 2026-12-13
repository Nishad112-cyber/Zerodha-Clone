
import React, { useState } from "react";
import axios from "axios";


function Login() {
    

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
             await axios.post(
                "https://zerodha-clone-3-si1w.onrender.com/login",
                formData,
                { withCredentials: true }
            );

            
            window.location.href = "https://zerodha-clone-6-0ivl.onrender.com";

        }  catch (err) {
    console.log("Login Error:", err);
    console.log("Response:", JSON.stringify(err.response?.data, null, 2));
    console.log("Status:", err.response?.status);

    alert(
        err.response?.data?.message ||
        err.message ||
        "Login failed"
    );
}
        
    };

    return (
        <div className="container mt-5" style={{ maxWidth: "450px" }}>
            <h2 className="text-center mb-4">Login to Your Account</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    name="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" className="btn btn-primary w-100">
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;
