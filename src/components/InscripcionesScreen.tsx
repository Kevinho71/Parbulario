import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from 'sonner';
import { ScreenHeader } from './shared/ScreenHeader';
import { EntityDialog } from './shared/EntityDialog';
import { ActionButtons } from './shared/ActionButtons';

interface InscripcionesScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

interface Inscripcion {
  id: number;
  fecha: string;
  alumno: string;
  sala: string;
  estado: string;
  pagado: boolean;
  monto: number;
}

export function InscripcionesScreen({ user, onNavigate, onLogout }: InscripcionesScreenProps) {
  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState<'datos' | 'documentos' | 'pago'>('datos');

  const inscripciones: Inscripcion[] = [
    { id: 1, fecha: '2026-03-09', alumno: 'Emily Joselyn Mosqueira Loza', sala: 'Preescolar', estado: 'activo', pagado: true, monto: 450 },
    { id: 2, fecha: '2026-03-12', alumno: 'Juan Carlos Pérez', sala: 'Sala 3 años', estado: 'activo', pagado: false, monto: 450 },
    { id: 3, fecha: '2026-03-15', alumno: 'María García López', sala: 'Sala 4 años', estado: 'activo', pagado: true, monto: 450 }
  ];

  const handleSave = () => {
    toast.success('Inscripción registrada', {
      description: 'La inscripción se ha guardado correctamente'
    });
    setShowModal(false);
    setModalStep('datos');
  };

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <ScreenHeader
          icon={<FileText className="w-8 h-8" />}
          title="Gestión de Inscripciones"
          subtitle={`${inscripciones.length} inscripciones registradas`}
          iconColor="text-amber-500"
          onBack={() => onNavigate('dashboard')}
          action={
            <EntityDialog
              open={showModal}
              onOpenChange={setShowModal}
              title="Registrar Nueva Inscripción"
              description="Completa el proceso de inscripción en 3 pasos"
              entityName="Inscripción"
              onSave={handleSave}
              triggerLabel="Nueva Inscripción"
              triggerClassName="bg-amber-500 hover:bg-amber-600"
              maxWidth="max-w-3xl"
              showTrigger={true}
            >
              <Tabs value={modalStep} onValueChange={(v) => setModalStep(v as any)}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="datos">1. Datos Alumno</TabsTrigger>
                  <TabsTrigger value="documentos">2. Documentos</TabsTrigger>
                  <TabsTrigger value="pago">3. Pago</TabsTrigger>
                </TabsList>
                
                <TabsContent value="datos" className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="nombreAlumno">Nombre Completo *</Label>
                      <Input id="nombreAlumno" placeholder="Juan Pérez López" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="fechaNac">Fecha Nacimiento *</Label>
                      <Input id="fechaNac" type="date" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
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
                    <div className="space-y-2">
                      <Label htmlFor="turno">Turno *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar turno" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="manana">Mañana</SelectItem>
                          <SelectItem value="tarde">Tarde</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Datos del Tutor</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <Input placeholder="Nombre tutor" />
                      <Input placeholder="Celular" />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="documentos" className="space-y-4 py-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Input type="checkbox" className="w-4 h-4" id="doc1" />
                      <Label htmlFor="doc1" className="font-normal">Certificado de nacimiento (original)</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input type="checkbox" className="w-4 h-4" id="doc2" />
                      <Label htmlFor="doc2" className="font-normal">Carnet de vacunación</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input type="checkbox" className="w-4 h-4" id="doc3" />
                      <Label htmlFor="doc3" className="font-normal">Fotocopia CI tutor</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Input type="checkbox" className="w-4 h-4" id="doc4" />
                      <Label htmlFor="doc4" className="font-normal">2 fotos carnet</Label>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="observaciones">Observaciones</Label>
                    <Input id="observaciones" placeholder="Notas adicionales" />
                  </div>
                </TabsContent>
                
                <TabsContent value="pago" className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="montoInscripcion">Monto Inscripción (Bs) *</Label>
                      <Input id="montoInscripcion" type="number" defaultValue="450" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="metodoPago">Método de Pago *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Seleccionar" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="efectivo">Efectivo</SelectItem>
                          <SelectItem value="transferencia">Transferencia</SelectItem>
                          <SelectItem value="qr">QR</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fechaPago">Fecha de Pago *</Label>
                    <Input id="fechaPago" type="date" />
                  </div>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm font-semibold">Resumen:</p>
                    <p className="text-sm">• Inscripción: Bs. 450</p>
                    <p className="text-sm">• Estado: Pago completo</p>
                  </div>
                </TabsContent>
              </Tabs>
            </EntityDialog>
          }
        />

        {/* Filtros */}
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select defaultValue="2026">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2026">Gestión: 2026</SelectItem>
                  <SelectItem value="2025">Gestión: 2025</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="todas">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Sala: Todas</SelectItem>
                  <SelectItem value="preescolar">Preescolar</SelectItem>
                  <SelectItem value="sala3">Sala 3 años</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="todos">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Estado: Todos</SelectItem>
                  <SelectItem value="activo">Activo</SelectItem>
                  <SelectItem value="inactivo">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Timeline de Inscripciones */}
        <Card>
          <CardHeader>
            <CardTitle>Timeline de Inscripciones - Marzo 2026</CardTitle>
            <CardDescription>
              Registro cronológico de las inscripciones
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {inscripciones.map((inscripcion, index) => (
                <div key={inscripcion.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    {index < inscripciones.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2"></div>
                    )}
                  </div>
                  
                  <Card className="flex-1 hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>{new Date(inscripcion.fecha).toLocaleDateString('es-ES')}</span>
                            {inscripcion.pagado ? (
                              <Badge variant="default">✅ Pagado</Badge>
                            ) : (
                              <Badge variant="secondary">⏳ Pendiente</Badge>
                            )}
                          </div>
                          <h3 className="font-semibold text-lg">{inscripcion.alumno}</h3>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <span className="text-muted-foreground">Sala:</span>
                              <p className="font-medium">{inscripcion.sala}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Estado:</span>
                              <p className="font-medium text-green-600">{inscripcion.estado}</p>
                            </div>
                            <div>
                              <span className="text-muted-foreground">Monto:</span>
                              <p className="font-medium">Bs. {inscripcion.monto}</p>
                            </div>
                          </div>
                        </div>
                        <ActionButtons
                          onView={() => console.log('Ver', inscripcion.id)}
                          onEdit={() => console.log('Editar', inscripcion.id)}
                          showDelete={false}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

