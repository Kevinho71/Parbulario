import React, { useState } from 'react';
import { ArrowLeft, Building2, Plus, Users } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { toast } from 'sonner';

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
  profesores: string[];
  edad: string;
}

export function SalasScreen({ user, onNavigate, onLogout }: SalasScreenProps) {
  const [showModal, setShowModal] = useState(false);

  const salas: Sala[] = [
    { id: 1, nombre: 'Preescolar', turno: 'Mañana', capacidad: 15, ocupados: 12, profesores: ['Ana García', 'Luis Pérez'], edad: '2-3 años' },
    { id: 2, nombre: 'Sala 3 años', turno: 'Tarde', capacidad: 15, ocupados: 10, profesores: ['María López'], edad: '3 años' },
    { id: 3, nombre: 'Sala 4 años', turno: 'Mañana', capacidad: 15, ocupados: 13, profesores: ['Carlos Ruiz'], edad: '4 años' },
    { id: 4, nombre: 'Sala 5 años', turno: 'Tarde', capacidad: 15, ocupados: 10, profesores: ['Elena Sánchez', 'Roberto Torres'], edad: '5 años' }
  ];

  const handleSave = () => {
    toast.success('Sala creada', {
      description: 'La sala se ha registrado correctamente'
    });
    setShowModal(false);
  };

  const getOcupacionColor = (porcentaje: number) => {
    if (porcentaje >= 90) return 'text-red-600';
    if (porcentaje >= 70) return 'text-amber-600';
    return 'text-green-600';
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
              <Building2 className="w-8 h-8 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold">Gestión de Salas</h1>
                <p className="text-sm text-muted-foreground">
                  {salas.length} salas activas
                </p>
              </div>
            </div>
          </div>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="w-5 h-5" />
                Nueva Sala
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nueva Sala</DialogTitle>
                <DialogDescription>
                  Completa la información de la sala
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nombreSala">Nombre de la Sala *</Label>
                    <Input id="nombreSala" placeholder="Sala 6 años" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edad">Edad *</Label>
                    <Input id="edad" placeholder="6 años" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="turno">Turno *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manana">Mañana</SelectItem>
                        <SelectItem value="tarde">Tarde</SelectItem>
                        <SelectItem value="completo">Completo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capacidad">Capacidad Máxima *</Label>
                    <Input id="capacidad" type="number" placeholder="15" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="profesores">Profesores Asignados</Label>
                  <Input id="profesores" placeholder="Nombres separados por comas" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                  Guardar Sala
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Grid de Cards de Salas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {salas.map((sala) => {
            const disponibles = sala.capacidad - sala.ocupados;
            const porcentajeOcupacion = (sala.ocupados / sala.capacidad) * 100;

            return (
              <Card key={sala.id} className="hover:shadow-lg transition-shadow border-2 hover:border-blue-500">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center text-3xl">
                      🏫
                    </div>
                  </div>
                  <CardTitle className="text-xl">{sala.nombre}</CardTitle>
                  <CardDescription>{sala.edad}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted rounded-lg p-3 space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Turno:</span>
                      <Badge variant="outline">{sala.turno}</Badge>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Capacidad:</span>
                      <span className="font-semibold">{sala.capacidad}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Ocupados:</span>
                      <span className="font-semibold text-blue-600">{sala.ocupados}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">Disponibles:</span>
                      <span className={`font-semibold ${getOcupacionColor(porcentajeOcupacion)}`}>
                        {disponibles}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Ocupación</span>
                      <span className="font-semibold">{Math.round(porcentajeOcupacion)}%</span>
                    </div>
                    <Progress value={porcentajeOcupacion} className="h-2" />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Users className="w-3 h-3" />
                      <span>Profesores:</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {sala.profesores.map((profesor, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {profesor}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    Ver Detalles
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Resumen General */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total Salas</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{salas.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Capacidad Total</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">{salas.reduce((sum, s) => sum + s.capacidad, 0)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Alumnos Inscritos</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-blue-600">{salas.reduce((sum, s) => sum + s.ocupados, 0)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Cupos Disponibles</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {salas.reduce((sum, s) => sum + (s.capacidad - s.ocupados), 0)}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

