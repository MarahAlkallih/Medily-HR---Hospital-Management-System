import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const { token, loading } = useSelector((state) => state.auth);

    if (loading) {
        return <div style={{textAlign: "center", marginTop: "100px"}}>جارٍ التحقق من الصلاحية...</div>;
    }

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
