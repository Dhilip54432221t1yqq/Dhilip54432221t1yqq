// API Base URL - change this to your backend server URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API call failed:', error);
    throw error;
  }
};

// Helmet CRUD operations
export const helmetService = {
  getAll: async () => {
    try {
      return await apiCall('/helmets');
    } catch (error) {
      console.error('Error fetching helmets:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      return await apiCall(`/helmets/${id}`);
    } catch (error) {
      console.error('Error fetching helmet:', error);
      return null;
    }
  },

  create: async (helmet) => {
    try {
      return await apiCall('/helmets', {
        method: 'POST',
        body: JSON.stringify(helmet)
      });
    } catch (error) {
      console.error('Error creating helmet:', error);
      throw error;
    }
  },

  update: async (id, updates) => {
    try {
      return await apiCall(`/helmets/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
    } catch (error) {
      console.error('Error updating helmet:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await apiCall(`/helmets/${id}`, {
        method: 'DELETE'
      });
      return true;
    } catch (error) {
      console.error('Error deleting helmet:', error);
      return false;
    }
  }
};

// Color Combination CRUD operations
export const colorCombinationService = {
  getAll: async () => {
    try {
      return await apiCall('/color-combinations');
    } catch (error) {
      console.error('Error fetching color combinations:', error);
      return [];
    }
  },

  getById: async (id) => {
    try {
      return await apiCall(`/color-combinations/${id}`);
    } catch (error) {
      console.error('Error fetching color combination:', error);
      return null;
    }
  },

  create: async (combination) => {
    try {
      return await apiCall('/color-combinations', {
        method: 'POST',
        body: JSON.stringify(combination)
      });
    } catch (error) {
      console.error('Error creating color combination:', error);
      throw error;
    }
  },

  update: async (id, updates) => {
    try {
      return await apiCall(`/color-combinations/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates)
      });
    } catch (error) {
      console.error('Error updating color combination:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      await apiCall(`/color-combinations/${id}`, {
        method: 'DELETE'
      });
      return true;
    } catch (error) {
      console.error('Error deleting color combination:', error);
      return false;
    }
  }
};

// Initialize sample data (called once when app starts)
export const initializeSampleData = async () => {
  try {
    const helmets = await helmetService.getAll();
    if (helmets.length === 0) {
      await helmetService.create({
        name: 'Classic Helmet',
        description: 'A classic helmet design',
        modelPath: '/models/helmet.glb',
        defaultColors: {
          shell: '#1a1a1a',
          visor: '#0088ff',
          trim: '#ff6600',
          logo: '#ffffff'
        }
      });
      console.log('✅ Sample helmet created');
    }
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
};
