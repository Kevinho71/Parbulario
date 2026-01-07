import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock } from 'lucide-react';
import { type  Usuario } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription } from './ui/alert';
import { toast } from 'sonner';

interface LoginScreenProps {
  onLogin: (user: Usuario) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Simulación de login (en producción esto iría a un backend)
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (username === 'admin' && password === 'admin123') {
      toast.success('¡Bienvenido!', {
        description: 'Has iniciado sesión correctamente'
      });
      onLogin({
        id: 1,
        username: 'admin',
        nombre: 'Juan Pérez',
        nombreCompleto: 'Juan Pérez',
        rol: 'Administrador'
      });
    } else {
      setError('Usuario o contraseña incorrectos');
      toast.error('Error de autenticación', {
        description: 'Las credenciales ingresadas son incorrectas'
      });
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
         style={{ background: 'linear-gradient(135deg, #2D3E82 0%, #8B5CF6 100%)' }}>
      
      {/* Elementos decorativos flotantes */}
      <motion.div
        className="absolute w-64 h-64 rounded-full opacity-10"
        style={{ background: 'white', top: '10%', left: '10%' }}
        animate={{ 
          y: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ 
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute w-48 h-48 opacity-10"
        style={{ 
          background: 'white',
          top: '60%',
          right: '15%',
          clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)'
        }}
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ 
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <motion.div
        className="absolute w-32 h-32 rounded-full opacity-10"
        style={{ background: 'white', bottom: '20%', left: '20%' }}
        animate={{ 
          x: [0, 20, 0],
          y: [0, -20, 0]
        }}
        transition={{ 
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Card de Login */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {/* Logo */}
        <motion.div 
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-white text-5xl mb-2" style={{ fontWeight: 900 }}>
            🎨 CREATIVA
          </h1>
          <p className="text-white text-opacity-80">Sistema de Gestión Educativa</p>
        </motion.div>

        {/* Formulario */}
        <Card className="border-0 shadow-2xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">Iniciar Sesión</CardTitle>
            <CardDescription>
              Ingresa tus credenciales para acceder al sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Campo Usuario */}
              <div className="space-y-2">
                <Label htmlFor="username">
                  <User className="inline w-4 h-4 mr-2" />
                  Usuario
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu usuario"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Campo Contraseña */}
              <div className="space-y-2">
                <Label htmlFor="password">
                  <Lock className="inline w-4 h-4 mr-2" />
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ingresa tu contraseña"
                  required
                  disabled={isLoading}
                />
              </div>

              {/* Recordarme */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                  disabled={isLoading}
                />
                <Label
                  htmlFor="remember"
                  className="text-sm font-normal cursor-pointer"
                >
                  Recordarme
                </Label>
              </div>

              {/* Error */}
              {error && (
                <Alert variant="destructive">
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Botón Submit */}
              <Button
                type="submit"
                className="w-full"
                size="lg"
                disabled={isLoading}
              >
                {isLoading ? 'Iniciando sesión...' : 'INICIAR SESIÓN'}
              </Button>

              {/* Link olvidó contraseña */}
              <div className="text-center">
                <Button
                  variant="link"
                  className="text-sm"
                  onClick={(e) => e.preventDefault()}
                  type="button"
                >
                  ¿Olvidaste tu contraseña?
                </Button>
              </div>
            </form>

            {/* Credenciales de prueba */}
            <Alert className="mt-6">
              <AlertDescription className="text-xs text-center">
                <strong>Demo:</strong> usuario: <code className="bg-muted px-2 py-1 rounded">admin</code> / 
                contraseña: <code className="bg-muted px-2 py-1 rounded">admin123</code>
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
