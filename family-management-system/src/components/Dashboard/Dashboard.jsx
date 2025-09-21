import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useFamily } from '../../contexts/FamilyContext';
import AdminDashboard from './AdminDashboard';
import MemberDashboard from './MemberDashboard';
import FamilySetup from '../Family/FamilySetup';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { family } = useFamily();

  // If user doesn't have a family, show family setup
  if (!user.familyId) {
    return <FamilySetup />;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Family Management System</h1>
          <div className="user-info">
            <span>Welcome, {user.name}</span>
            <button onClick={logout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {user.role === 'admin' ? (
          <AdminDashboard />
        ) : (
          <MemberDashboard />
        )}
      </main>
    </div>
  );
};

export default Dashboard;