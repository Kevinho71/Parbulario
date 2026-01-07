import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, TrendingDown, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';

interface EgresosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Egreso {
  id: number;
  concepto: string;
  categoria: string;
  mes: string;
  gestion: number;
  previsto: number;
  real: number;
  diferencia: number;
  fecha: string;
}

export function EgresosScreen({ user, onNavigate, onLogout }: EgresosScreenProps) {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['Infraestructura']);

  const egresos: Egreso[] = [
    { id: 1, concepto: 'Reparación techo', categoria: 'Infraestructura', mes: 'Marzo', gestion: 2026, previsto: 500, real: 400, diferencia: -100, fecha: '2026-03-05' },
    { id: 2, concepto: 'Pintura exterior', categoria: 'Infraestructura', mes: 'Marzo', gestion: 2026, previsto: 700, real: 600, diferencia: -100, fecha: '2026-03-12' },
    { id: 3, concepto: 'Salarios profesores', categoria: 'Recursos Humanos', mes: 'Marzo', gestion: 2026, previsto: 3500, real: 3500, diferencia: 0, fecha: '2026-03-30' },
    { id: 4, concepto: 'Material didáctico', categoria: 'Materiales', mes: 'Marzo', gestion: 2026, previsto: 800, real: 750, diferencia: -50, fecha: '2026-03-15' }
  ];

  const categorias = Array.from(new Set(egresos.map(e => e.categoria)));

  const getCategoriaTotals = (categoria: string) => {
    const catEgresos = egresos.filter(e => e.categoria === categoria);
    return {
      previsto: catEgresos.reduce((sum, e) => sum + e.previsto, 0),
      real: catEgresos.reduce((sum, e) => sum + e.real, 0),
      diferencia: catEgresos.reduce((sum, e) => sum + e.diferencia, 0)
    };
  };

  const toggleCategory = (categoria: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoria)
        ? prev.filter(c => c !== categoria)
        : [...prev, categoria]
    );
  };

  const totalPrevisto = egresos.reduce((sum, e) => sum + e.previsto, 0);
  const totalGastado = egresos.reduce((sum, e) => sum + e.real, 0);
  const totalDiferencia = egresos.reduce((sum, e) => sum + e.diferencia, 0);
  const porcentajeEjecutado = ((totalGastado / totalPrevisto) * 100).toFixed(1);

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center text-gray-600 hover:text-[#F97316] mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Dashboard
          </button>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <TrendingDown className="w-8 h-8" style={{ color: '#F97316' }} />
              <h1 className="text-3xl" style={{ fontWeight: 900 }}>
                Gestión de Egresos
              </h1>
            </div>
            
            <motion.button
              className="flex items-center space-x-2 px-6 py-3 text-white rounded-xl font-semibold shadow-lg"
              style={{ background: 'linear-gradient(135deg, #F97316 0%, #EA580C 100%)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span>Nuevo Egreso</span>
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
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Gestión: 2026</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Mes: Marzo</option>
            </select>
            <select className="px-4 py-3 border-2 border-gray-200 rounded-xl">
              <option>Categoría: Todas</option>
            </select>
          </div>
        </motion.div>

        {/* Resumen */}
        <motion.div
          className="bg-gradient-to-r from-[#F97316] to-[#EA580C] text-white rounded-2xl p-6 mb-6"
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
              <p className="text-sm opacity-80">💸 Total Gastado</p>
              <p className="text-2xl font-bold">Bs. {totalGastado.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">📊 Diferencia</p>
              <p className="text-2xl font-bold">Bs. {totalDiferencia.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">% Ejecutado</p>
              <p className="text-2xl font-bold">{porcentajeEjecutado}%</p>
            </div>
          </div>
        </motion.div>

        {/* Tabla agrupada por categorías */}
        <motion.div
          className="bg-white rounded-2xl shadow-sm overflow-hidden"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="overflow-x-auto">
            {categorias.map((categoria, catIndex) => {
              const isExpanded = expandedCategories.includes(categoria);
              const totals = getCategoriaTotals(categoria);
              
              return (
                <div key={categoria}>
                  <button
                    onClick={() => toggleCategory(categoria)}
                    className="w-full px-6 py-4 bg-gradient-to-r from-orange-50 to-orange-100 hover:from-orange-100 hover:to-orange-200 flex items-center justify-between transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      {isExpanded ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
                      <span className="font-bold text-lg">🏢 {categoria.toUpperCase()}</span>
                    </div>
                    <div className="flex space-x-8 text-sm">
                      <span>Previsto: <strong>Bs. {totals.previsto}</strong></span>
                      <span>Real: <strong>Bs. {totals.real}</strong></span>
                      <span>Dif: <strong>Bs. {totals.diferencia}</strong></span>
                    </div>
                  </button>

                  {isExpanded && (
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Concepto</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Mes</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Gestión</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Previsto</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Real</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Diferencia</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Fecha Pago</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Acciones</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {egresos
                          .filter(e => e.categoria === categoria)
                          .map((egreso, index) => (
                            <motion.tr
                              key={egreso.id}
                              className="hover:bg-gray-50"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <td className="px-6 py-3 text-sm text-gray-900">{egreso.concepto}</td>
                              <td className="px-6 py-3 text-sm text-gray-700">{egreso.mes}</td>
                              <td className="px-6 py-3 text-sm text-gray-700">{egreso.gestion}</td>
                              <td className="px-6 py-3 text-sm font-medium">{egreso.previsto.toFixed(2)}</td>
                              <td className="px-6 py-3 text-sm font-medium">{egreso.real.toFixed(2)}</td>
                              <td className={`px-6 py-3 text-sm font-medium ${
                                egreso.diferencia < 0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {egreso.diferencia.toFixed(2)}
                              </td>
                              <td className="px-6 py-3 text-sm text-gray-600">
                                {new Date(egreso.fecha).toLocaleDateString('es-ES')}
                              </td>
                              <td className="px-6 py-3">
                                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                                  Editar
                                </button>
                              </td>
                            </motion.tr>
                          ))}
                      </tbody>
                    </table>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
