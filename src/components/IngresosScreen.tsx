import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, DollarSign, Plus, RefreshCw, Edit2, Printer, X, Eye } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface IngresosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Ingreso {
  id: number;
  alumno: string;
  concepto: string;
  mes: string;
  gestion: number;
  previsto: number;
  real: number;
  diferencia: number;
  fecha: string;
  metodo: string;
  estado: 'pagado' | 'pendiente' | 'parcial';
  recibo: string;
}

export function IngresosScreen({ user, onNavigate, onLogout }: IngresosScreenProps) {
  const [showModal, setShowModal] = useState(false);

  const ingresos: Ingreso[] = [
    {
      id: 1,
      alumno: 'Emily Mosqueira',
      concepto: 'Inscripción',
      mes: '-',
      gestion: 2026,
      previsto: 450,
      real: 450,
      diferencia: 0,
      fecha: '2026-03-09',
      metodo: 'Efectivo',
      estado: 'pagado',
      recibo: 'REC-001'
    },
    {
      id: 2,
      alumno: 'Juan Pérez',
      concepto: 'Mensualidad',
      mes: 'Marzo',
      gestion: 2026,
      previsto: 450,
      real: 450,
      diferencia: 0,
      fecha: '2026-03-05',
      metodo: 'Transferencia',
      estado: 'pagado',
      recibo: 'REC-002'
    },
    {
      id: 3,
      alumno: 'María García',
      concepto: 'Mensualidad',
      mes: 'Marzo',
      gestion: 2026,
      previsto: 450,
      real: 0,
      diferencia: -450,
      fecha: '-',
      metodo: '-',
      estado: 'pendiente',
      recibo: '-'
    },
    {
      id: 4,
      alumno: 'Luis Martínez',
      concepto: 'Transporte',
      mes: 'Marzo',
      gestion: 2026,
      previsto: 70,
      real: 70,
      diferencia: 0,
      fecha: '2026-03-10',
      metodo: 'QR',
      estado: 'pagado',
      recibo: 'REC-003'
    }
  ];

  const totalPrevisto = ingresos.reduce((sum, i) => sum + i.previsto, 0);
  const totalCobrado = ingresos.reduce((sum, i) => sum + i.real, 0);
  const totalPendiente = totalPrevisto - totalCobrado;
  const porcentajeCobrado = ((totalCobrado / totalPrevisto) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-[#10B981] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <DollarSign className="w-8 h-8" style={{ color: '#10B981' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Ingresos
              </h1>
            </div>
            
            <motion.button
              onClick={() => setShowModal(true)}
              className="flex items-center space-x-2 px-6 py-3 text-white rounded-xl font-semibold shadow-lg"
              style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Ingreso</span>
            </motion.button>
          </div>
        </div>

        {/* Filtros */}
        <motion.div
          className="bg-white rounded-2xl p-6 shadow-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Gestión: 2026</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Mes: Marzo</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Concepto: Todos</option>
              <option>Inscripción</option>
              <option>Mensualidad</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Estado: Todos</option>
            </select>
            <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-xl">
              <RefreshCw className="w-5 h-5" />
              <span>Refrescar</span>
            </button>
          </div>
        </motion.div>

        {/* Resumen */}
        <motion.div
          className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-2xl p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="text-xl font-bold mb-4">RESUMEN DEL MES - MARZO 2026</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm opacity-80">💵 Total Previsto</p>
              <p className="text-2xl font-bold">Bs. {totalPrevisto.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">✅ Total Cobrado</p>
              <p className="text-2xl font-bold">Bs. {totalCobrado.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">⏳ Pendiente</p>
              <p className="text-2xl font-bold">Bs. {totalPendiente.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">📊 % Cobrado</p>
              <p className="text-2xl font-bold">{porcentajeCobrado}%</p>
            </div>
          </div>
        </motion.div>

        {/* Tabla */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Alumno</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Concepto</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Mes</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Previsto</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Real</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Diferencia</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Fecha</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Método</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Estado</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Recibo</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {ingresos.map((ingreso, index) => (
                  <motion.tr
                    key={ingreso.id}
                    className={`hover:bg-gray-50 transition-colors ${
                      ingreso.estado === 'pagado' ? 'bg-green-50' : 
                      ingreso.estado === 'pendiente' ? 'bg-yellow-50' : ''
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <td className="px-4 py-3 text-sm text-gray-900">{ingreso.alumno}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{ingreso.concepto}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">{ingreso.mes}</td>
                    <td className="px-4 py-3 text-sm font-medium">{ingreso.previsto.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm font-medium">{ingreso.real.toFixed(2)}</td>
                    <td className={`px-4 py-3 text-sm font-medium ${
                      ingreso.diferencia === 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {ingreso.diferencia.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {ingreso.fecha !== '-' ? new Date(ingreso.fecha).toLocaleDateString('es-ES') : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">{ingreso.metodo}</td>
                    <td className="px-4 py-3">
                      {ingreso.estado === 'pagado' && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          ✅ Pagado
                        </span>
                      )}
                      {ingreso.estado === 'pendiente' && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                          ⏳ Pendiente
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{ingreso.recibo}</td>
                    <td className="px-4 py-3">
                      <div className="flex space-x-1">
                        <button className="p-1.5 hover:bg-blue-50 rounded">
                          <Eye className="w-4 h-4 text-gray-400" />
                        </button>
                        <button className="p-1.5 hover:bg-blue-50 rounded">
                          <Edit2 className="w-4 h-4 text-gray-400" />
                        </button>
                        {ingreso.estado === 'pagado' && (
                          <button className="p-1.5 hover:bg-blue-50 rounded">
                            <Printer className="w-4 h-4 text-gray-400" />
                          </button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
                <tr className="bg-gray-100 font-bold">
                  <td colSpan={3} className="px-4 py-3 text-sm">TOTALES:</td>
                  <td className="px-4 py-3 text-sm">{totalPrevisto.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm">{totalCobrado.toFixed(2)}</td>
                  <td className="px-4 py-3 text-sm text-red-600">{(totalCobrado - totalPrevisto).toFixed(2)}</td>
                  <td colSpan={5}></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex space-x-3 p-4 border-t border-gray-200">
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">
              <span>⬇️</span>
              <span>Exportar a Excel</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">
              <Printer className="w-4 h-4" />
              <span>Imprimir</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Modal Nuevo Ingreso */}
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
                <h2 className="text-2xl font-bold text-gray-900">💰 Registrar Nuevo Ingreso</h2>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Buscar alumno *</label>
                  <input
                    type="text"
                    placeholder="Escribir nombre o código..."
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Concepto de ingreso *</label>
                  <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#10B981]">
                    <option>Seleccionar...</option>
                    <option>Inscripción</option>
                    <option>Mensualidad</option>
                    <option>Transporte</option>
                    <option>Material</option>
                    <option>Refrigerio</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Gestión *</label>
                    <input type="number" value="2026" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Mes</label>
                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl">
                      <option>Marzo</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Monto previsto</label>
                    <input type="number" placeholder="450.00" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Monto pagado *</label>
                    <input type="number" placeholder="450.00" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl" />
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
                  <input
                    type="text"
                    placeholder="REC-2026-015"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl"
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
                    className="flex-1 px-6 py-3 text-white rounded-xl font-semibold"
                    style={{ background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)' }}
                  >
                    💾 Guardar Ingreso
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
