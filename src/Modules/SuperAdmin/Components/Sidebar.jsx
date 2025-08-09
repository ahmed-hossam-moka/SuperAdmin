import React from 'react';
import { dashboardIcon, adminsIcon, departmentsIcon, logoutIcon } from '../../../Constants/icons.jsx';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: dashboardIcon
    },
    {
      id: 'admins',
      label: 'Admins',
      icon: adminsIcon
    },
    {
      id: 'departments',
      label: 'Departments',
      icon: departmentsIcon
    }
  ];

  const handleLogout = () => {
    // Add logout logic here - will integrate with your auth system
    console.log('Logout clicked');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="logo">
          <span className="logo-plus">+</span>
          EliteCare
        </h2>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => setActiveSection(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="logout-btn" onClick={handleLogout}>
          <span className="nav-icon">{logoutIcon}</span>
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;