import React, { useState } from 'react';
import { UserCheck, Mail, Phone } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { ScreenHeader } from './shared/ScreenHeader';
import { SearchFilter } from './shared/SearchFilter';
import { EntityDialog } from './shared/EntityDialog';
import { ActionButtons } from './shared/ActionButtons';

interface ProfesoresScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Profesor {
  id: number;
  nombre: string;
  email: string;
  celular: string;
  especialidad: string;
  salas: string[];
  activo: boolean;
}

export function ProfesoresScreen({ user, onNavigate, onLogout }: ProfesoresScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const profesores: Profesor[] = [
    {
      id: 1,
      nombre: 'Carlos Ruiz García',
      email: 'carlos.ruiz@creactiva.edu',
      celular: '+591 71234567',
      especialidad: 'Educación Inicial',
      salas: ['Preescolar', 'Sala 3 años'],
      activo: true
    },
    {
      id: 2,
      nombre: 'Ana María López',
      email: 'ana.lopez@creactiva.edu',
      celular: '+591 72345678',
      especialidad: 'Pedagogía Infantil',
      salas: ['Sala 4 años'],
      activo: true
    },
    {
      id: 3,
      nombre: 'Roberto Fernández',
      email: 'roberto.fernandez@creactiva.edu',
      celular: '+591 73456789',
      especialidad: 'Psicopedagogía',
      salas: ['Sala 5 años', 'Preescolar'],
      activo: true
    },
    {
      id: 4,
      nombre: 'María Elena Sánchez',
      email: 'maria.sanchez@creactiva.edu',
      celular: '+591 74567890',
      especialidad: 'Educación Musical',
      salas: ['Sala 3 años', 'Sala 4 años'],
      activo: true
    }
  ];

  const filteredProfesores = profesores.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSave = () => {
    toast.success('Profesor guardado', {
      description: 'El profesor se ha registrado correctamente'
    });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <ScreenHeader
          icon={<UserCheck className="w-8 h-8" />}
          title="Gestión de Profesores"
          subtitle={`${filteredProfesores.length} profesores registrados`}
          onBack={() => onNavigate('dashboard')}
          action={
            <EntityDialog
              open={showModal}
              onOpenChange={setShowModal}
              title="Registrar Nuevo Profesor"
              description="Completa la información del docente"
              entityName="Profesor"
              onSave={handleSave}
              triggerLabel="Nuevo Profesor"
            >
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre Completo *</Label>
                <Input id="nombre" placeholder="Juan Carlos Pérez" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="profesor@creactiva.edu" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="celular">Celular *</Label>
                  <Input id="celular" placeholder="+591 71234567" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="especialidad">Especialidad *</Label>
                <Input id="especialidad" placeholder="Educación Inicial" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salas">Salas Asignadas</Label>
                <Input id="salas" placeholder="Separar por comas" />
              </div>
            </EntityDialog>
          }
        />

        {/* Filtros */}
        <SearchFilter
          placeholder="Buscar por nombre o email..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {/* Tabla de Profesores */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Profesores</CardTitle>
            <CardDescription>
              Gestiona el personal docente del centro educativo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Especialidad</TableHead>
                  <TableHead>Salas</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProfesores.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No se encontraron profesores
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredProfesores.map((profesor) => (
                    <TableRow key={profesor.id}>
                      <TableCell className="font-medium">{profesor.nombre}</TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 text-muted-foreground" />
                            <span>{profesor.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3 text-muted-foreground" />
                            <span>{profesor.celular}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{profesor.especialidad}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {profesor.salas.map((sala, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {sala}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={profesor.activo ? 'default' : 'secondary'}>
                          {profesor.activo ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <ActionButtons
                          onView={() => {}}
                          onEdit={() => {}}
                          onDelete={() => {}}
                        />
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

