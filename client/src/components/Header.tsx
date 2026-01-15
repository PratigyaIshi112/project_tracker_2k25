import React from "react";
import { useAuth } from "../context/AuthContext.tsx";
import "./Header.css";

export const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-brand">
          <h1>📋 Project Tracker</h1>
        </div>
        <div className="header-user">
          <span className="user-email">{user?.email}</span>
          <button className="btn-logout" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};
