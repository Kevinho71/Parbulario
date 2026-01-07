import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Building2, Plus, X } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface SalasScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Sala {
  id: number;
  nombre: string;
  turno: string;
  capacidad: number;
  ocupados: number;
}

export function SalasScreen({ user, onNavigate, onLogout }: SalasScreenProps) {
  const [showModal, setShowModal] = useState(false);

  const salas: Sala[] = [
    { id: 1, nombre: 'Preescolar', turno: 'Mañana', capacidad: 15, ocupados: 12 },
    { id: 2, nombre: 'Sala 3 años', turno: 'Tarde', capacidad: 15, ocupados: 10 },
    { id: 3, nombre: 'Sala 4 años', turno: 'Mañana', capacidad: 15, ocupados: 13 },
    { id: 4, nombre: 'Sala 5 años', turno: 'Tarde', capacidad: 15, ocupados: 10 }
  ];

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
              <Building2 className="w-8 h-8" style={{ color: '#2D3E82' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Salas
              </h1>
            </div>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#2D3E82] to-[#1e40af] text-white rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Sala</span>
            </motion.button>
          </div>
        </div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {salas.map((sala, index) => (
            <motion.div
              key={sala.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border-2 border-transparent hover:border-[#2D3E82]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-[#2D3E82] to-[#1e40af] rounded-2xl flex items-center justify-center text-white text-2xl">
                  🏫
                </div>
              </div>

              <div className="text-center mb-4">
                <h3 className="font-bold text-xl text-gray-900 mb-1">{sala.nombre}</h3>
                <p className="text-sm text-gray-600">{sala.turno}</p>
              </div>

              <div className="space-y-3">
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Capacidad</span>
                    <span className="font-bold">{sala.capacidad}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Ocupados</span>
                    <span className="font-bold text-[#2D3E82]">{sala.ocupados}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Disponibles</span>
                    <span className="font-bold text-green-600">{sala.capacidad - sala.ocupados}</span>
                  </div>
                </div>

                {/* Barra de progreso */}
                <div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-[#2D3E82] to-[#1e40af] h-2 rounded-full transition-all"
                      style={{ width: `${(sala.ocupados / sala.capacidad) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-center text-gray-500 mt-1">
                    {Math.round((sala.ocupados / sala.capacidad) * 100)}% ocupación
                  </p>
                </div>
              </div>

              <button className="w-full mt-4 px-4 py-2 border-2 border-gray-200 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium">
                Ver Detalles
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Nueva Sala */}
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
              className="bg-white rounded-3xl p-8 max-w-2xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">🏫 Registrar Nueva Sala</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre de la sala *</label>
                  <input
                    type="text"
                    placeholder="Ej: Sala 6 años"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Turno *</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82]">
                    <option>Mañana</option>
                    <option>Tarde</option>
                    <option>Completo</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Capacidad máxima *</label>
                  <input
                    type="number"
                    placeholder="15"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82]"
                  />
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
                    💾 Guardar Sala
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
