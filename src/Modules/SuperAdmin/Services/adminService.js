import axios from 'axios';
import { API_BASE_URL } from '../../../Constants/apiConfig';

class AdminService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/api/Admin`;
    this.api = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    this.api.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  async getAllAdmins() {
    try {
      const response = await this.api.get('/');
      return response;
    } catch (error) {
      console.error('Error fetching admins:', error);
      throw error;
    }
  }

  async createAdmin(adminData) {
    try {
      const formData = new FormData();
      formData.append('FullName', adminData.fullName);
      formData.append('Email', adminData.email);
      formData.append('DepID', adminData.departmentId);
      formData.append('PhoneNumber', adminData.phoneNumber);
      if (adminData.imageFile) {
        formData.append('ImageUrl', adminData.imageFile);
      }

      const response = await this.api.post('/', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response;
    } catch (error) {
      console.error('Error creating admin:', error);
      throw error;
    }
  }

  async updateAdmin(id, adminData) {
    try {
      const payload = {
        id: id,
        fullName: adminData.fullName,
        email: adminData.email,
        departmentId: adminData.departmentId,
        phoneNumber: adminData.phoneNumber,
        imageUrl: adminData.imageUrl || null,
        deptName: adminData.deptName || null
      };

      const response = await this.api.put('/', payload);
      return response;
    } catch (error) {
      console.error(`Error updating admin with ID ${id}:`, error);
      throw error;
    }
  }

  async deleteAdmin(id) {
    try {
      const response = await this.api.delete(`/${id}`);
      return response;
    } catch (error) {
      console.error(`Error deleting admin with ID ${id}:`, error);
      throw error;
    }
  }
}

export const adminService = new AdminService();
