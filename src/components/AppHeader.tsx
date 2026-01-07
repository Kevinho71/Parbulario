import React from 'react';
import { Bell, ChevronDown, LogOut } from 'lucide-react';
import {type Usuario } from '../App';

interface AppHeaderProps {
  user: Usuario;
  onLogout: () => void;
}

export function AppHeader({ user, onLogout }: AppHeaderProps) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">🎨</span>
          <span className="text-xl" style={{ fontWeight: 900, color: '#2D3E82' }}>
            Creactiva
          </span>
        </div>

        <div className="flex items-center space-x-6">
          {/* Notificaciones */}
          <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Usuario */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2D3E82] to-[#8B5CF6] rounded-full flex items-center justify-center text-white font-semibold">
              {user.nombre.split(' ').map(n => n[0]).join('')}
            </div>
            <div className="text-left">
              <div className="text-sm font-semibold text-gray-900">{user.nombre}</div>
              <div className="text-xs text-gray-500">{user.rol}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-gray-400" />
          </div>

          {/* Logout */}
          <button
            onClick={onLogout}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors group"
            title="Cerrar sesión"
          >
            <LogOut className="w-5 h-5 text-gray-600 group-hover:text-red-600" />
          </button>
        </div>
      </div>
    </header>
  );
}
