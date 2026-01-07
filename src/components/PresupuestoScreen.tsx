import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface PresupuestoScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function PresupuestoScreen({ user, onNavigate, onLogout }: PresupuestoScreenProps) {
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
            <BarChart3 className="w-8 h-8 text-gray-700" />
            <h1 className="text-3xl" style={{ fontWeight: 900 }}>
              Presupuesto - Marzo 2026
            </h1>
          </div>
        </div>

        <motion.div
          className="bg-white rounded-2xl p-12 shadow-sm text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-6xl mb-4">📊</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Módulo de Presupuesto</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Aquí podrás gestionar el presupuesto mensual y anual, comparar ingresos vs egresos,
            y generar reportes financieros detallados.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
