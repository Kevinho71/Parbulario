import React, { useState } from 'react';
import { ArrowLeft, GraduationCap, Plus, Search, Eye, Edit2, Trash2 } from 'lucide-react';
import { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';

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
              <GraduationCap className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-3xl font-bold">Gestión de Alumnos</h1>
                <p className="text-sm text-muted-foreground">
                  {filteredAlumnos.length} alumnos registrados
                </p>
              </div>
            </div>
          </div>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2">
                <Plus className="w-5 h-5" />
                Nuevo Alumno
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Alumno</DialogTitle>
                <DialogDescription>
                  Completa la información del estudiante
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primerNombre">Primer Nombre *</Label>
                    <Input id="primerNombre" placeholder="Juan" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="segundoNombre">Segundo Nombre</Label>
                    <Input id="segundoNombre" placeholder="Carlos" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="apellidoPaterno">Apellido Paterno *</Label>
                    <Input id="apellidoPaterno" placeholder="Pérez" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="apellidoMaterno">Apellido Materno *</Label>
                    <Input id="apellidoMaterno" placeholder="García" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fechaNacimiento">Fecha de Nacimiento *</Label>
                    <Input id="fechaNacimiento" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sala">Sala *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar sala" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preescolar">Preescolar</SelectItem>
                        <SelectItem value="sala3">Sala 3 años</SelectItem>
                        <SelectItem value="sala4">Sala 4 años</SelectItem>
                        <SelectItem value="sala5">Sala 5 años</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lugarNacimiento">Lugar de Nacimiento *</Label>
                  <Input id="lugarNacimiento" placeholder="Cochabamba" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="domicilio">Domicilio *</Label>
                  <Input id="domicilio" placeholder="Av. América #123" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="celular">Celular de Contacto *</Label>
                  <Input id="celular" placeholder="+591 71234567" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={() => setShowModal(false)}>
                  Guardar Alumno
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar por nombre o código..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>
              <Select value={filterSala} onValueChange={setFilterSala}>
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue placeholder="Filtrar por sala" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas las salas</SelectItem>
                  <SelectItem value="Preescolar">Preescolar</SelectItem>
                  <SelectItem value="Sala 3 años">Sala 3 años</SelectItem>
                  <SelectItem value="Sala 4 años">Sala 4 años</SelectItem>
                  <SelectItem value="Sala 5 años">Sala 5 años</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabla de Alumnos */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Alumnos</CardTitle>
            <CardDescription>
              Gestiona la información de los estudiantes inscritos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Nombre Completo</TableHead>
                  <TableHead>Edad</TableHead>
                  <TableHead>Sala</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAlumnos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No se encontraron alumnos
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAlumnos.map((alumno) => (
                    <TableRow key={alumno.id}>
                      <TableCell className="font-mono text-sm">
                        {alumno.codigo}
                      </TableCell>
                      <TableCell className="font-medium">
                        {alumno.primerNombre} {alumno.segundoNombre} {alumno.apellidoPaterno} {alumno.apellidoMaterno}
                      </TableCell>
                      <TableCell className="text-sm">{calcularEdad(alumno.fechaNacimiento)}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{alumno.sala}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">{alumno.celular}</TableCell>
                      <TableCell>
                        <Badge variant={alumno.estado === 'activo' ? 'default' : 'secondary'}>
                          {alumno.estado}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="icon" title="Ver detalles">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" title="Editar">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" title="Eliminar">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
