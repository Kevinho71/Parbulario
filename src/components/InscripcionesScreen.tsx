import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, FileText, Plus, Eye, Edit2, X, ArrowRight } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface InscripcionesScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Inscripcion {
  id: number;
  fecha: string;
  alumno: string;
  sala: string;
  estado: string;
  pagado: boolean;
  monto: number;
}

export function InscripcionesScreen({ user, onNavigate, onLogout }: InscripcionesScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(1);

  const inscripciones: Inscripcion[] = [
    { id: 1, fecha: '2026-03-09', alumno: 'Emily Joselyn Mosqueira Loza', sala: 'Preescolar', estado: 'activo', pagado: true, monto: 450 },
    { id: 2, fecha: '2026-03-12', alumno: 'Juan Carlos Pérez', sala: 'Sala 3 años', estado: 'activo', pagado: false, monto: 450 },
    { id: 3, fecha: '2026-03-15', alumno: 'María García López', sala: 'Sala 4 años', estado: 'activo', pagado: true, monto: 450 }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-[#FBBF24] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8" style={{ color: '#FBBF24' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Inscripciones
              </h1>
            </div>
            
            <motion.button
              onClick={() => {
                setShowModal(true);
                setModalStep(1);
              }}
              className="flex items-center space-x-2 px-6 py-3 text-white rounded-xl font-semibold shadow-lg"
              style={{ background: 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nueva Inscripción</span>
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
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FBBF24]">
              <option>Gestión: 2026</option>
              <option>2025</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FBBF24]">
              <option>Sala: Todas</option>
              <option>Preescolar</option>
              <option>Sala 3 años</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#FBBF24]">
              <option>Estado: Todos</option>
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">MARZO 2026</h2>
            <p className="text-gray-600">({inscripciones.length} inscripciones)</p>
          </div>

          {inscripciones.map((inscripcion, index) => (
            <motion.div
              key={inscripcion.id}
              className="flex items-start space-x-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#FBBF24' }}></div>
                {index < inscripciones.length - 1 && (
                  <div className="w-0.5 h-20 bg-gray-300 mt-2"></div>
                )}
              </div>

              <div className="flex-1 bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-sm text-gray-500">
                        {new Date(inscripcion.fecha).toLocaleDateString('es-ES')}
                      </span>
                      {inscripcion.pagado ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                          ✅ Pagado
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs">
                          ⏳ Pendiente
                        </span>
                      )}
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{inscripcion.alumno}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p>Sala: <span className="font-semibold">{inscripcion.sala}</span></p>
                      <p>Estado: <span className="font-semibold text-green-600">{inscripcion.estado}</span></p>
                      <p>Pago inscripción: <span className="font-semibold">Bs. {inscripcion.monto}</span></p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="p-2 hover:bg-blue-50 rounded-lg">
                      <Eye className="w-5 h-5 text-gray-400 hover:text-blue-600" />
                    </button>
                    <button className="p-2 hover:bg-blue-50 rounded-lg">
                      <Edit2 className="w-5 h-5 text-gray-400 hover:text-blue-600" />
                    </button>
                  </div>
                </div>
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
              className="bg-white rounded-3xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">🎨 FORMULARIO DE INSCRIPCIÓN 2026</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-center space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${modalStep === 1 ? 'bg-[#FBBF24] text-white' : 'bg-gray-200'}`}>
                    1
                  </div>
                  <div className="w-24 h-1 bg-gray-200"></div>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${modalStep === 2 ? 'bg-[#FBBF24] text-white' : 'bg-gray-200'}`}>
                    2
                  </div>
                </div>
                <div className="flex justify-around mt-2 text-sm text-gray-600">
                  <span>Datos</span>
                  <span>Pago</span>
                </div>
              </div>

              {modalStep === 1 && (
                <form className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Buscar alumno *</label>
                    <input
                      type="text"
                      placeholder="Escribir nombre o código..."
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Gestión *</label>
                      <input type="number" value="2026" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Sala *</label>
                      <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl">
                        <option>Preescolar</option>
                        <option>Sala 3 años</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Fecha de inscripción *</label>
                    <input type="date" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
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
                      type="button"
                      onClick={() => setModalStep(2)}
                      className="flex-1 px-6 py-3 text-white rounded-xl font-semibold flex items-center justify-center space-x-2"
                      style={{ background: 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)' }}
                    >
                      <span>Siguiente: Pago</span>
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              )}

              {modalStep === 2 && (
                <form className="space-y-5">
                  <div className="bg-blue-50 p-4 rounded-xl mb-4">
                    <p className="text-sm"><strong>Alumno:</strong> Emily Joselyn Mosqueira Loza</p>
                    <p className="text-sm"><strong>Sala:</strong> Preescolar</p>
                    <p className="text-sm"><strong>Gestión:</strong> 2026</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Monto previsto</label>
                      <input type="number" value="450" className="w-full px-4 py-3 bg-gray-100 border-2 border-gray-200 rounded-xl" readOnly />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Monto pagado *</label>
                      <input type="number" value="450" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Método de pago *</label>
                    <div className="flex space-x-4">
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="metodo" defaultChecked />
                        <span>Efectivo</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="metodo" />
                        <span>Transferencia</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input type="radio" name="metodo" />
                        <span>QR</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Número de recibo *</label>
                    <input type="text" placeholder="REC-2026-001" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setModalStep(1)}
                      className="flex-1 px-6 py-3 border-2 border-gray-200 text-gray-700 rounded-xl font-semibold"
                    >
                      ← Atrás
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 text-white rounded-xl font-semibold"
                      style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                    >
                      ✅ Guardar Inscripción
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
