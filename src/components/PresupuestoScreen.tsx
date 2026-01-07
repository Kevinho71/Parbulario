import React from 'react';
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import type { Usuario, Screen } from '../App';
import { AppHeader } from './AppHeader';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';

interface PresupuestoScreenProps {
  user: Usuario;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
}

export function PresupuestoScreen({ user, onNavigate, onLogout }: PresupuestoScreenProps) {
  const presupuestoMes = {
    ingresosPrevistos: 12500,
    ingresosReales: 11200,
    egresosPrevistos: 9800,
    egresosReales: 8750,
    balance: 2450
  };

  const porcentajeIngresos = (presupuestoMes.ingresosReales / presupuestoMes.ingresosPrevistos) * 100;
  const porcentajeEgresos = (presupuestoMes.egresosReales / presupuestoMes.egresosPrevistos) * 100;

  return (
    <div className="min-h-screen bg-background">
      <AppHeader user={user} onLogout={onLogout} />

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Header */}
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
            <BarChart3 className="w-8 h-8 text-slate-700" />
            <div>
              <h1 className="text-3xl font-bold">Presupuesto - Marzo 2026</h1>
              <p className="text-sm text-muted-foreground">
                Balance financiero del mes
              </p>
            </div>
          </div>
        </div>

        {/* Resumen Principal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Ingresos</CardDescription>
                <TrendingUp className="w-4 h-4 text-green-500" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Previsto</p>
                <p className="text-2xl font-bold">Bs. {presupuestoMes.ingresosPrevistos.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Real</p>
                <p className="text-2xl font-bold text-green-600">Bs. {presupuestoMes.ingresosReales.toLocaleString()}</p>
              </div>
              <Progress value={porcentajeIngresos} className="h-2" />
              <p className="text-xs text-muted-foreground">{porcentajeIngresos.toFixed(1)}% ejecutado</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Egresos</CardDescription>
                <TrendingDown className="w-4 h-4 text-orange-500" />
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Previsto</p>
                <p className="text-2xl font-bold">Bs. {presupuestoMes.egresosPrevistos.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Real</p>
                <p className="text-2xl font-bold text-orange-600">Bs. {presupuestoMes.egresosReales.toLocaleString()}</p>
              </div>
              <Progress value={porcentajeEgresos} className="h-2" />
              <p className="text-xs text-muted-foreground">{porcentajeEgresos.toFixed(1)}% ejecutado</p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardDescription>Balance</CardDescription>
                <DollarSign className="w-4 h-4 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">Superávit/Déficit</p>
              <p className={`text-3xl font-bold ${presupuestoMes.balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
                Bs. {presupuestoMes.balance.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {presupuestoMes.balance >= 0 ? 'Superávit positivo' : 'Déficit detectado'}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detalle por Categorías */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Ingresos por Categoría</CardTitle>
              <CardDescription>Distribución de ingresos del mes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Inscripciones</span>
                  <span className="font-semibold">Bs. 4,500</span>
                </div>
                <Progress value={40} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Mensualidades</span>
                  <span className="font-semibold">Bs. 5,400</span>
                </div>
                <Progress value={48} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Transporte</span>
                  <span className="font-semibold">Bs. 700</span>
                </div>
                <Progress value={6} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Otros</span>
                  <span className="font-semibold">Bs. 600</span>
                </div>
                <Progress value={5} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Egresos por Categoría</CardTitle>
              <CardDescription>Distribución de gastos del mes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Recursos Humanos</span>
                  <span className="font-semibold">Bs. 4,900</span>
                </div>
                <Progress value={56} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Infraestructura</span>
                  <span className="font-semibold">Bs. 1,500</span>
                </div>
                <Progress value={17} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Materiales</span>
                  <span className="font-semibold">Bs. 1,200</span>
                </div>
                <Progress value={14} className="h-2" />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Servicios</span>
                  <span className="font-semibold">Bs. 1,150</span>
                </div>
                <Progress value={13} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Indicadores */}
        <Card>
          <CardHeader>
            <CardTitle>Indicadores Financieros</CardTitle>
            <CardDescription>Métricas clave del periodo</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Liquidez</p>
                <p className="text-2xl font-bold">128%</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Eficiencia</p>
                <p className="text-2xl font-bold">89.7%</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Margen</p>
                <p className="text-2xl font-bold text-green-600">+21.9%</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Solvencia</p>
                <p className="text-2xl font-bold">1.28</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

