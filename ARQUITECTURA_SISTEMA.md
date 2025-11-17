# Arquitectura del Sistema - DentalPlus App

## 🏥 Modelo de Negocio

**Sistema multi-clínica con app para personal médico y administrativo**

### Jerarquía
```
Sistema DentalPlus
├── Clínica 1 (ej: DentalPlus Centro)
│   ├── Administrador
│   ├── Dentistas (varios)
│   ├── Secretarias (varias)
│   └── Pacientes (sin acceso a app)
├── Clínica 2 (ej: DentalPlus Norte)
│   └── [mismo esquema]
└── Clínica 3 (ej: DentalPlus Sur)
    └── [mismo esquema]
```

---

## 👥 Roles y Permisos

### 1. **Administrador de Clínica**
- Crear/editar usuarios de su clínica (dentistas, secretarias)
- Ver todos los datos de la clínica
- Configurar horarios y servicios
- Ver reportes financieros
- Gestionar inventario (futuro)

### 2. **Dentista**
- Login con email + contraseña
- Ver/editar pacientes de su clínica
- Gestionar citas asignadas
- Crear/editar tratamientos
- Ver/crear presupuestos
- Registrar pagos
- Acceso a odontograma
- Ver historial clínico completo

### 3. **Secretaria**
- Login con email + contraseña
- Ver/crear/editar pacientes
- Gestionar todas las citas de la clínica
- Asignar citas a dentistas
- Registrar pagos
- Ver presupuestos (sin editar)
- NO acceso a historial clínico sensible

### 4. **Paciente** (NO usa la app)
- Solo existe en la base de datos
- Identificación por DNI
- Datos básicos para gestión
- Sin login en app móvil
- Solo reserva desde web

---

## 🔐 Sistema de Autenticación

### App Móvil (Personal de Clínicas)
```
Login Screen
├── Email corporativo (ej: dra.martinez@dentalplus.com)
├── Contraseña
└── Selector de clínica (si el usuario trabaja en varias)

Registro
├── Solo por invitación del administrador
├── Email + contraseña + rol
└── Asignación a clínica específica
```

### Web (Pacientes)
```
Sistema de Reservas
├── Ingreso con DNI
├── Si existe: Muestra datos + permite reservar
├── Si NO existe: Formulario de registro
│   ├── DNI (obligatorio, único)
│   ├── Nombre y apellido
│   ├── Teléfono
│   ├── Email
│   ├── Fecha de nacimiento
│   └── Obra social (opcional)
└── Sin contraseña, sin login persistente
```

---

## 📊 Estructura de Base de Datos

### Tabla: **clinics**
```typescript
{
  id: string;
  name: string; // "DentalPlus Centro"
  address: string;
  city: string;
  phone: string;
  email: string;
  taxId: string; // CUIT
  isActive: boolean;
  createdAt: timestamp;
}
```

### Tabla: **users** (Personal de clínicas)
```typescript
{
  id: string;
  clinicId: string; // FK a clinics
  email: string; // UNIQUE, para login
  password: string; // hash bcrypt
  role: 'admin' | 'dentist' | 'secretary';
  firstName: string;
  lastName: string;
  specialty?: string; // Solo para dentistas
  licenseNumber?: string; // Matrícula profesional
  phone: string;
  isActive: boolean;
  createdAt: timestamp;
  lastLogin?: timestamp;
}
```

### Tabla: **patients** (Sin acceso a app)
```typescript
{
  id: string;
  dni: string; // UNIQUE, identificador principal
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address?: string;
  healthInsurance?: string; // Obra social
  allergies: string[];
  medicalConditions: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  createdAt: timestamp;
  createdBy: string; // 'web' | userId del staff
  lastModifiedBy?: string; // userId
  lastModifiedAt?: timestamp;
  // NO password, NO login
}
```

### Tabla: **appointments**
```typescript
{
  id: string;
  clinicId: string; // FK
  patientDni: string; // FK a patients por DNI
  dentistId?: string; // FK a users (puede ser null si lo asigna después)
  date: string;
  time: string;
  duration: number;
  treatmentType: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  createdFrom: 'web' | 'app'; // Origen de la reserva
  createdBy?: string; // userId si fue desde app
  createdAt: timestamp;
  confirmedAt?: timestamp;
  confirmedBy?: string; // userId
}
```

### Tabla: **treatments** (Historial clínico)
```typescript
{
  id: string;
  clinicId: string;
  patientDni: string;
  dentistId: string; // Quien realizó el tratamiento
  appointmentId?: string; // FK opcional
  date: string;
  type: string;
  tooth?: string; // Número FDI
  description: string;
  cost: number;
  materials?: string[];
  notes?: string;
  createdBy: string; // userId
  createdAt: timestamp;
}
```

### Tabla: **budgets** (Presupuestos)
```typescript
{
  id: string;
  clinicId: string;
  patientDni: string;
  dentistId: string;
  date: string;
  items: BudgetItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  validUntil: string;
  notes?: string;
  createdBy: string;
  createdAt: timestamp;
}
```

