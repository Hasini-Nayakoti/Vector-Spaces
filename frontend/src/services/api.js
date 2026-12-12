import axios from 'axios';

const rawApiBaseUrl = (import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000').trim();
const API_BASE_URL =
  rawApiBaseUrl.startsWith('http://') || rawApiBaseUrl.startsWith('https://')
    ? rawApiBaseUrl.replace(/\/+$/, '')
    : `https://${rawApiBaseUrl.replace(/\/+$/, '')}`;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extract a clear, user-friendly error message from an Axios error response.
 */
export function getApiErrorMessage(error) {
  if (error?.response?.data) {
    const { detail } = error.response.data;
    if (typeof detail === 'string') {
      return detail;
    }
    if (Array.isArray(detail) && detail.length > 0) {
      return detail
        .map((item) => {
          const location = Array.isArray(item.loc) ? item.loc.slice(1).join('.') : '';
          return location ? `${location}: ${item.msg}` : item.msg;
        })
        .join(' | ');
    }
  }
  if (error?.code === 'ECONNABORTED') {
    return 'Request timed out while contacting the FastAPI backend (it may be waking up from sleep).';
  }
  if (error?.message === 'Network Error' || !error?.response) {
    return `Unable to reach the FastAPI backend at ${API_BASE_URL}. Ensure the backend service is running.`;
  }
  return error?.message || 'An unexpected API error occurred.';
}

export const healthApi = {
  async check() {
    const { data } = await apiClient.get('/api/health');
    return data;
  },
};

export const vectorSpacesApi = {
  async getExamples() {
    const { data } = await apiClient.get('/api/vector-spaces/examples');
    return data;
  },

  async add(u, v) {
    const { data } = await apiClient.post('/api/vector-spaces/add', { u, v });
    return data;
  },

  async scalarMultiply(scalar, vector) {
    const { data } = await apiClient.post('/api/vector-spaces/scalar-multiply', {
      scalar,
      vector,
    });
    return data;
  },

  async linearCombination(a, u, b, v) {
    const { data } = await apiClient.post('/api/vector-spaces/linear-combination', {
      a,
      u,
      b,
      v,
    });
    return data;
  },
};

/*
 * Future team members can export their module API objects below:
 * export const vectorOperationsApi = { ... }   // Member 2: Anudeep
 * export const subspacesApi = { ... }          // Member 3: Vaishnavi
 * export const independenceApi = { ... }       // Member 4: Hasini
 * export const basisDimensionApi = { ... }     // Member 5: Prem
 */
