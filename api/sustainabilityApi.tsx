import axios from 'axios';

// For Web development
const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`📤 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log(`📥 API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('Response error:', error.message);
    if (error.code === 'ERR_NETWORK') {
      console.error('❌ Cannot connect to backend. Make sure Spring Boot is running on http://localhost:8080');
    }
    return Promise.reject(error);
  }
);

// ============ PROJECT CRUD ============

// Get all projects
export const fetchProjects = async () => {
  try {
    const response = await api.get('/projects');
    return response.data;
  } catch (error) {
    console.error('Error fetching projects:', error);
    throw error;
  }
};

// Get single project
export const fetchProject = async (id: number) => {
  try {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project:', error);
    throw error;
  }
};

// Create new project
export const createProject = async (project: any) => {
  try {
    const response = await api.post('/projects', project);
    return response.data;
  } catch (error) {
    console.error('Error creating project:', error);
    throw error;
  }
};

// Update project
export const updateProject = async (id: number, project: any) => {
  try {
    const response = await api.put(`/projects/${id}`, project);
    return response.data;
  } catch (error) {
    console.error('Error updating project:', error);
    throw error;
  }
};

// Delete project
export const deleteProject = async (id: number) => {
  try {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting project:', error);
    throw error;
  }
};

// ============ READING CRUD ============

// Get predictions for a project
export const fetchPredictions = async (projectId: number) => {
  try {
    const response = await api.get(`/projects/${projectId}/predictions`);
    return response.data;
  } catch (error) {
    console.error('Error fetching predictions:', error);
    throw error;
  }
};

// Add single reading
export const addReading = async (projectId: number, reading: any) => {
  try {
    const response = await api.post(`/projects/${projectId}/readings`, reading);
    return response.data;
  } catch (error) {
    console.error('Error adding reading:', error);
    throw error;
  }
};

// Bulk upload readings
export const bulkUploadReadings = async (projectId: number, readings: any[]) => {
  try {
    const response = await api.post(`/projects/${projectId}/readings/bulk`, readings);
    return response.data;
  } catch (error) {
    console.error('Error bulk uploading readings:', error);
    throw error;
  }
};

// Update reading
export const updateReading = async (projectId: number, readingId: number, reading: any) => {
  try {
    const response = await api.put(`/projects/${projectId}/readings/${readingId}`, reading);
    return response.data;
  } catch (error) {
    console.error('Error updating reading:', error);
    throw error;
  }
};

// Delete reading
export const deleteReading = async (projectId: number, readingId: number) => {
  try {
    const response = await api.delete(`/projects/${projectId}/readings/${readingId}`);
    return response.data;
  } catch (error) {
    console.error('Error deleting reading:', error);
    throw error;
  }
};

// Get project statistics
export const fetchProjectStats = async (projectId: number) => {
  try {
    const response = await api.get(`/projects/${projectId}/statistics`);
    return response.data;
  } catch (error) {
    console.error('Error fetching project stats:', error);
    throw error;
  }
};

export default api;