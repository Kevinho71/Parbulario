# Parbulario - Sistema de Gestión Educativa

Proyecto de gestión educativa para parvularios exportado desde Figma y adaptado para funcionar con backend.

## 🚀 Configuración Inicial

### 1. Instalar Dependencias

```bash
npm install
```

### 2. Configurar Variables de Entorno

Copia el archivo `.env.example` a `.env` y configura tu URL de backend:

```bash
cp .env.example .env
```

Edita el archivo `.env`:
```
VITE_API_URL=http://localhost:3000/api
# O usa la URL de tu backend de producción
# VITE_API_URL=https://tu-backend.com/api
```

### 3. Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

El proyecto se abrirá en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes de React
│   ├── ui/             # Componentes UI de shadcn/ui
│   └── figma/          # Componentes exportados de Figma
├── services/           # Servicios de API
│   ├── api.ts          # Configuración de Axios
│   ├── authService.ts  # Servicios de autenticación
│   └── studentService.ts # Servicios de alumnos (ejemplo)
├── hooks/              # Custom React Hooks
│   └── useStudents.ts  # Hook para gestión de alumnos
├── types/              # Definiciones de TypeScript
│   └── index.ts        # Tipos globales
└── styles/             # Estilos globales
```

## 🔌 Integración con el Backend

### Configuración de API

La configuración base de la API está en `src/services/api.ts`:

```typescript
import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
});
```

### Servicios Incluidos

#### AuthService (`src/services/authService.ts`)
- Login/Logout
- Verificación de autenticación
- Cambio de contraseña

#### StudentService (`src/services/studentService.ts`)
- CRUD completo de alumnos
- Paginación
- Ejemplo para crear otros servicios

### Ejemplo de Uso

```typescript
import { useStudents, useCreateStudent } from '@/hooks/useStudents';

function AlumnosScreen() {
  const { data, isLoading } = useStudents(1, 10);
  const createStudent = useCreateStudent();

  const handleCreate = async (student) => {
    await createStudent.mutateAsync(student);
  };

  // ...
}
```

## 📝 Crear Nuevos Servicios

Para crear un servicio para otra entidad (ej: Profesores):

1. Crear el tipo en `src/types/index.ts`
2. Crear el servicio en `src/services/teacherService.ts`
3. Crear los hooks en `src/hooks/useTeachers.ts`
4. Usar en tus componentes

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la build de producción

## 📚 Tecnologías

- **React 18** - Framework UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool
- **Axios** - Cliente HTTP
- **TanStack Query** - Manejo de estado del servidor
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **React Router** - Enrutamiento
- **Tailwind CSS** - Estilos
- **shadcn/ui** - Componentes UI

## 🎨 Personalización

### Adaptar a tu Backend

1. Modifica los tipos en `src/types/index.ts` según tu API
2. Ajusta los endpoints en los servicios
3. Actualiza los hooks según tus necesidades
4. Conecta los componentes de Figma con los datos reales

### Añadir Autenticación

El proyecto ya incluye interceptores de Axios configurados para:
- Agregar tokens automáticamente a las peticiones
- Manejar errores 401 (no autorizado)
- Redirigir al login cuando sea necesario

## 🔐 Seguridad

- Los tokens se guardan en `localStorage`
- Los interceptores manejan la autenticación automáticamente
- Las rutas protegidas redirigen al login si no hay autenticación

## 📞 Soporte

Si tienes problemas:
1. Verifica que tu backend esté corriendo
2. Revisa la URL en `.env`
3. Abre las DevTools del navegador (F12) para ver errores
4. Revisa la consola del servidor

## ✅ Próximos Pasos

1. ✅ Archivos de configuración TypeScript creados
2. ✅ Dependencias actualizadas (axios, react-query, zod, etc.)
3. ✅ Estructura de servicios creada
4. ✅ Hooks de ejemplo implementados
5. 🔄 Conectar componentes de Figma con datos reales
6. 🔄 Implementar el resto de servicios (profesores, salas, etc.)
7. 🔄 Añadir validaciones con Zod
8. 🔄 Implementar rutas con React Router
