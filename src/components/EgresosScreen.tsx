import React, { useState } from 'react';
import { ArrowLeft, TrendingDown, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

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
  const [showModal, setShowModal] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<string[]>(['Infraestructura']);
  const [filterGestion, setFilterGestion] = useState('2026');
  const [filterMes, setFilterMes] = useState('marzo');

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

  const handleSave = () => {
    toast.success('Egreso registrado', {
      description: 'El gasto se ha guardado correctamente'
    });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <Button
              variant="ghost"
              onClick={() => onNavigate('dashboard')}
              className="mb-2"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Dashboard
            </Button>
            <div className="flex items-center gap-3">
              <TrendingDown className="w-8 h-8 text-orange-600" />
              <div>
                <h1 className="text-3xl font-bold">Gestión de Egresos</h1>
                <p className="text-sm text-muted-foreground">
                  Control de gastos y pagos realizados
                </p>
              </div>
            </div>
          </div>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2">
                <Plus className="w-5 h-5" />
                Nuevo Egreso
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Egreso</DialogTitle>
                <DialogDescription>
                  Completa la información del gasto realizado
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="concepto">Concepto *</Label>
                  <Input id="concepto" placeholder="Descripción del gasto" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="categoria">Categoría *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="infraestructura">Infraestructura</SelectItem>
                        <SelectItem value="recursos-humanos">Recursos Humanos</SelectItem>
                        <SelectItem value="materiales">Materiales</SelectItem>
                        <SelectItem value="servicios">Servicios Básicos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="monto">Monto (Bs) *</Label>
                    <Input id="monto" type="number" placeholder="500" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fecha">Fecha *</Label>
                    <Input id="fecha" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="previsto">Presupuestado (Bs)</Label>
                    <Input id="previsto" type="number" placeholder="600" />
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave}>
                  Guardar Egreso
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select value={filterGestion} onValueChange={setFilterGestion}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">Gestión: 2026</SelectItem>
                  <SelectItem value="2025">Gestión: 2025</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterMes} onValueChange={setFilterMes}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="marzo">Mes: Marzo</SelectItem>
                  <SelectItem value="abril">Mes: Abril</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Categoría: Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas</SelectItem>
                  <SelectItem value="infraestructura">Infraestructura</SelectItem>
                  <SelectItem value="recursos-humanos">Recursos Humanos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Resumen */}
        <Card className="border-l-4 border-l-orange-600">
          <CardHeader>
            <CardTitle>RESUMEN DEL MES - MARZO 2026</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <span>💵</span>
                  <span>Total Previsto</span>
                </p>
                <p className="text-2xl font-bold text-gray-900">Bs. {totalPrevisto.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <span>💸</span>
                  <span>Total Gastado</span>
                </p>
                <p className="text-2xl font-bold text-gray-900">Bs. {totalGastado.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <span>📊</span>
                  <span>Diferencia</span>
                </p>
                <p className="text-2xl font-bold text-gray-900">Bs. {totalDiferencia.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">% Ejecutado</p>
                <p className="text-2xl font-bold text-gray-900">{porcentajeEjecutado}%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabla agrupada por categorías */}
        <Card>
          <CardHeader>
            <CardTitle>Egresos por Categoría</CardTitle>
            <CardDescription>
              Gastos organizados por categoría presupuestaria
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {categorias.map((categoria) => {
              const isExpanded = expandedCategories.includes(categoria);
              const totals = getCategoriaTotals(categoria);
              const categoryEgresos = egresos.filter(e => e.categoria === categoria);

              return (
                <div key={categoria} className="border rounded-lg overflow-hidden">
                  {/* Encabezado de categoría */}
                  <button
                    onClick={() => toggleCategory(categoria)}
                    className="w-full px-4 py-3 bg-muted hover:bg-muted/80 transition-colors flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                      <span className="font-semibold">{categoria}</span>
                      <Badge variant="outline">{categoryEgresos.length} egresos</Badge>
                    </div>
                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-muted-foreground">Previsto: </span>
                        <span className="font-semibold">Bs. {totals.previsto.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Real: </span>
                        <span className="font-semibold">Bs. {totals.real.toLocaleString()}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Diferencia: </span>
                        <span className={`font-semibold ${totals.diferencia < 0 ? 'text-green-600' : 'text-red-600'}`}>
                          Bs. {totals.diferencia.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </button>

                  {/* Tabla de egresos */}
                  {isExpanded && (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Concepto</TableHead>
                          <TableHead>Mes</TableHead>
                          <TableHead className="text-right">Previsto</TableHead>
                          <TableHead className="text-right">Real</TableHead>
                          <TableHead className="text-right">Diferencia</TableHead>
                          <TableHead>Fecha</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {categoryEgresos.map((egreso) => (
                          <TableRow key={egreso.id}>
                            <TableCell className="font-medium">{egreso.concepto}</TableCell>
                            <TableCell>{egreso.mes}</TableCell>
                            <TableCell className="text-right">Bs. {egreso.previsto}</TableCell>
                            <TableCell className="text-right font-semibold">Bs. {egreso.real}</TableCell>
                            <TableCell className={`text-right ${egreso.diferencia < 0 ? 'text-green-600' : 'text-red-600'}`}>
                              Bs. {egreso.diferencia}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground">{egreso.fecha}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

