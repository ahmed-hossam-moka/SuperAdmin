import { useState, useCallback } from 'react';
import { adminService } from '../Services/adminService';
import { departmentService } from '../Services/departmentService';

export const useSuperAdmin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleAsync = useCallback(async (asyncFunction) => {
    try {
      setLoading(true);
      setError(null);
      const result = await asyncFunction();
      return result;
    } catch (err) {
      setError(err.message || 'An error occurred');
      console.error('SuperAdmin hook error:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchAdmins = useCallback(() => {
    return handleAsync(() => adminService.getAllAdmins());
  }, [handleAsync]);

  const createAdmin = useCallback((adminData) => {
    return handleAsync(() => adminService.createAdmin(adminData));
  }, [handleAsync]);

  const updateAdmin = useCallback((id, adminData) => {
    return handleAsync(() => adminService.updateAdmin(id, adminData));
  }, [handleAsync]);

  const deleteAdmin = useCallback((id) => {
    return handleAsync(() => adminService.deleteAdmin(id));
  }, [handleAsync]);

  const fetchDepartments = useCallback(() => {
    return handleAsync(() => departmentService.getAllDepartments());
  }, [handleAsync]);

  const createDepartment = useCallback((departmentData) => {
    return handleAsync(() => departmentService.createDepartment(departmentData));
  }, [handleAsync]);

  const updateDepartment = useCallback((id, departmentData) => {
    return handleAsync(() => departmentService.updateDepartment(id, departmentData));
  }, [handleAsync]);

  const deleteDepartment = useCallback((id) => {
    return handleAsync(() => departmentService.deleteDepartment(id));
  }, [handleAsync]);

  return {
    loading,
    error,
    fetchAdmins,
    createAdmin,
    updateAdmin,
    deleteAdmin,
    
    fetchDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment
  };
};