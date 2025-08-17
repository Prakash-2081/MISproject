// src/router/AdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import AdminDashboard from "../components/AdminDashboard";
import { handleError } from "../components/Utilis";

const AdminRoute = () => {
  const token = localStorage.getItem("token");
  const userStr = localStorage.getItem("loggedInUser");

  // Check if user is logged in
  if (!token || !userStr) {
    handleError("You must be logged in to access this page");
    return <Navigate to="/login" replace />;
  }

  try {
    // ✅ FIXED: Parse the JSON object and check role properly
    const user = JSON.parse(userStr);
    
    // Check if user has admin role
    if (user.role !== "admin") {
      handleError("Access denied: Admins only");
      return <Navigate to="/" replace />;
    }
    
    // If admin, render the dashboard
    return <AdminDashboard />;
    
  } catch (error) {
    // If parsing fails, redirect to login
    handleError("Invalid user data");
    return <Navigate to="/login" replace />;
  }
};

export default AdminRoute;