import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, UserCheck, Plus, Search, Eye, Edit2, X } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface ProfesoresScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Profesor {
  id: number;
  nombre: string;
  celular: string;
  salas: string[];
  activo: boolean;
}

export function ProfesoresScreen({ user, onNavigate, onLogout }: ProfesoresScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const profesores: Profesor[] = [
    {
      id: 1,
      nombre: 'Carlos Ruiz García',
      celular: '+591 71234567',
      salas: ['Preescolar', 'Sala 3 años'],
      activo: true
    },
    {
      id: 2,
      nombre: 'Ana María López',
      celular: '+591 72345678',
      salas: ['Sala 4 años'],
      activo: true
    },
    {
      id: 3,
      nombre: 'Roberto Fernández',
      celular: '+591 73456789',
      salas: ['Sala 5 años', 'Preescolar'],
      activo: true
    }
  ];

  const filteredProfesores = profesores.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-[#2D3E82] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <UserCheck className="w-8 h-8" style={{ color: '#2D3E82' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Profesores
              </h1>
            </div>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#2D3E82] to-[#1e40af] text-white rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Profesor</span>
            </motion.button>
          </div>
        </div>

        {/* Filtros */}
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
            />
          </div>
        </motion.div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProfesores.map((profesor, index) => (
            <motion.div
              key={profesor.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border-2 border-transparent hover:border-[#2D3E82]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-[#2D3E82] to-[#1e40af] rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                  👨‍🏫
                </div>
              </div>

              <div className="text-center mb-4">
                <h3 className="font-bold text-lg text-gray-900">
                  Prof. {profesor.nombre}
                </h3>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-center text-gray-600">
                  <span className="mr-2">📞</span>
                  <span>{profesor.celular}</span>
                </div>
                
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2 text-center">🏫 Salas asignadas:</p>
                  {profesor.salas.map((sala, i) => (
                    <div key={i} className="text-sm text-gray-700 text-center">
                      • {sala}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center mb-4">
                {profesor.activo ? (
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                    📊 Activo
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    ⭕ Inactivo
                  </span>
                )}
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm font-medium">Ver</span>
                </button>
                <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-[#2D3E82] text-white rounded-xl hover:bg-[#1e40af] transition-colors">
                  <Edit2 className="w-4 h-4" />
                  <span className="text-sm font-medium">Editar</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
          >
            <motion.div
              className="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">👨‍🏫 Registro de Nuevo Profesor</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Buscar persona existente o crear nueva
                  </label>
                  <input
                    type="text"
                    placeholder="Escribir nombre..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82]"
                  />
                </div>

                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-sm font-semibold mb-3">Si es nueva persona:</p>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <input type="text" placeholder="Primer nombre" className="px-3 py-2 border-2 border-gray-200 rounded-lg" />
                    <input type="text" placeholder="Segundo nombre" className="px-3 py-2 border-2 border-gray-200 rounded-lg" />
                  </div>
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <input type="text" placeholder="Apellido paterno" className="px-3 py-2 border-2 border-gray-200 rounded-lg" />
                    <input type="text" placeholder="Apellido materno" className="px-3 py-2 border-2 border-gray-200 rounded-lg" />
                  </div>
                  <input type="tel" placeholder="Celular" className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg" />
                </div>

                <div className="border-2 border-gray-200 rounded-xl p-4">
                  <p className="text-sm font-semibold mb-3">Asignar a salas (múltiple):</p>
                  <div className="space-y-2">
                    {['Preescolar (Mañana)', 'Sala 3 años (Tarde)', 'Sala 4 años (Mañana)', 'Sala 5 años (Tarde)'].map(sala => (
                      <label key={sala} className="flex items-center space-x-2">
                        <input type="checkbox" className="w-4 h-4" />
                        <span className="text-sm">{sala}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#2D3E82] to-[#1e40af] text-white rounded-xl font-semibold"
                  >
                    💾 Guardar Profesor
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
