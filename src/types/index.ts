// Tipos base para tu aplicación

// Usuario
export interface User {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'teacher' | 'administrative';
  createdAt: string;
  updatedAt: string;
}

// Alumno
export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  enrollmentDate: string;
  salaId: number;
  parentContact: string;
  createdAt: string;
  updatedAt: string;
}

// Sala
export interface Sala {
  id: number;
  name: string;
  capacity: number;
  ageGroup: string;
  teacherId: number;
  createdAt: string;
  updatedAt: string;
}

// Profesor
export interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
  hireDate: string;
  createdAt: string;
  updatedAt: string;
}

// Ingreso
export interface Income {
  id: number;
  description: string;
  amount: number;
  date: string;
  category: string;
  studentId?: number;
  createdAt: string;
  updatedAt: string;
}

// Egreso
export interface Expense {
  id: number;
  description: string;
  amount: number;
  date: string;
  category: string;
  receipt?: string;
  createdAt: string;
  updatedAt: string;
}

// Inscripción
export interface Enrollment {
  id: number;
  studentId: number;
  salaId: number;
  enrollmentDate: string;
  status: 'active' | 'inactive' | 'pending';
  monthlyFee: number;
  createdAt: string;
  updatedAt: string;
}

// Respuesta de paginación
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Respuesta de API
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
