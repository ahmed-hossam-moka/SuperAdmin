import React, { useState, useEffect } from 'react';
import { adminService } from '../Services/adminService';
import { departmentService } from '../Services/departmentService';

const DashboardContent = () => {
  const [stats, setStats] = useState({
    totalAdmins: 0,
    totalDepartments: 0,
    recentAdmins: [],
    recentDepartments: []
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);
const fetchDashboardData = async () => {
  setIsLoading(true);
  try {
    const [adminsResponse, departmentsResponse] = await Promise.all([
      adminService.getAllAdmins(),
      departmentService.getAllDepartments()
    ]);

    const admins = adminsResponse.data.data;
    const departments = departmentsResponse.data.data;

    setStats({
      totalAdmins: admins.length,
      totalDepartments: departments.length,
      recentAdmins: admins.slice(-5),
      recentDepartments: departments.slice(-5)
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
  } finally {
    setIsLoading(false);
  }
};

  if (isLoading) {
    return (
      <div className="content-wrapper">
        <div className="loading-spinner">Loading...</div>
      </div>
    );
  }

  return (
    <div className="content-wrapper">
      <div className="page-content">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Welcome to SuperAdmin Dashboard</p>

        <div className="dashboard-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-info">
              <h3>Total Admins</h3>
              <p className="stat-number">{stats.totalAdmins}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏢</div>
            <div className="stat-info">
              <h3>Total Departments</h3>
              <p className="stat-number">{stats.totalDepartments}</p>
            </div>
          </div>
        </div>

        <div className="recent-activity">
          <div className="activity-section">
            <h2>Recent Admins</h2>
            <div className="activity-list">
              {stats.recentAdmins.map(admin => (
                <div key={admin.id} className="activity-item">
                  <div className="activity-info">
                    <h4>{admin.fullName}</h4>
                    <p>{admin.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="activity-section">
            <h2>Recent Departments</h2>
            <div className="activity-list">
              {stats.recentDepartments.map(department => (
                <div key={department.id} className="activity-item">
                  <div className="activity-info">
                    <h4>{department.name}</h4>
                    <p>{department.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;