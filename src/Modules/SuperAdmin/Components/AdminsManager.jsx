import React, { useState, useEffect } from 'react';
import Modal from '../../../Components/Model/Modal';
import { adminService } from '../Services/adminService';
import { departmentService } from '../Services/departmentService';
import { editIcon, deleteIcon, closeIcon } from '../../../Constants/icons.jsx';

const AdminsManager = () => {
  const [admins, setAdmins] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [formError, setFormError] = useState(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    departmentId: '',
    phoneNumber: '',
    imageFile: null,
    imageUrl: ''
  });

  useEffect(() => {
    fetchAdmins();
    fetchDepartments();
  }, []);

  const fetchAdmins = async () => {
    setIsLoading(true);
    try {
      const response = await adminService.getAllAdmins();
      setAdmins(response.data.data);
    } catch (error) {
      console.error('Error fetching admins:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await departmentService.getAllDepartments();
      setDepartments(response.data.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setFormError(null);

    try {
      if (editingAdmin) {
        await adminService.updateAdmin(editingAdmin.id, formData);
      } else {
        await adminService.createAdmin(formData);
      }
      await fetchAdmins();
      handleCloseModal();
    } catch (error) {
      if (error.response) {
        const { data, status } = error.response;
        if (status === 400 || status === 422) {
          setFormError(
            Array.isArray(data.errors)
              ? data.errors.map(err => `${err.field}: ${err.errors.join(', ')}`).join(' | ')
              : data.message || 'Validation failed. Please check the fields.'
          );
        } else if (status === 500) {
          setFormError('Internal server error. Please try again later.');
        } else {
          setFormError(data?.message || 'Something went wrong.');
        }
      } else {
        setFormError('Network error. Please check your connection.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (admin) => {
    setEditingAdmin(admin);
    setFormData({
      fullName: admin.fullName,
      email: admin.email,
      departmentId: admin.departmentId,
      phoneNumber: admin.phoneNumber,
      imageFile: null,
      imageUrl: admin.imageUrl || ''
    });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this admin?')) {
      try {
        await adminService.deleteAdmin(id);
        await fetchAdmins();
      } catch (error) {
        console.error('Error deleting admin:', error);
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAdmin(null);
    setFormError(null);
    setFormData({
      fullName: '',
      email: '',
      departmentId: '',
      phoneNumber: '',
      imageFile: null,
      imageUrl: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const getDepartmentName = (departmentId) => {
    const department = departments.find(d => d.id === departmentId);
    return department ? department.name : 'Unknown';
  };

  return (
    <div className="content-wrapper">
      <div className="content-header">
        <button className="close-btn" onClick={() => window.history.back()}>
          {closeIcon}
        </button>
      </div>

      <div className="page-content">
        <h1 className="page-title">Admins</h1>
        <p className="page-subtitle">Manage Admins</p>

        <div className="content-tabs">
          <div className="tab-list">
            <button className="tab active">
              Admins List
              <span className="tab-badge">{admins.length}</span>
            </button>
            <button className="add-btn" onClick={() => setIsModalOpen(true)}>
              Add Admin
            </button>
          </div>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Faculty</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {admins.map(admin => (
                  <tr key={admin.id}>
                    <td>{admin.fullName}</td>
                    <td>{getDepartmentName(admin.departmentId)}</td>
                    <td>
                      <a href={`mailto:${admin.email}`} className="email-link">
                        {admin.email}
                      </a>
                    </td>
                    <td>{admin.phoneNumber}</td>
                    <td>
                      <div className="action-buttons">
                        <button className="edit-btn" onClick={() => handleEdit(admin)}>
                          {editIcon}
                        </button>
                        <button className="delete-btn" onClick={() => handleDelete(admin.id)}>
                          {deleteIcon}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
        <div className="modal-content">
          <h2>{editingAdmin ? 'Edit Admin' : 'Add New Admin'}</h2>

          {formError && (
            <div className="form-error">
              <p>{formError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="fullName">Name</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="departmentId">Department</label>
              <select
                id="departmentId"
                name="departmentId"
                value={formData.departmentId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select A Department</option>
                {departments.map(department => (
                  <option key={department.id} value={department.id}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageFile">Image</label>
              <input
                type="file"
                id="imageFile"
                name="imageFile"
                onChange={handleInputChange}
                accept="image/*"
              />
              {formData.imageUrl && (
                <div className="preview">
                  <img src={formData.imageUrl} alt="Preview" style={{ maxWidth: '100px', marginTop: '10px' }} />
                </div>
              )}
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="submit" className="submit-btn" disabled={isLoading}>
                {editingAdmin ? 'Update Admin' : 'Add Admin'}
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default AdminsManager;
