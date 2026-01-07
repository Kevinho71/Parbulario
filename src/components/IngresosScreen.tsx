import React, { useState } from 'react';
import { ArrowLeft, DollarSign, Plus, Printer, Eye } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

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
  const [filterGestion, setFilterGestion] = useState('2026');
  const [filterMes, setFilterMes] = useState('marzo');
  const [filterConcepto, setFilterConcepto] = useState('todos');
  const [filterEstado, setFilterEstado] = useState('todos');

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

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'pagado':
        return <Badge variant="default">{estado}</Badge>;
      case 'pendiente':
        return <Badge variant="destructive">{estado}</Badge>;
      case 'parcial':
        return <Badge variant="secondary">{estado}</Badge>;
      default:
        return <Badge>{estado}</Badge>;
    }
  };

  const handleSave = () => {
    toast.success('Ingreso registrado', {
      description: 'El ingreso se ha guardado correctamente'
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
              <DollarSign className="w-8 h-8 text-emerald-600" />
              <div>
                <h1 className="text-3xl font-bold">Gestión de Ingresos</h1>
                <p className="text-sm text-muted-foreground">
                  Control de cobros y pagos recibidos
                </p>
              </div>
            </div>
          </div>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2">
                <Plus className="w-5 h-5" />
                Nuevo Ingreso
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Ingreso</DialogTitle>
                <DialogDescription>
                  Completa la información del ingreso recibido
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="alumno">Alumno *</Label>
                    <Input id="alumno" placeholder="Nombre del alumno" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="concepto">Concepto *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="inscripcion">Inscripción</SelectItem>
                        <SelectItem value="mensualidad">Mensualidad</SelectItem>
                        <SelectItem value="transporte">Transporte</SelectItem>
                        <SelectItem value="materiales">Materiales</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="monto">Monto (Bs) *</Label>
                    <Input id="monto" type="number" placeholder="450" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fecha">Fecha *</Label>
                    <Input id="fecha" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="metodo">Método de Pago *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="efectivo">Efectivo</SelectItem>
                        <SelectItem value="transferencia">Transferencia</SelectItem>
                        <SelectItem value="qr">QR</SelectItem>
                        <SelectItem value="tarjeta">Tarjeta</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="observaciones">Observaciones</Label>
                  <Input id="observaciones" placeholder="Información adicional" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave}>
                  Guardar Ingreso
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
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
              <Select value={filterConcepto} onValueChange={setFilterConcepto}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Concepto: Todos</SelectItem>
                  <SelectItem value="inscripcion">Inscripción</SelectItem>
                  <SelectItem value="mensualidad">Mensualidad</SelectItem>
                  <SelectItem value="transporte">Transporte</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterEstado} onValueChange={setFilterEstado}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Estado: Todos</SelectItem>
                  <SelectItem value="pagado">Pagados</SelectItem>
                  <SelectItem value="pendiente">Pendientes</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Resumen */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-emerald-600">
            <CardHeader className="pb-2">
              <CardDescription className="text-emerald-600 flex items-center gap-2">
                <span>💵</span>
                <span>Total Previsto</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">Bs. {totalPrevisto.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-blue-600">
            <CardHeader className="pb-2">
              <CardDescription className="text-blue-600 flex items-center gap-2">
                <span>💰</span>
                <span>Total Cobrado</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">Bs. {totalCobrado.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-orange-600">
            <CardHeader className="pb-2">
              <CardDescription className="text-orange-600 flex items-center gap-2">
                <span>⏳</span>
                <span>Pendiente</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">Bs. {totalPendiente.toLocaleString()}</p>
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-purple-600">
            <CardHeader className="pb-2">
              <CardDescription className="text-purple-600 flex items-center gap-2">
                <span>📊</span>
                <span>% Cobrado</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{porcentajeCobrado}%</p>
            </CardContent>
          </Card>
        </div>

        {/* Tabla de Ingresos */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Registro de Ingresos - Marzo 2026</CardTitle>
                <CardDescription>
                  Detalle de todos los pagos recibidos
                </CardDescription>
              </div>
              <Button variant="outline" className="gap-2">
                <Printer className="w-4 h-4" />
                Imprimir
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Alumno</TableHead>
                  <TableHead>Concepto</TableHead>
                  <TableHead>Mes</TableHead>
                  <TableHead className="text-right">Previsto</TableHead>
                  <TableHead className="text-right">Real</TableHead>
                  <TableHead className="text-right">Diferencia</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Recibo</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ingresos.map((ingreso) => (
                  <TableRow key={ingreso.id}>
                    <TableCell className="font-medium">{ingreso.alumno}</TableCell>
                    <TableCell>{ingreso.concepto}</TableCell>
                    <TableCell>{ingreso.mes}</TableCell>
                    <TableCell className="text-right">Bs. {ingreso.previsto}</TableCell>
                    <TableCell className="text-right font-semibold">Bs. {ingreso.real}</TableCell>
                    <TableCell className={`text-right ${ingreso.diferencia < 0 ? 'text-red-600' : 'text-green-600'}`}>
                      Bs. {ingreso.diferencia}
                    </TableCell>
                    <TableCell className="text-sm">{ingreso.fecha}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{ingreso.metodo}</Badge>
                    </TableCell>
                    <TableCell>
                      {getEstadoBadge(ingreso.estado)}
                    </TableCell>
                    <TableCell className="font-mono text-sm">{ingreso.recibo}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" title="Ver recibo">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

