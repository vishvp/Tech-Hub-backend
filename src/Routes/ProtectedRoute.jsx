import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const isAuth = true; // change later with real auth

    return isAuth ? children : <Navigate to="/" />;
};

export default ProtectedRoute;
