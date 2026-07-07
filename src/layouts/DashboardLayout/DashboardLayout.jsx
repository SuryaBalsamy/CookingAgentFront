import React from 'react';
import { Link } from 'react-router-dom';
import { ChefHat, Bell, LogOut, User } from 'lucide-react';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      {/* Sticky Top Navigation */}
      <nav className="dashboard-nav">
        <div className="dashboard-nav-container">
          
          <div className="dashboard-nav-left">
            <Link to="/" className="dashboard-brand">
              <ChefHat className="dashboard-brand-icon" size={28} />
              <span>CookWise AI</span>
            </Link>
            <span className="dashboard-separator">/</span>
            <span className="dashboard-breadcrumb">Dashboard</span>
          </div>

          <div className="dashboard-nav-right">
            <button className="icon-btn" aria-label="Notifications">
              <Bell size={20} />
            </button>
            
            <div className="profile-dropdown">
              <button className="avatar-btn" aria-label="Profile">
                <User size={18} />
              </button>
            </div>
            
            <Link to="/login" className="logout-btn">
              <LogOut size={18} />
              <span>Logout</span>
            </Link>
          </div>

        </div>
      </nav>

      {/* Main Content Workspace */}
      <main className="dashboard-main">
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
