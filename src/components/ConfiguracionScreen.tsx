import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Settings } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface ConfiguracionScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function ConfiguracionScreen({ user, onNavigate, onLogout }: ConfiguracionScreenProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center space-x-3">
            <Settings className="w-8 h-8 text-gray-700" />
            <h1 className="text-3xl" style={{ fontWeight: 900 }}>
              Configuración del Sistema
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🎨</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Institución</h3>
                <p className="text-sm text-gray-600">Datos generales</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Configura el nombre, logo, dirección y datos de contacto de tu institución.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">👥</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Roles y Permisos</h3>
                <p className="text-sm text-gray-600">Control de acceso</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Gestiona los roles de usuario y los permisos para cada módulo del sistema.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">💰</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Conceptos de Pago</h3>
                <p className="text-sm text-gray-600">Ingresos y egresos</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Define los conceptos de ingresos y egresos, montos y períodos de pago.
            </p>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-8 shadow-sm"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <span className="text-2xl">📅</span>
              </div>
              <div>
                <h3 className="font-bold text-lg">Gestión Escolar</h3>
                <p className="text-sm text-gray-600">Períodos y calendarios</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              Configura gestiones escolares, períodos académicos y festivos.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