### Tabla: **payments**
```typescript
{
  id: string;
  clinicId: string;
  patientDni: string;
  budgetId?: string; // FK opcional
  amount: number;
  method: 'cash' | 'card' | 'transfer' | 'other';
  date: string;
  concept: string;
  notes?: string;
  receiptNumber?: string;
  registeredBy: string; // userId
  createdAt: timestamp;
}
```

### Tabla: **odontogram** (Estado dental)
```typescript
{
  id: string;
  patientDni: string; // FK
  clinicId: string;
  teeth: Record<number, ToothData>; // JSON con estado de 32 dientes
  lastUpdatedBy: string; // userId
  lastUpdatedAt: timestamp;
}
```

---

## 🌐 API Endpoints Necesarios

### Autenticación
```
POST /api/auth/login          - Login personal de clínica
POST /api/auth/logout         - Logout
GET  /api/auth/me             - Datos del usuario logueado
POST /api/auth/refresh-token  - Renovar token JWT
```

### Clínicas
```
GET  /api/clinics             - Listar clínicas activas (para web)
GET  /api/clinics/:id         - Detalle de clínica
```

### Usuarios (Solo administradores)
```
POST /api/users               - Crear usuario de clínica
GET  /api/users               - Listar usuarios de mi clínica
PUT  /api/users/:id           - Editar usuario
DELETE /api/users/:id         - Desactivar usuario
```

### Pacientes
```
GET  /api/patients/dni/:dni   - Buscar paciente por DNI
POST /api/patients            - Crear paciente (desde web o app)
PUT  /api/patients/:dni       - Editar paciente (solo staff)
GET  /api/patients            - Listar pacientes de la clínica
```

### Citas (Turnos)
```
POST /api/appointments        - Crear cita (web o app)
GET  /api/appointments        - Listar citas de la clínica
GET  /api/appointments/:id    - Detalle de cita
PUT  /api/appointments/:id    - Editar/confirmar/cancelar cita
GET  /api/appointments/patient/:dni  - Citas de un paciente
GET  /api/appointments/dentist/:id   - Citas de un dentista
GET  /api/appointments/available     - Horarios disponibles (para web)
```

### Tratamientos
```
POST /api/treatments          - Crear tratamiento
GET  /api/treatments/patient/:dni  - Historial de paciente
PUT  /api/treatments/:id      - Editar tratamiento
```

### Presupuestos
```
POST /api/budgets             - Crear presupuesto
GET  /api/budgets/patient/:dni     - Presupuestos de paciente
GET  /api/budgets/:id         - Detalle de presupuesto
PUT  /api/budgets/:id         - Editar presupuesto
```

### Pagos
```
POST /api/payments            - Registrar pago
GET  /api/payments/patient/:dni    - Pagos de paciente
GET  /api/payments            - Pagos de la clínica (con filtros)
```

### Odontograma
```
GET  /api/odontogram/:dni     - Estado dental del paciente
PUT  /api/odontogram/:dni     - Actualizar odontograma
```

---

## 📱 Pantallas a Modificar/Agregar en la App

### Nuevas Pantallas
1. **Selector de Clínica** (si usuario trabaja en varias)
2. **Búsqueda de Paciente por DNI** (pantalla principal)
3. **Registro Rápido de Paciente** (cuando DNI no existe)
4. **Vista de Citas Pendientes de Confirmación** (las que vienen de web)
5. **Asignar Dentista a Cita** (para secretarias)

### Pantallas a Modificar
1. **Login**: Agregar campo de clínica si es necesario
2. **Pacientes**: Cambiar de "lista completa" a "búsqueda por DNI"
3. **Nuevo Paciente**: Forzar DNI como campo obligatorio y único
4. **Detalle de Paciente**: Mostrar quién creó y quién modificó por última vez
5. **Calendario**: Filtrar por dentista (para secretarias ver todos)
6. **Perfil**: Mostrar clínica actual y rol

---

## 🌐 Flujo Web (Pacientes)

### Página de Reserva de Turno
```
1. Landing page → Botón "Reservar Turno"
2. Formulario:
   ├── Selector de clínica (dropdown con las 3 ubicaciones)
   ├── Campo DNI (sin puntos, solo números)
   └── Botón "Buscar"

3a. Si DNI existe:
   ├── Muestra: "Hola [Nombre], ¿querés reservar un turno?"
   ├── Selector de especialidad/servicio
   ├── Calendario con días disponibles
   ├── Horarios libres
   └── Botón "Confirmar Turno"

3b. Si DNI NO existe:
   ├── "No encontramos tu DNI, completá tus datos:"
   ├── Formulario: Nombre, Apellido, Teléfono, Email, Fecha Nac.
   ├── Botón "Registrarme y Reservar"
   └── Crea paciente + crea cita

4. Confirmación:
   ├── "¡Turno reservado!"
   ├── Mensaje: "Tu turno está pendiente de confirmación"
   ├── "Te contactaremos por WhatsApp/Email para confirmar"
   └── Datos del turno (fecha, hora, clínica, especialidad)
```

