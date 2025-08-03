// src/pages/Dashboard.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fakeAuth } from "../utils/auth";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (!fakeAuth.isAuthenticated()) {
      navigate("/");
    }
  }, [navigate]);

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto" }}>
      <h1>Welcome to the Dashboard</h1>
      <p>You are successfully logged in.</p>
    </div>
  );
};

export default Dashboard;
