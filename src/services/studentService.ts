import { api } from './api';
import type { Student, PaginatedResponse, ApiResponse } from '../types';

export const studentService = {
  // Obtener todos los alumnos con paginación
  getAll: async (page: number = 1, limit: number = 10): Promise<PaginatedResponse<Student>> => {
    const response = await api.get(`/students?page=${page}&limit=${limit}`);
    return response.data;
  },

  // Obtener un alumno por ID
  getById: async (id: number): Promise<ApiResponse<Student>> => {
    const response = await api.get(`/students/${id}`);
    return response.data;
  },

  // Crear un nuevo alumno
  create: async (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Student>> => {
    const response = await api.post('/students', student);
    return response.data;
  },

  // Actualizar un alumno
  update: async (id: number, student: Partial<Student>): Promise<ApiResponse<Student>> => {
    const response = await api.put(`/students/${id}`, student);
    return response.data;
  },

  // Eliminar un alumno
  delete: async (id: number): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/students/${id}`);
    return response.data;
  },
};