### No Incluir en Web
- ❌ Login persistente
- ❌ Dashboard del paciente
- ❌ Historial clínico
- ❌ Pagos online
- ❌ Chat en tiempo real

---

## 🔄 Flujo de Trabajo: Reserva desde Web

```
1. Paciente reserva desde web
   ├── Status: 'pending'
   ├── dentistId: null (sin asignar)
   └── createdFrom: 'web'

2. Notificación a la clínica
   ├── Email automático a clínica
   └── Aparece en app con badge "NUEVO"

3. Secretaria/Dentista en la app
   ├── Ve cita en lista de "Pendientes"
   ├── Revisa datos del paciente
   ├── Asigna a un dentista disponible
   ├── Cambia status a 'confirmed'
   └── Sistema envía confirmación automática por email/SMS

4. Día de la cita
   ├── Dentista ve la cita en su calendario
   ├── Atiende al paciente
   ├── Registra tratamiento en historial
   └── Marca cita como 'completed'
```

---

## 🚀 Funcionalidades Prioritarias

### Fase 1 - MVP (4-6 semanas)
- [x] Login multi-clínica en app
- [x] Búsqueda de pacientes por DNI
- [x] Registro rápido de paciente
- [x] Gestión de citas con filtro por dentista
- [x] Web: Formulario de reserva con DNI
- [x] API básica (auth, patients, appointments)
- [x] Confirmación de citas desde app

### Fase 2 - Gestión Clínica (4-6 semanas)
- [ ] Historial clínico completo
- [ ] Odontograma con persistencia real
- [ ] Presupuestos y aprobación
- [ ] Registro de pagos
- [ ] Reportes básicos (citas del día, ingresos)
- [ ] Notificaciones push en app

### Fase 3 - Optimización (2-4 semanas)
- [ ] Notificaciones automáticas por email/SMS a pacientes
- [ ] Recordatorios de citas (24hs antes)
- [ ] Dashboard de administrador con métricas
- [ ] Exportación de reportes (PDF)
- [ ] Sistema de permisos granular

### Fase 4 - Futuro
- [ ] Inventario de materiales
- [ ] Agenda optimizada con IA
- [ ] Telemedicina (videollamadas)
- [ ] Portal web para pacientes (ver citas, historial limitado)
- [ ] Integración con obras sociales

---

## 🛠️ Stack Tecnológico

### Backend
- **Framework**: Node.js + Express o NestJS
- **Base de datos**: PostgreSQL (relacional)
- **ORM**: Prisma o TypeORM
- **Autenticación**: JWT + bcrypt
- **Email**: Nodemailer o SendGrid
- **SMS**: Twilio (opcional)
- **Storage**: AWS S3 o Cloudinary (imágenes/documentos)

### App Móvil (Actual)
- Expo SDK 54 + React Native
- TypeScript
- Expo Router (file-based navigation)

### Web (Landing + Reservas)
- Next.js 16 + React
- TypeScript
- Tailwind CSS

---

## 📋 Cambios Inmediatos Necesarios

### En `constants/Types.ts`
```typescript
// Agregar:
interface Clinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

interface User {
  id: string;
  clinicId: string;
  email: string;
  role: 'admin' | 'dentist' | 'secretary';
  firstName: string;
  lastName: string;
  specialty?: string;
}

// Modificar Patient:
interface Patient {
  dni: string; // NUEVO: identificador único
  // ... resto igual
}
```

### En `data/dummy.ts`
- Agregar datos de 3 clínicas
- Agregar usuarios con roles diferentes
- Modificar pacientes para incluir DNI
- Agregar appointments con `clinicId`

### Nuevos Archivos
- `app/(auth)/clinic-selector.tsx` - Selector de clínica si usuario tiene varias
- `app/(tabs)/search-patient.tsx` - Búsqueda por DNI
- `app/patients/new-patient.tsx` - Formulario con DNI obligatorio
- `contexts/AuthContext.tsx` - Estado global de usuario logueado
- `contexts/ClinicContext.tsx` - Clínica actual

---

## 🔐 Seguridad

### App Móvil
- JWT con refresh token
- Almacenamiento seguro (expo-secure-store)
- Timeout de sesión (30 min inactividad)
- Validación de permisos por rol

### API
- Rate limiting (prevenir ataques)
- Validación de inputs (evitar SQL injection)
- CORS configurado
- HTTPS obligatorio en producción
- Logs de auditoría (quién modificó qué)

### Web
- Validación de DNI (formato correcto)
- Captcha en formulario de reserva (prevenir spam)
- No almacenar datos sensibles en cookies
- Sanitización de inputs

---

## 📊 Métricas a Trackear

### Por Clínica
- Citas por día/semana/mes
- Tasa de confirmación (de las reservas web)
- Pacientes nuevos vs recurrentes
- Ingresos por período
- Tratamientos más solicitados
- Ocupación de agenda por dentista

### Globales
- Clínicas activas
- Total de pacientes en sistema
- Reservas desde web vs desde app
- Tasa de cancelación

---

**Última actualización**: 17 de noviembre de 2025
