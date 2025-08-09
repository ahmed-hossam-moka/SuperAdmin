import axios from 'axios';
import { API_BASE_URL } from '../../../Constants/apiConfig';

class DepartmentService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/api/Department`;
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
      (error) => {
        return Promise.reject(error);
      }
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
  async getAllDepartments() {
    try {
      const response = await this.api.get('/');
      return response;
    } catch (error) {
      console.error('Error fetching departments:', error);
      throw error;
    }
  }
  async getDepartmentById(id) {
    try {
      const response = await this.api.get(`/${id}`);
      return response;
    } catch (error) {
      console.error(`Error fetching department with ID ${id}:`, error);
      throw error;
    }
  }
async createDepartment(departmentData) {
  try {
    const formData = new FormData();
    formData.append('Name', departmentData.name);
    formData.append('Dec', departmentData.desc);
    formData.append('ImageUrl', departmentData.imageUrl); 

    const response = await this.api.post('/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });

    return response;
  } catch (error) {
    console.error('Error creating department:', error);
    throw error;
  }
}

  async updateDepartment(id, departmentData) {
    try {
      const response = await this.api.put('/', departmentData); 
      return response;
    } catch (error) {
      console.error(`Error updating department with ID ${id}:`, error);
      throw error;
    }
  }
  async deleteDepartment(id) {
    try {
      const response = await this.api.delete(`/${id}`);
      return response;
    } catch (error) {
      console.error(`Error deleting department with ID ${id}:`, error);
      throw error;
    }
  }

}

export const departmentService = new DepartmentService();