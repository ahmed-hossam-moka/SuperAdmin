export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://localhost:7256';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    VERIFY: '/api/auth/verify'
  },
  
  SUPER_ADMIN: {
    DASHBOARD: '/api/superadmin/dashboard',
    STATS: '/api/superadmin/stats'
  },
  
  ADMINS: {
    BASE: '/api/admin',
    GET_ALL: '/api/admin',
    GET_BY_ID: '/api/admin/:id',
    CREATE: '/api/admin',
    UPDATE: '/api/admin/:id',
    DELETE: '/api/admin/:id',
    BY_DEPARTMENT: '/api/admin/department/:departmentId',
    SEARCH: '/api/admin/search'
  },
  DEPARTMENTS: {
    BASE: '/api/department',
    GET_ALL: '/api/department',
    GET_BY_ID: '/api/department/:id',
    CREATE: '/api/department',
    UPDATE: '/api/department/:id',
    DELETE: '/api/department/:id',
    STATS: '/api/department/:id/stats',
    SEARCH: '/api/department/search'
  }
};
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  INTERNAL_SERVER_ERROR: 500
};

export const REQUEST_TIMEOUT = 30000;

export const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

export const AXIOS_CONFIG = {
  timeout: REQUEST_TIMEOUT,
  headers: DEFAULT_HEADERS
};