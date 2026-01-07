import React, { useState } from 'react';
import { ArrowLeft, Briefcase, Plus, Search, Edit2, Trash2, Mail, Phone } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner';

interface AdministrativosScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Administrativo {
  id: number;
  nombre: string;
  cargo: string;
  celular: string;
  email: string;
  activo: boolean;
}

export function AdministrativosScreen({ user, onNavigate, onLogout }: AdministrativosScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const administrativos: Administrativo[] = [
    { id: 1, nombre: 'Ana López Pérez', cargo: 'Directora', celular: '+591 71234567', email: 'ana.lopez@creactiva.edu', activo: true },
    { id: 2, nombre: 'Luis Gómez', cargo: 'Secretario', celular: '+591 72345678', email: 'luis.gomez@creactiva.edu', activo: true },
    { id: 3, nombre: 'María Fernández', cargo: 'Contadora', celular: '+591 73456789', email: 'maria.fernandez@creactiva.edu', activo: true }
  ];

  const filteredAdministrativos = administrativos.filter(a =>
    a.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.cargo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
  };

  const handleSave = () => {
    toast.success('Administrativo guardado', {
      description: 'El registro se ha guardado correctamente'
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
              <Briefcase className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-3xl font-bold">Gestión de Administrativos</h1>
                <p className="text-sm text-muted-foreground">
                  {filteredAdministrativos.length} empleados administrativos
                </p>
              </div>
            </div>
          </div>

          <Dialog open={showModal} onOpenChange={setShowModal}>
            <DialogTrigger asChild>
              <Button size="lg" className="gap-2 bg-purple-600 hover:bg-purple-700">
                <Plus className="w-5 h-5" />
                Nuevo Administrativo
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar Nuevo Administrativo</DialogTitle>
                <DialogDescription>
                  Completa la información del personal administrativo
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre Completo *</Label>
                  <Input id="nombre" placeholder="Juan Carlos Pérez" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cargo">Cargo *</Label>
                    <Input id="cargo" placeholder="Director" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="celular">Celular *</Label>
                    <Input id="celular" placeholder="+591 71234567" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input id="email" type="email" placeholder="correo@creactiva.edu" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowModal(false)}>
                  Cancelar
                </Button>
                <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
                  Guardar Administrativo
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o cargo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
          </CardContent>
        </Card>

        {/* Tabla de Administrativos */}
        <Card>
          <CardHeader>
            <CardTitle>Personal Administrativo</CardTitle>
            <CardDescription>
              Gestiona el personal administrativo y directivo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>Cargo</TableHead>
                  <TableHead>Contacto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAdministrativos.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                      No se encontraron administrativos
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredAdministrativos.map((admin) => (
                    <TableRow key={admin.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-purple-600 text-white">
                              {getInitials(admin.nombre)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{admin.nombre}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-semibold">
                          {admin.cargo}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Mail className="w-3 h-3 text-muted-foreground" />
                            <span>{admin.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3 text-muted-foreground" />
                            <span>{admin.celular}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={admin.activo ? 'default' : 'secondary'}>
                          {admin.activo ? 'Activo' : 'Inactivo'}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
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

