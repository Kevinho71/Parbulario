import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Lock, Eye, EyeOff } from 'lucide-react';
import { Usuario } from '../App';

interface LoginScreenProps {
  onLogin: (user: Usuario) => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulación de login (en producción esto iría a un backend)
    if (username === 'admin' && password === 'admin123') {
      onLogin({
        id: 1,
        username: 'admin',
        nombre: 'Juan Pérez',
        rol: 'Administrador'
      });
    } else {
      setError('Usuario o contraseña incorrectos');
    }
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
            🎨 CREACTIVA
          </h1>
          <p className="text-white text-opacity-80">Sistema de Gestión Educativa</p>
        </motion.div>

        {/* Formulario */}
        <motion.div
          className="bg-white rounded-3xl p-12 shadow-2xl"
          style={{ 
            backdropFilter: 'blur(20px)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campo Usuario */}
            <div>
              <label className="block text-sm mb-2 text-gray-700" style={{ fontWeight: 600 }}>
                <User className="inline w-4 h-4 mr-2" />
                Usuario
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="username"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#2D3E82] transition-colors"
                required
              />
            </div>

            {/* Campo Contraseña */}
            <div>
              <label className="block text-sm mb-2 text-gray-700" style={{ fontWeight: 600 }}>
                <Lock className="inline w-4 h-4 mr-2" />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#2D3E82] transition-colors pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Recordarme */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-[#2D3E82] focus:ring-[#2D3E82]"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-gray-600">
                Recordarme
              </label>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-sm text-center bg-red-50 py-2 rounded-lg"
              >
                {error}
              </motion.div>
            )}

            {/* Botón Submit */}
            <motion.button
              type="submit"
              className="w-full py-4 rounded-xl text-white font-semibold shadow-lg"
              style={{ 
                background: 'linear-gradient(135deg, #2D3E82 0%, #8B5CF6 100%)'
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              INICIAR SESIÓN
            </motion.button>

            {/* Link olvidó contraseña */}
            <div className="text-center">
              <a 
                href="#" 
                className="text-sm text-[#2D3E82] hover:underline"
                onClick={(e) => e.preventDefault()}
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </form>

          {/* Credenciales de prueba */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-xs text-blue-800 text-center">
              <strong>Demo:</strong> usuario: <code className="bg-blue-100 px-2 py-1 rounded">admin</code> / 
              contraseña: <code className="bg-blue-100 px-2 py-1 rounded">admin123</code>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
