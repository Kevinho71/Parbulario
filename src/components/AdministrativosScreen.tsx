import React, { useState } from 'react';
import { Briefcase, Mail, Phone } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner';
import { ScreenHeader } from './shared/ScreenHeader';
import { SearchFilter } from './shared/SearchFilter';
import { EntityDialog } from './shared/EntityDialog';
import { ActionButtons } from './shared/ActionButtons';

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
        <ScreenHeader
          icon={<Briefcase className="w-8 h-8" />}
          title="Gestión de Administrativos"
          subtitle={`${filteredAdministrativos.length} empleados administrativos`}
          iconColor="text-purple-600"
          onBack={() => onNavigate('dashboard')}
          action={
            <EntityDialog
              open={showModal}
              onOpenChange={setShowModal}
              title="Registrar Nuevo Administrativo"
              description="Completa la información del personal administrativo"
              entityName="Administrativo"
              onSave={handleSave}
              triggerLabel="Nuevo Administrativo"
              triggerClassName="bg-purple-600 hover:bg-purple-700"
            >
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
            </EntityDialog>
          }
        />

        {/* Filtros */}
        <SearchFilter
          placeholder="Buscar por nombre o cargo..."
          searchValue={searchTerm}
          onSearchChange={setSearchTerm}
        />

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
                            <AvatarFallback className="bg-primary text-white">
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

