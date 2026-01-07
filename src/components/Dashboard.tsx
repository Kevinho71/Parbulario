import React from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  Briefcase,
  FileText,
  DollarSign,
  TrendingDown,
  BarChart3,
  Building2,
  Settings,
  Bell,
  ChevronDown,
  LogOut
} from 'lucide-react';
import { Usuario } from '../App';
import { Screen } from '../App';

interface DashboardProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface ModuleCard {
  id: Screen;
  title: string;
  icon: React.ReactNode;
  count: string;
  subtitle: string;
  color: string;
  bgColor: string;
}

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const modules: ModuleCard[] = [
    {
      id: 'usuarios',
      title: 'USUARIOS',
      icon: <Users className="w-16 h-16" />,
      count: '125',
      subtitle: 'usuarios',
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.05)'
    },
    {
      id: 'alumnos',
      title: 'ALUMNOS',
      icon: <GraduationCap className="w-16 h-16" />,
      count: '45',
      subtitle: 'inscritos',
      color: '#2D3E82',
      bgColor: 'rgba(45, 62, 130, 0.05)'
    },
    {
      id: 'profesores',
      title: 'PROFESORES',
      icon: <UserCheck className="w-16 h-16" />,
      count: '12',
      subtitle: 'activos',
      color: '#2D3E82',
      bgColor: 'rgba(45, 62, 130, 0.08)'
    },
    {
      id: 'administrativos',
      title: 'ADMINISTRATIVOS',
      icon: <Briefcase className="w-16 h-16" />,
      count: '8',
      subtitle: 'activos',
      color: '#8B5CF6',
      bgColor: 'rgba(139, 92, 246, 0.08)'
    },
    {
      id: 'inscripciones',
      title: 'INSCRIPCIONES',
      icon: <FileText className="w-16 h-16" />,
      count: '12',
      subtitle: 'este mes',
      color: '#FBBF24',
      bgColor: 'rgba(251, 191, 36, 0.05)'
    },
    {
      id: 'ingresos',
      title: 'INGRESOS',
      icon: <DollarSign className="w-16 h-16" />,
      count: 'Bs. 8,350',
      subtitle: 'este mes',
      color: '#10B981',
      bgColor: 'rgba(16, 185, 129, 0.05)'
    },
    {
      id: 'egresos',
      title: 'EGRESOS',
      icon: <TrendingDown className="w-16 h-16" />,
      count: 'Bs. 6,200',
      subtitle: 'este mes',
      color: '#F97316',
      bgColor: 'rgba(249, 115, 22, 0.05)'
    },
    {
      id: 'presupuesto',
      title: 'PRESUPUESTO',
      icon: <BarChart3 className="w-16 h-16" />,
      count: 'Marzo',
      subtitle: '2026',
      color: '#6B7280',
      bgColor: 'rgba(107, 114, 128, 0.05)'
    },
    {
      id: 'salas',
      title: 'SALAS',
      icon: <Building2 className="w-16 h-16" />,
      count: '8',
      subtitle: 'salas activas',
      color: '#2D3E82',
      bgColor: 'rgba(45, 62, 130, 0.06)'
    },
    {
      id: 'configuracion',
      title: 'CONFIGURACIÓN',
      icon: <Settings className="w-16 h-16" />,
      count: 'Sistema',
      subtitle: '',
      color: '#6B7280',
      bgColor: 'rgba(243, 244, 246, 1)'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🎨</span>
            <span className="text-xl" style={{ fontWeight: 900, color: '#2D3E82' }}>
              Creactiva
            </span>
          </div>

          <div className="flex items-center space-x-6">
            {/* Notificaciones */}
            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Usuario */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#2D3E82] to-[#8B5CF6] rounded-full flex items-center justify-center text-white font-semibold">
                {user.nombre.split(' ').map(n => n[0]).join('')}
              </div>
              <div className="text-left">
                <div className="text-sm font-semibold text-gray-900">{user.nombre}</div>
                <div className="text-xs text-gray-500">{user.rol}</div>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>

            {/* Logout */}
            <button
              onClick={onLogout}
              className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
              title="Cerrar sesión"
            >
              <LogOut className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#2D3E82] to-[#8B5CF6] text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl mb-2" style={{ fontWeight: 900 }}>
              Bienvenido, {user.nombre}
            </h1>
            <p className="text-lg opacity-80 mb-1">Rol: {user.rol}</p>
            <p className="text-sm opacity-70">Gestión 2026 - Marzo</p>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-3xl font-bold">45</div>
              <div className="text-sm opacity-80">Alumnos</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-3xl font-bold">8,350</div>
              <div className="text-sm opacity-80">Ingresos (Bs.)</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-3xl font-bold">6,200</div>
              <div className="text-sm opacity-80">Egresos (Bs.)</div>
            </div>
            <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 border border-white border-opacity-20">
              <div className="text-3xl font-bold">+2,150</div>
              <div className="text-sm opacity-80">Saldo (Bs.)</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Módulos Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {modules.map((module, index) => (
            <motion.button
              key={module.id}
              onClick={() => onNavigate(module.id)}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-current text-center group"
              style={{ 
                backgroundColor: module.bgColor,
                color: module.color
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex flex-col items-center space-y-4">
                <div className="group-hover:scale-110 transition-transform duration-300">
                  {module.icon}
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{module.title}</h3>
                  <div className="text-2xl font-bold mb-1">{module.count}</div>
                  <div className="text-sm opacity-60">{module.subtitle}</div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
