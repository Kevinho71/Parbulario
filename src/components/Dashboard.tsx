import React from 'react';
import { motion } from 'framer-motion';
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
import {type Usuario } from '../App';
import { type Screen } from '../App';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';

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

          <div className="flex items-center space-x-4">
            {/* Notificaciones */}
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            {/* Usuario con Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-gradient-to-br from-[#2D3E82] to-[#8B5CF6] text-white">
                      {user.nombre.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-left hidden md:block">
                    <div className="text-sm font-semibold">{user.nombre}</div>
                    <div className="text-xs text-muted-foreground">{user.rol}</div>
                  </div>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onNavigate('configuracion')}>
                  <Settings className="w-4 h-4 mr-2" />
                  Configuración
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onLogout} className="text-red-600">
                  <LogOut className="w-4 h-4 mr-2" />
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="text-3xl font-bold">45</div>
                <div className="text-sm opacity-80">Alumnos</div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="text-3xl font-bold">8,350</div>
                <div className="text-sm opacity-80">Ingresos (Bs.)</div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="text-3xl font-bold">6,200</div>
                <div className="text-sm opacity-80">Egresos (Bs.)</div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20 text-white">
              <CardContent className="p-6">
                <div className="text-3xl font-bold">+2,150</div>
                <Badge variant="outline" className="bg-green-500/20 border-green-300 text-white mt-2">
                  Saldo (Bs.)
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Módulos Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {modules.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:border-current group"
                style={{ 
                  backgroundColor: module.bgColor,
                  color: module.color
                }}
                onClick={() => onNavigate(module.id)}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {module.icon}
                  </div>
                  <CardTitle className="text-lg">{module.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="text-3xl font-bold mb-2">{module.count}</div>
                  {module.subtitle && (
                    <Badge variant="outline" className="border-current/50">
                      {module.subtitle}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
