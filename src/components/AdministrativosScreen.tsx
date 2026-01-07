import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Briefcase, Plus, Search, Edit2, Trash2, X } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface AdministrativosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Administrativo {
  id: number;
  nombre: string;
  cargo: string;
  celular: string;
}

export function AdministrativosScreen({ user, onNavigate, onLogout }: AdministrativosScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const administrativos: Administrativo[] = [
    { id: 1, nombre: 'Ana López Pérez', cargo: 'Directora', celular: '+591 71234567' },
    { id: 2, nombre: 'Luis Gómez', cargo: 'Secretario', celular: '+591 72345678' },
    { id: 3, nombre: 'María Fernández', cargo: 'Contadora', celular: '+591 73456789' }
  ];

  const filteredAdministrativos = administrativos.filter(a =>
    a.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-[#8B5CF6] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Briefcase className="w-8 h-8" style={{ color: '#8B5CF6' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Administrativos
              </h1>
            </div>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#2D3E82] text-white rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Administrativo</span>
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
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors"
            />
          </div>
        </motion.div>

        {/* Tabla */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <table className="w-full">
            <thead className="bg-gray-50 border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Avatar</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Nombre Completo</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Cargo</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Celular</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredAdministrativos.map((admin, index) => (
                <motion.tr
                  key={admin.id}
                  className="hover:bg-gray-50 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <td className="px-6 py-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#2D3E82] rounded-full flex items-center justify-center text-white text-lg">
                      👤
                    </div>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">{admin.nombre}</td>
                  <td className="px-6 py-4 text-gray-700">{admin.cargo}</td>
                  <td className="px-6 py-4 text-gray-600">{admin.celular}</td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors group">
                        <Edit2 className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors group">
                        <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>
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
              className="bg-white rounded-3xl p-8 max-w-2xl w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">💼 Registro de Nuevo Administrativo</h2>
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
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cargo *
                  </label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6]">
                    <option>Seleccionar...</option>
                    <option>Director/a</option>
                    <option>Secretario/a</option>
                    <option>Contador/a</option>
                    <option>Gerente Pedagógico/a</option>
                    <option>Otro</option>
                  </select>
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
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#2D3E82] text-white rounded-xl font-semibold"
                  >
                    💾 Guardar Admin.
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
