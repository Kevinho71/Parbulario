import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, GraduationCap, Plus, Search, Eye, Edit2, X, Calendar, MapPin, Home, Phone } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface AlumnosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Alumno {
  id: number;
  codigo: string;
  primerNombre: string;
  segundoNombre?: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  fechaNacimiento: string;
  lugarNacimiento: string;
  domicilio: string;
  celular: string;
  sala: string;
  estado: 'activo' | 'inactivo';
}

export function AlumnosScreen({ user, onNavigate, onLogout }: AlumnosScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSala, setFilterSala] = useState('todas');
  const [modalStep, setModalStep] = useState(1);

  // Datos mock
  const alumnos: Alumno[] = [
    {
      id: 1,
      codigo: 'COD-2016-001',
      primerNombre: 'Emily',
      segundoNombre: 'Joselyn',
      apellidoPaterno: 'Mosqueira',
      apellidoMaterno: 'Loza',
      fechaNacimiento: '2016-09-30',
      lugarNacimiento: 'Cochabamba',
      domicilio: 'Av. América #123',
      celular: '+591 71234567',
      sala: 'Preescolar',
      estado: 'activo'
    },
    {
      id: 2,
      codigo: 'COD-2017-005',
      primerNombre: 'Juan',
      segundoNombre: 'Carlos',
      apellidoPaterno: 'Pérez',
      apellidoMaterno: 'Gómez',
      fechaNacimiento: '2017-03-15',
      lugarNacimiento: 'Cochabamba',
      domicilio: 'Calle Bolívar #456',
      celular: '+591 72345678',
      sala: 'Sala 3 años',
      estado: 'activo'
    },
    {
      id: 3,
      codigo: 'COD-2018-012',
      primerNombre: 'María',
      apellidoPaterno: 'García',
      apellidoMaterno: 'López',
      fechaNacimiento: '2018-07-20',
      lugarNacimiento: 'Cochabamba',
      domicilio: 'Av. Heroínas #789',
      celular: '+591 73456789',
      sala: 'Sala 4 años',
      estado: 'activo'
    },
    {
      id: 4,
      codigo: 'COD-2019-008',
      primerNombre: 'Luis',
      segundoNombre: 'Fernando',
      apellidoPaterno: 'Martínez',
      apellidoMaterno: 'Ruiz',
      fechaNacimiento: '2019-01-10',
      lugarNacimiento: 'Cochabamba',
      domicilio: 'Calle Sucre #321',
      celular: '+591 74567890',
      sala: 'Sala 5 años',
      estado: 'activo'
    }
  ];

  const calcularEdad = (fechaNacimiento: string) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    const años = hoy.getFullYear() - nacimiento.getFullYear();
    const meses = hoy.getMonth() - nacimiento.getMonth();
    
    if (meses < 0) {
      return `${años - 1} años, ${12 + meses} meses`;
    }
    return `${años} años, ${meses} meses`;
  };

  const filteredAlumnos = alumnos.filter(a => {
    const matchesSearch = a.primerNombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         a.apellidoPaterno.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         a.codigo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSala = filterSala === 'todas' || a.sala === filterSala;
    return matchesSearch && matchesSala;
  });

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb y título */}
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
              <GraduationCap className="w-8 h-8" style={{ color: '#2D3E82' }} />
              <div>
                <h1 className="text-3xl" style={{ fontWeight: 900, color: '#111827' }}>
                  Gestión de Alumnos
                </h1>
                <p className="text-gray-500 text-sm">({filteredAlumnos.length} alumnos)</p>
              </div>
            </div>
            
            <motion.button
              onClick={() => {
                setShowModal(true);
                setModalStep(1);
              }}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-[#2D3E82] to-[#1e40af] text-white rounded-xl font-semibold shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Alumno</span>
            </motion.button>
          </div>
        </div>

        {/* Filtros */}
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar por nombre o código..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                />
              </div>
            </div>
            
            <select
              value={filterSala}
              onChange={(e) => setFilterSala(e.target.value)}
              className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
            >
              <option value="todas">Todas las salas</option>
              <option value="Preescolar">Preescolar</option>
              <option value="Sala 3 años">Sala 3 años</option>
              <option value="Sala 4 años">Sala 4 años</option>
              <option value="Sala 5 años">Sala 5 años</option>
            </select>
          </div>
        </motion.div>

        {/* Grid de Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAlumnos.map((alumno, index) => (
            <motion.div
              key={alumno.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all border-2 border-transparent hover:border-[#2D3E82]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
            >
              {/* Avatar */}
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-[#2D3E82] to-[#1e40af] rounded-full flex items-center justify-center text-white text-3xl shadow-lg">
                  👦
                </div>
              </div>

              {/* Nombre */}
              <div className="text-center mb-4">
                <h3 className="font-bold text-lg text-gray-900">
                  {alumno.primerNombre} {alumno.segundoNombre}
                </h3>
                <p className="text-gray-700">
                  {alumno.apellidoPaterno} {alumno.apellidoMaterno}
                </p>
              </div>

              {/* Información */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center text-gray-600">
                  <span className="mr-2">📋</span>
                  <span>{alumno.codigo}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{new Date(alumno.fechaNacimiento).toLocaleDateString('es-ES')}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <span className="mr-2">📅</span>
                  <span>{calcularEdad(alumno.fechaNacimiento)}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="truncate">{alumno.lugarNacimiento}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Home className="w-4 h-4 mr-2" />
                  <span className="truncate">{alumno.domicilio}</span>
                </div>
              </div>

              {/* Sala y Estado */}
              <div className="mb-4">
                <div className="flex items-center justify-center text-sm mb-2">
                  <span className="mr-2">🏫</span>
                  <span className="font-semibold text-[#2D3E82]">{alumno.sala}</span>
                </div>
                <div className="flex justify-center">
                  {alumno.estado === 'activo' ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                      📊 Activo
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                      ⭕ Inactivo
                    </span>
                  )}
                </div>
              </div>

              {/* Botones */}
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

      {/* Modal: Nuevo Alumno */}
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
              className="bg-white rounded-3xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">🎨 Registro de Nuevo Alumno</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {modalStep === 1 && (
                <form className="space-y-6">
                  {/* Datos generales */}
                  <div className="border-2 border-gray-200 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-4 text-gray-900">📋 DATOS GENERALES DEL MENOR</h3>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Primer nombre *
                        </label>
                        <input
                          type="text"
                          placeholder="Emily"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Segundo nombre
                        </label>
                        <input
                          type="text"
                          placeholder="Joselyn"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Apellido paterno *
                        </label>
                        <input
                          type="text"
                          placeholder="Mosqueira"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Apellido materno *
                        </label>
                        <input
                          type="text"
                          placeholder="Loza"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Código * (auto COD-2026-XXX)
                      </label>
                      <input
                        type="text"
                        placeholder="COD-2026-015"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Fecha nacimiento *
                        </label>
                        <input
                          type="date"
                          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Edad actual
                        </label>
                        <div className="px-4 py-3 bg-gray-50 rounded-xl text-gray-600">
                          9 años, 3 meses
                        </div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Lugar de nacimiento
                      </label>
                      <input
                        type="text"
                        placeholder="Cochabamba"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                      />
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Domicilio
                      </label>
                      <input
                        type="text"
                        placeholder="Av. América #123, Zona Norte"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Celular (contacto)
                      </label>
                      <input
                        type="tel"
                        placeholder="+591 71234567"
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Datos de padres */}
                  <div className="border-2 border-gray-200 rounded-xl p-6">
                    <h3 className="font-bold text-lg mb-4 text-gray-900">👨‍👩‍👦 DATOS DE LOS PADRES/APODERADOS</h3>
                    
                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        PADRE:
                      </label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors">
                        <option>Buscar persona existente o crear nueva ▼</option>
                        <option>Juan Gabriel Mosqueira Carrillo</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        MADRE:
                      </label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#2D3E82] transition-colors">
                        <option>Buscar persona existente o crear nueva ▼</option>
                        <option>Wendy Paola Loza</option>
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Apoderado principal:
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="apoderado" className="w-4 h-4" />
                          <span>Padre</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="apoderado" className="w-4 h-4" defaultChecked />
                          <span>Madre</span>
                        </label>
                        <label className="flex items-center space-x-2">
                          <input type="radio" name="apoderado" className="w-4 h-4" />
                          <span>Otro</span>
                        </label>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="text-[#2D3E82] font-semibold hover:underline"
                    >
                      + Agregar otro apoderado
                    </button>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowModal(false)}
                      className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-[#2D3E82] to-[#1e40af] text-white rounded-xl font-semibold hover:shadow-lg transition-all"
                    >
                      💾 Guardar Alumno
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
