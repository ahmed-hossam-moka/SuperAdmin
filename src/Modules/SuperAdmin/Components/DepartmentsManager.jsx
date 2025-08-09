import React, { useState, useEffect } from 'react';
import Modal from '../../../Components/Model/Modal';
import { departmentService } from '../Services/departmentService';
import { editIcon, deleteIcon, closeIcon } from '../../../Constants/icons.jsx';

const DepartmentsManager = () => {
  const [departments, setDepartments] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [formData, setFormData] = useState({
    id: 0,
    name: '',
    desc: '',
    ImageUrl: '',
    imageUrl: File
  });

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setIsLoading(true);
    try {
      const response = await departmentService.getAllDepartments();
      setDepartments(response.data.data);
    } catch (error) {
      console.error('Error fetching departments:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (editingDepartment) {
        await departmentService.updateDepartment(editingDepartment.id, formData);
      } else {
        await departmentService.createDepartment(formData);
      }
      
      await fetchDepartments();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving department:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (department) => {
    setEditingDepartment(department);
    setFormData({
      name: department.name,
      desc: department.desc,
      imageUrl: department.imageUrl || ' ',
      id: department.id
    });

    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await departmentService.deleteDepartment(id);
        await fetchDepartments();
      } catch (error) {
        console.error('Error deleting department:', error);
      }
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingDepartment(null);
    setFormData({
      id: 0,
      name: '',
      desc: '',
      imageUrl: ''
    });

  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="content-wrapper">
      <div className="content-header">
        <button 
          className="close-btn"
          onClick={() => window.history.back()}
        >
          {closeIcon}
        </button>
      </div>

      <div className="page-content">
        <h1 className="page-title">Departments</h1>
        <p className="page-subtitle">Manage Departments</p>

        <div className="content-tabs">
          <div className="tab-list">
            <button className="tab active">
              Departments List
              <span className="tab-badge">{departments.length}</span>
            </button>
            <button 
              className="add-btn"
              onClick={() => setIsModalOpen(true)}
            >
              Add Department
            </button>
          </div>

          <div className="data-table">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {departments.map(department => (
                  <tr key={department.id}>
                    <td>{department.id}</td>
                    <td>{department.name}</td>
                    <td>{department.desc}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          className="edit-btn"
                          onClick={() => handleEdit(department)}
                        >
                          {editIcon}
                        </button>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(department.id)}
                        >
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
          <h2>{editingDepartment ? 'Edit Department' : 'Add New Department'}</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter department name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                name="desc"
                value={formData.desc}
                onChange={handleInputChange}
                placeholder="Enter your Description"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl">Image</label>
              <input
                type="file"
                id="imageUrl"
                name="imageUrl"
                onChange={(e) => {
                  setFormData(prev => ({
                    ...prev,
                    imageUrl: e.target.files[0] 
                  }));
                }}
                accept="image/*"
              />
            </div>

            <div className="form-actions">
              <button 
                type="button" 
                className="cancel-btn"
                onClick={handleCloseModal}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="submit-btn"
                disabled={isLoading}
              >
                {editingDepartment ? 'Update Department' : 'Add Department'}
              </button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  );
};

export default DepartmentsManager;