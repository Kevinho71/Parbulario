import { api } from './api';
import type { User, ApiResponse } from '../types';

export const authService = {
  // Login
  login: async (username: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> => {
    const response = await api.post('/auth/login', { username, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  },

  // Verificar autenticación
  checkAuth: async (): Promise<ApiResponse<User>> => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  // Cambiar contraseña
  changePassword: async (oldPassword: string, newPassword: string): Promise<ApiResponse<void>> => {
    const response = await api.post('/auth/change-password', { oldPassword, newPassword });
    return response.data;
  },
};
