import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from './components/ui/sonner';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { UsuariosScreen } from './components/UsuariosScreen';
import { AlumnosScreen } from './components/AlumnosScreen';
import { ProfesoresScreen } from './components/ProfesoresScreen';
import { AdministrativosScreen } from './components/AdministrativosScreen';
import { InscripcionesScreen } from './components/InscripcionesScreen';
import { IngresosScreen } from './components/IngresosScreen';
import { EgresosScreen } from './components/EgresosScreen';
import { PresupuestoScreen } from './components/PresupuestoScreen';
import { SalasScreen } from './components/SalasScreen';
import { ConfiguracionScreen } from './components/ConfiguracionScreen';

export type Screen = 
  | 'login' 
  | 'dashboard' 
  | 'usuarios' 
  | 'alumnos' 
  | 'profesores' 
  | 'administrativos'
  | 'inscripciones'
  | 'ingresos'
  | 'egresos'
  | 'presupuesto'
  | 'salas'
  | 'configuracion';

export interface Usuario {
  id: number;
  username: string;
  nombre: string;
  nombreCompleto: string;
  rol: string;
  avatar?: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [currentUser, setCurrentUser] = useState<Usuario | null>(null);

  const handleLogin = (user: Usuario) => {
    setCurrentUser(user);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('login');
  };

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentScreen === 'login' && (
          <motion.div
            key="login"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <LoginScreen onLogin={handleLogin} />
          </motion.div>
        )}

        {currentScreen === 'dashboard' && currentUser && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Dashboard 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'usuarios' && currentUser && (
          <motion.div
            key="usuarios"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <UsuariosScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'alumnos' && currentUser && (
          <motion.div
            key="alumnos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AlumnosScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'profesores' && currentUser && (
          <motion.div
            key="profesores"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ProfesoresScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'administrativos' && currentUser && (
          <motion.div
            key="administrativos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <AdministrativosScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'inscripciones' && currentUser && (
          <motion.div
            key="inscripciones"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <InscripcionesScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'ingresos' && currentUser && (
          <motion.div
            key="ingresos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <IngresosScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'egresos' && currentUser && (
          <motion.div
            key="egresos"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <EgresosScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'presupuesto' && currentUser && (
          <motion.div
            key="presupuesto"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <PresupuestoScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'salas' && currentUser && (
          <motion.div
            key="salas"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <SalasScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}

        {currentScreen === 'configuracion' && currentUser && (
          <motion.div
            key="configuracion"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ConfiguracionScreen 
              user={currentUser} 
              onNavigate={handleNavigate}
              onLogout={handleLogout}
            />
          </motion.div>
        )}
      </AnimatePresence>
      <Toaster position="top-right" richColors />
    </div>
  );
}
