import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
    const { loading } = useSelector((state) => state.auth);
    const token = Cookies.get("token");

    if (loading) {
        return <div style={{textAlign: "center", marginTop: "100px"}}>جارٍ التحقق من الصلاحية...</div>;
    }

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
