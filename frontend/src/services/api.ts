/**
 * API Service Layer
 * Handles all HTTP requests to the backend API
 */

import axios, { AxiosError, AxiosInstance, AxiosResponse } from 'axios';
import { Organization, ApiResponse } from '../types/organization';
import { logger } from '../utils/logger';

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: '/work',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging and token handling
apiClient.interceptors.request.use(
  (config) => {
    logger.info(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    logger.debug('Request data:', config.data);
    return config;
  },
  (error) => {
    logger.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    logger.info(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error: AxiosError<ApiResponse>) => {
    const errorMessage = error.response?.data?.message || error.message || '网络请求失败';
    logger.error('API Error:', errorMessage);
    
    // Transform error for consistent handling
    const transformedError = new Error(errorMessage);
    return Promise.reject(transformedError);
  }
);

/**
 * Convert snake_case to camelCase for frontend
 */
function toCamelCase(obj: Record<string, unknown>): Organization {
  const result: Record<string, unknown> = {};
  for (const key in obj) {
    const camelKey = key.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
    result[camelKey] = obj[key];
  }
  return result as Organization;
}

/**
 * Convert camelCase to snake_case for backend
 */
function toSnakeCase(obj: Organization): Record<string, unknown> {
  const result: Record<string, unknown> = {};
  for (const key in obj) {
    const snakeKey = key.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
    result[snakeKey] = obj[key as keyof Organization];
  }
  return result;
}

/**
 * Organization API Service
 */
export const organizationApi = {
  /**
   * Get organization by ID
   * @param id Organization ID
   * @returns Organization data
   */
  async getById(id: number): Promise<Organization> {
    try {
      const response = await apiClient.get<ApiResponse<Record<string, unknown>>>(`/organization/${id}`);
      
      if (response.data.code === 200 && response.data.data) {
        return toCamelCase(response.data.data);
      }
      
      throw new Error(response.data.message || '获取机构信息失败');
    } catch (error) {
      logger.error('Failed to get organization:', error);
      throw error;
    }
  },

  /**
   * Create new organization
   * @param data Organization data
   * @returns Created organization
   */
  async create(data: Organization): Promise<Organization> {
    try {
      const requestData = toSnakeCase(data);
      const response = await apiClient.post<ApiResponse<Record<string, unknown>>>('/organization/add', requestData);
      
      if (response.data.code === 200 && response.data.data) {
        return toCamelCase(response.data.data);
      }
      
      throw new Error(response.data.message || '创建机构失败');
    } catch (error) {
      logger.error('Failed to create organization:', error);
      throw error;
    }
  },

  /**
   * Update existing organization
   * @param data Organization data with ID
   * @returns Updated organization
   */
  async update(data: Organization): Promise<Organization> {
    try {
      const requestData = toSnakeCase(data);
      const response = await apiClient.post<ApiResponse<Record<string, unknown>>>('/organization/edit', requestData);
      
      if (response.data.code === 200 && response.data.data) {
        return toCamelCase(response.data.data);
      }
      
      throw new Error(response.data.message || '更新机构信息失败');
    } catch (error) {
      logger.error('Failed to update organization:', error);
      throw error;
    }
  },
};

export default apiClient;
