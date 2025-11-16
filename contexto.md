# Contexto del Proyecto DentalPlus

Hola, acabo de mover este proyecto a otra ubicación y necesito que continúes desde donde me quedé. Te explico todo lo que tenemos hasta ahora:

## 📱 Descripción del Proyecto

**DentalPlus** es una aplicación móvil para dentistas desarrollada con:
- **Expo SDK 54** (React Native)
- **Expo Router** (navegación file-based, como Next.js)
- **TypeScript**
- **Solo maqueta** (sin backend, todo con datos dummy)

## 🎯 Objetivo Actual

Crear una maqueta funcional de una app de gestión dental con navegación completa, datos dummy y UI limpia. NO hay estado global ni backend todavía, todo es visual y con datos estáticos.

## ✅ Lo que YA está implementado

### 1. **Estructura de Navegación**
app/
├── (auth)/ # Grupo de autenticación
│ ├── _layout.tsx
│ ├── welcome.tsx ✅ Pantalla de bienvenida
│ ├── onboarding.tsx ✅ Tutorial (placeholder)
│ ├── login.tsx ✅ Login (sin validación)
│ └── register.tsx ✅ Registro (sin validación)
│
├── (tabs)/ # Tabs principales
│ ├── _layout.tsx ✅ Bottom tabs con 4 pestañas
│ ├── index.tsx ✅ Dashboard/Home con stats y citas
│ ├── calendar.tsx ✅ Calendario completo con vistas día/semana/mes
│ ├── patients.tsx ✅ Lista de pacientes
│ └── profile.tsx ✅ Perfil del dentista
│
├── _layout.tsx ✅ Root layout con splash
└── index.tsx ✅ Redirect inicial

### 2. **Sistema de Colores y Tema**
- Hook `useColorScheme` para detectar tema claro/oscuro
- Archivo `constants/Colors.ts` con paleta completa
- **Modo claro**: Fondo `#F5F7FA`, cards blancas
- **Modo oscuro**: Fondo `#121212`, cards `#1E1E1E`
- Colores de estado: success, warning, error, info

### 3. **Tipos TypeScript** (`constants/Types.ts`)
Definidos: `Patient`, `Appointment`, `Treatment`, `Budget`, `Payment`, `Dentist`

### 4. **Datos Dummy** (`data/dummy.ts`)
- 4 pacientes con datos completos
- 4 citas (2 del 16 nov, 1 del 18, 1 del 20)
- 3 tratamientos realizados
- 2 presupuestos
- 3 pagos
- 1 dentista (Dr. Carlos Ramírez)

### 5. **Flujo de Navegación Funcional**
1. **Splash** (1 seg) → **Welcome**
2. **Welcome** → "Comenzar" → **Onboarding**
3. **Onboarding** → "Continuar" → **Register** (usuarios nuevos)
4. **Onboarding** → "Ya tengo cuenta" → **Login**
5. **Login/Register** → **Tabs** (Dashboard)

### 6. **Pantallas Completamente Funcionales**

#### **Dashboard (index.tsx)**
- Saludo personalizado
- 3 tarjetas de estadísticas (citas hoy, total pacientes, citas semanales)
- Botones de acción rápida (Nueva cita, Nuevo paciente)
- Lista de citas del día con estado visual

#### **Calendar (calendar.tsx)**
- Selector de vista: Día (7 días) / Semana (7 días) / Mes (30 días)
- Mini calendario horizontal scrollable
- Días con letra (D,L,M,X,J,V,S) + número + indicador de citas
- Lista de citas del día seleccionado con:
  - Barra de color según estado
  - Badge de estado
  - Hora, paciente, tipo, duración, notas
- Estado vacío cuando no hay citas
- FAB para nueva cita

#### **Patients (patients.tsx)**
- Lista de pacientes con avatar (iniciales)
- Info: nombre, teléfono, última visita
- FAB para nuevo paciente

#### **Profile (profile.tsx)**
- Avatar grande con iniciales
- Info del dentista
- Menú con opciones (editar, notificaciones, reportes, etc.)
- Opción "Cerrar sesión" que vuelve a Welcome

## 🛠️ Configuración Importante

### **package.json**
Ya tiene todas las dependencias necesarias instaladas. Solo necesitas ejecutar:
```bash
npm install

📋 Archivo de Referencia
Existe un archivo NAVIGATION_STRUCTURE.md con la especificación completa de las 30+ vistas planeadas para la app (muchas aún no implementadas).

🚀 Lo que FALTA por hacer
Según el documento de navegación, faltan implementar:

Detalle de paciente con tabs (info, historial, citas, presupuestos, documentos, pagos)
Detalle de cita
Nuevo tratamiento / Historial clínico
Odontograma interactivo
Gestión de presupuestos (crear, editar, detalle)
Gestión de pagos
Reportes y estadísticas
Configuración completa
Notificaciones
Búsqueda global
Y más...
💡 Enfoque del Proyecto
Mantener TODO simple: es solo una maqueta
NO usar estado global (sin Context API, Zustand, etc. por ahora)
NO instalar dependencias opcionales innecesarias
Solo datos dummy en dummy.ts
Navegación funcional pero sin validaciones reales
UI limpia con buen contraste en modo claro/oscuro
🎨 Estilo Visual
Bottom tabs con iconos de Ionicons
Cards con bordes redondeados (12px)
Sombras sutiles para depth
FABs (Floating Action Buttons) para acciones principales
Colores de estado para feedback visual
Espaciado consistente (16px padding estándar)