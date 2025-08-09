import React, { useState } from 'react';
import Sidebar from './Components/Sidebar';
import DashboardContent from './Components/DashboardContent';
import DepartmentsManager from './Components/DepartmentsManager';
import AdminsManager from './Components/AdminsManager';
import './Styles/SuperAdmin.css';

const SuperAdmin = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardContent />;
      case 'departments':
        return <DepartmentsManager />;
      case 'admins':
        return <AdminsManager />;
      default:
        return <DashboardContent />;
    }
  };

  return (
    <div className="super-admin-container">
      <Sidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      <div className="main-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default SuperAdmin;