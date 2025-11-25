import React, { useState, useEffect } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Students from "./pages/Students";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/SignUp";
import RegisterStudent from "./pages/RegisterStudent";
import Subjects from "./pages/Subjects";
import CGPA from "./pages/CGPA";
import "./pages/Global.css";

const App = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isLoggedIn, setIsLoggedIn] = useState(
      localStorage.getItem("isLoggedIn") === "true"
    );
    useEffect(() => {
        const loggedIn = localStorage.getItem("isLoggedIn") === "true";
        setIsLoggedIn(loggedIn); 
        if (!loggedIn && location.pathname !== "/login" && location.pathname !== "/signup") {
            navigate("/login", { replace: true });
        }
        else if (loggedIn && (location.pathname === "/login" || location.pathname === "/signup")) {
            navigate("/home", { replace: true });
        }
    }, [location.pathname, navigate]);


    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("adminToken"); 
        setIsLoggedIn(false);
        navigate("/login", { replace: true });
    };

    return (
        <div className="app-container">
            {isLoggedIn && <Navbar onLogout={handleLogout} />}

            <main className="main-content">
                <Routes>
                    <Route
                        path="/"
                        element={
                            isLoggedIn ? (
                                <Navigate to="/home" replace />
                            ) : (
                                <Navigate to="/login" replace />
                            )
                        }
                    />
                    <Route path="/login" element={<Login />} /> 
                    <Route path="/signup" element={<Signup />} />
                    {isLoggedIn ? (
                        <>
                            <Route path="/home" element={<Home />} />
                            <Route path="/register" element={<RegisterStudent />} />
                            <Route path="/students" element={<Students />} />
                            <Route path="/subjects" element={<Subjects />} />
                            <Route path="/cgpa" element={<CGPA />} />
                            <Route path="/about" element={<About />} />
                        </>
                    ) : (
                        <Route path="*" element={<Navigate to="/login" replace />} />
                    )}
                </Routes>
            </main>
            {isLoggedIn && <Footer />}
        </div>
    );
};

export default App;