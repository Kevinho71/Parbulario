import React, { useState } from 'react';
import { Users, Eye, EyeOff, Shield } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner';
import { ScreenHeader } from './shared/ScreenHeader';
import { SearchFilter, type FilterOption } from './shared/SearchFilter';
import { EntityDialog } from './shared/EntityDialog';
import { ActionButtons } from './shared/ActionButtons';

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

  const usuarios: UsuarioData[] = [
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
  ];

  const filteredUsuarios = usuarios.filter(u => {
    const matchesSearch = u.nombreCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.username.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRol = filterRol === 'todos' || u.roles.some(r => r.toLowerCase() === filterRol.toLowerCase());
    const matchesEstado = filterEstado === 'todos' || 
                         (filterEstado === 'activo' && u.activo) ||
                         (filterEstado === 'inactivo' && !u.activo);
    return matchesSearch && matchesRol && matchesEstado;
  });

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const handleSave = () => {
    toast.success('Usuario guardado', {
      description: 'El usuario se ha registrado correctamente'
    });
    setShowModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
        <ScreenHeader
          icon={<Users className="w-8 h-8" />}
          title="Gestión de Usuarios"
          subtitle={`${filteredUsuarios.length} usuarios del sistema`}
          onBack={() => onNavigate('dashboard')}
          action={
            <EntityDialog
              open={showModal}
              onOpenChange={setShowModal}
              title="Registrar Nuevo Usuario"
              description="Completa la información del usuario del sistema"
              entityName="Usuario"
              onSave={handleSave}
              triggerLabel="Nuevo Usuario"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Usuario *</Label>
                  <Input id="username" placeholder="jperez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nombreCompleto">Nombre Completo *</Label>
                  <Input id="nombreCompleto" placeholder="Juan Pérez" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirmar Contraseña *</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="celular">Celular</Label>
                  <Input id="celular" placeholder="+591 71234567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="roles">Roles *</Label>
                  <Input id="roles" placeholder="Separar por comas" />
                </div>
              </div>
            </EntityDialog>
          }
        />

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <SearchFilter
                  placeholder="Buscar usuario..."
                  searchValue={searchTerm}
                  onSearchChange={setSearchTerm}
                />
              </div>
              <Select value={filterRol} onValueChange={setFilterRol}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrar por rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los roles</SelectItem>
                  <SelectItem value="administrador">Administrador</SelectItem>
                  <SelectItem value="profesor">Profesor</SelectItem>
                  <SelectItem value="secretaria">Secretaria</SelectItem>
                  <SelectItem value="contador">Contador</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterEstado} onValueChange={setFilterEstado}>
                <SelectTrigger>
                  <SelectValue placeholder="Filtrar por estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todos los estados</SelectItem>
                  <SelectItem value="activo">Activos</SelectItem>
                  <SelectItem value="inactivo">Inactivos</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Tabla de Usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Lista de Usuarios</CardTitle>
            <CardDescription>
              Administra los usuarios con acceso al sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Nombre Completo</TableHead>
                  <TableHead>Roles</TableHead>
                  <TableHead>Celular</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsuarios.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                      No se encontraron usuarios
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsuarios.map((usuario) => (
                    <TableRow key={usuario.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-primary text-primary-foreground">
                              {getInitials(usuario.nombreCompleto)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{usuario.username}</span>
                        </div>
                      </TableCell>
                      <TableCell>{usuario.nombreCompleto}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {usuario.roles.map((rol, idx) => (
                            <Badge key={idx} variant="secondary" className="gap-1">
                              <Shield className="w-3 h-3" />
                              {rol}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {usuario.celular}
                      </TableCell>
                      <TableCell>
                        <Badge variant={usuario.activo ? 'default' : 'secondary'}>
                          {usuario.activo ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <ActionButtons
                          onEdit={() => {}}
                          onDelete={() => {}}
                          showView={false}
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

