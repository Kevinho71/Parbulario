import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Users, Plus, Search, RefreshCw, Edit2, Trash2, X, Eye, EyeOff } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface UsuariosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface UsuarioData {
  id: number;
  username: string;
  nombreCompleto: string;
  roles: string[];
  celular: string;
  activo: boolean;
}

export function UsuariosScreen({ user, onNavigate, onLogout }: UsuariosScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRol, setFilterRol] = useState('todos');
  const [filterEstado, setFilterEstado] = useState('todos');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Datos mock
  const [usuarios, setUsuarios] = useState<UsuarioData[]>([
    {
      id: 1,
      username: 'jperez',
      nombreCompleto: 'Juan Pérez López',
      roles: ['Administrador'],
      celular: '+591 71234567',
      activo: true
    },
    {
      id: 2,
      username: 'mgarcia',
      nombreCompleto: 'María García',
      roles: ['Secretaria'],
      celular: '+591 72345678',
      activo: true
    },
    {
      id: 3,
      username: 'lmartinez',
      nombreCompleto: 'Luis Martínez',
      roles: ['Profesor'],
      celular: '+591 73456789',
      activo: false
    },
    {
      id: 4,
      username: 'alopez',
      nombreCompleto: 'Ana López',
      roles: ['Contador', 'Secretaria'],
      celular: '+591 74567890',
      activo: true
    }
  ]);

  const filteredUsuarios = usuarios.filter(u => {
    const matchesSearch = u.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRol = filterRol === 'todos' || u.roles.some(r => r.toLowerCase() === filterRol.toLowerCase());
    const matchesEstado = filterEstado === 'todos' || 
                         (filterEstado === 'activo' && u.activo) ||
                         (filterEstado === 'inactivo' && !u.activo);
    return matchesSearch && matchesRol && matchesEstado;
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb y título */}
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
              <Users className="w-8 h-8" style={{ color: '#8B5CF6' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900, color: '#111827' }}>
                Gestión de Usuarios
              </h1>
            </div>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#2D3E82] text-white rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Usuario</span>
            </motion.button>
          </div>
        </div>

        {/* Filtros */}
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o usuario..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors"
                />
              </div>
            </div>
            
            <select
              value={filterRol}
              onChange={(e) => setFilterRol(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors"
            >
              <option value="todos">Todos los roles</option>
              <option value="administrador">Administrador</option>
              <option value="profesor">Profesor</option>
              <option value="secretaria">Secretaria</option>
              <option value="contador">Contador</option>
            </select>
            
            <div className="flex space-x-2">
              <select
                value={filterEstado}
                onChange={(e) => setFilterEstado(e.target.value)}
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors"
              >
                <option value="todos">Todos</option>
                <option value="activo">Activos</option>
                <option value="inactivo">Inactivos</option>
              </select>
              
              <button
                className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                title="Refrescar"
              >
                <RefreshCw className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tabla */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Avatar</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Usuario</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Nombre Completo</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Rol(es)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Celular</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Estado</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsuarios.map((usuario, index) => (
                  <motion.tr
                    key={usuario.id}
                    className="hover:bg-gray-50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="px-6 py-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#2D3E82] rounded-full flex items-center justify-center text-white font-semibold">
                        {usuario.nombreCompleto.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{usuario.username}</td>
                    <td className="px-6 py-4 text-gray-700">{usuario.nombreCompleto}</td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {usuario.roles.map((rol, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 text-xs rounded-full"
                            style={{ backgroundColor: '#F3E8FF', color: '#8B5CF6' }}
                          >
                            {rol}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600">{usuario.celular}</td>
                    <td className="px-6 py-4">
                      {usuario.activo ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                          ✓ Activo
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm font-medium">
                          ⭕ Inactivo
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button
                          className="p-2 hover:bg-blue-50 rounded-lg transition-colors group"
                          title="Ver detalles"
                        >
                          <Edit2 className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                        </button>
                        <button
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4 text-gray-400 group-hover:text-red-600" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>

      {/* Modal: Nuevo Usuario */}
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
                <h2 className="text-2xl font-bold text-gray-900">✨ Nuevo Usuario</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre de usuario *
                  </label>
                  <input
                    type="text"
                    placeholder="username"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contraseña *
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirmar contraseña *
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors pr-12"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Vincular a persona *
                  </label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#8B5CF6] transition-colors">
                    <option>Buscar persona...</option>
                    <option>Juan Pérez López</option>
                    <option>María García</option>
                    <option>Luis Martínez</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Roles (seleccionar uno o más):
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Administrador', 'Profesor', 'Secretaria', 'Contador', 'Director'].map(rol => (
                      <label key={rol} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-[#8B5CF6] border-gray-300 rounded focus:ring-[#8B5CF6]"
                        />
                        <span className="text-sm text-gray-700">{rol}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-sm font-semibold text-gray-700">Usuario activo</span>
                  <label className="relative inline-block w-14 h-8">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#10B981]"></div>
                  </label>
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#2D3E82] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                  >
                    💾 Guardar Usuario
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
