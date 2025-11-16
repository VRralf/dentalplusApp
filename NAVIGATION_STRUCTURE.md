# Estructura de Navegación - DentalPlus

Este documento define todas las vistas, pantallas y rutas de la aplicación DentalPlus.

## 📱 Flujo de Autenticación

### 1. Splash Screen
- **Ruta**: `/splash`
- **Descripción**: Pantalla inicial con logo de la app mientras carga
- **Contenido**:
  - Logo de DentalPlus
  - Animación de carga
  - Verificación de sesión activa

### 2. Bienvenida (Welcome)
- **Ruta**: `/welcome`
- **Descripción**: Primera pantalla para usuarios nuevos
- **Contenido**:
  - Mensaje de bienvenida
  - Ilustración dental
  - Botón "Comenzar"
  - Botón "Ya tengo cuenta"

### 3. Onboarding (Tutorial)
- **Ruta**: `/onboarding`
- **Descripción**: Tutorial interactivo en varios pasos que muestra las funcionalidades principales
- **Contenido**:
  - **Paso 1**: Gestión de pacientes - "Administra toda la información de tus pacientes"
  - **Paso 2**: Calendario de citas - "Organiza tu agenda de forma eficiente"
  - **Paso 3**: Historial clínico - "Accede al historial médico completo"
  - **Paso 4**: Presupuestos - "Crea y envía presupuestos fácilmente"
  - Indicadores de progreso (dots)
  - Botón "Siguiente" y "Saltar"

### 4. Login
- **Ruta**: `/login`
- **Descripción**: Pantalla de inicio de sesión
- **Contenido**:
  - Email
  - Contraseña
  - Checkbox "Recordarme"
  - Botón "Iniciar sesión"
  - Link "¿Olvidaste tu contraseña?"
  - Link "Crear cuenta nueva"

### 5. Registro
- **Ruta**: `/register`
- **Descripción**: Formulario de registro para nuevos dentistas
- **Contenido**:
  - Nombre completo
  - Email
  - Teléfono
  - Número de colegiado
  - Nombre de la clínica
  - Contraseña
  - Confirmar contraseña
  - Checkbox términos y condiciones
  - Botón "Registrarse"

### 6. Recuperar Contraseña
- **Ruta**: `/forgot-password`
- **Descripción**: Solicitud de recuperación de contraseña
- **Contenido**:
  - Email
  - Botón "Enviar enlace de recuperación"
  - Mensaje de confirmación

---

## 🏠 Navegación Principal (Tabs)

### 7. Dashboard / Inicio
- **Ruta**: `/home` (tab)
- **Descripción**: Vista principal después del login
- **Contenido**:
  - Saludo personalizado
  - Resumen del día (citas programadas, citas completadas)
  - Próximas citas (lista compacta de hoy y mañana)
  - Accesos rápidos (botones):
    - Nueva cita
    - Nuevo paciente
    - Nuevo presupuesto
  - Estadísticas rápidas:
    - Total pacientes
    - Citas de la semana
    - Ingresos del mes
  - Recordatorios/Notificaciones

### 8. Calendario / Agenda
- **Ruta**: `/calendar` (tab)
- **Descripción**: Vista de calendario con todas las citas
- **Contenido**:
  - Calendario mensual
  - Vista de día/semana/mes (selector)
  - Lista de citas del día seleccionado
  - Botón flotante "Nueva cita"
  - Filtros por estado (pendiente, confirmada, completada, cancelada)
  - Filtros por tipo de tratamiento
  - Búsqueda de citas

### 9. Pacientes
- **Ruta**: `/patients` (tab)
- **Descripción**: Listado y gestión de pacientes
- **Contenido**:
  - Barra de búsqueda
  - Lista de pacientes (nombre, foto, último tratamiento)
  - Botón flotante "Nuevo paciente"
  - Filtros (alfabético, fecha de última visita)
  - Acceso rápido a llamar/mensajear

### 10. Perfil
- **Ruta**: `/profile` (tab)
- **Descripción**: Perfil del dentista y configuración
- **Contenido**:
  - Foto de perfil
  - Nombre y datos del dentista
  - Información de la clínica
  - Opciones:
    - Editar perfil
    - Configuración de notificaciones
    - Horario de atención
    - Ajustes de la app
    - Ayuda y soporte
    - Términos y privacidad
    - Cerrar sesión

---

## 📋 Vistas de Detalle

### 11. Detalle de Paciente
- **Ruta**: `/patients/:id`
- **Descripción**: Información completa de un paciente
- **Contenido**:
  - Tabs superiores:
    - **Info General**: Datos personales, contacto, fecha de nacimiento, etc.
    - **Historial Clínico**: Todos los tratamientos realizados
    - **Citas**: Historial de citas (pasadas y futuras)
    - **Presupuestos**: Presupuestos generados
    - **Documentos**: Radiografías, consentimientos, fotos
    - **Pagos**: Historial de pagos y saldo pendiente
  - Botones de acción:
    - Editar paciente
    - Nueva cita
    - Nuevo presupuesto
    - Llamar/Mensajear
  - Notas importantes
  - Alergias y condiciones médicas destacadas

### 12. Detalle de Cita
- **Ruta**: `/appointments/:id`
- **Descripción**: Información completa de una cita
- **Contenido**:
  - Fecha y hora
  - Paciente (con link a su perfil)
  - Tipo de tratamiento
  - Duración
  - Estado (pendiente, confirmada, en curso, completada, cancelada)
  - Notas de la cita
  - Tratamientos realizados (si ya se completó)
  - Próxima cita sugerida
  - Botones:
    - Editar cita
    - Cancelar cita
    - Confirmar cita
    - Marcar como completada
    - Enviar recordatorio

### 13. Nuevo Tratamiento / Historial Clínico
- **Ruta**: `/patients/:id/new-treatment`
- **Descripción**: Registro de un nuevo tratamiento realizado
- **Contenido**:
  - Fecha del tratamiento
  - Tipo de tratamiento (selector con categorías)
  - Diente(s) afectado(s) (odontograma interactivo)
  - Descripción detallada
  - Materiales utilizados
  - Costo
  - Notas
  - Fotos del antes/después
  - Próxima cita recomendada
  - Botón "Guardar tratamiento"

### 14. Odontograma
- **Ruta**: `/patients/:id/odontogram`
- **Descripción**: Vista del odontograma del paciente
- **Contenido**:
  - Diagrama dental completo (adulto/infantil)
  - Dientes numerados
  - Indicadores de:
    - Caries
    - Endodoncias
    - Coronas
    - Implantes
    - Extracciones
    - Puentes
    - Ortodoncias
  - Leyenda de símbolos
  - Opción de editar
  - Historial de cambios

---

## 💰 Gestión Financiera

### 15. Presupuestos
- **Ruta**: `/budgets`
- **Descripción**: Listado de todos los presupuestos
- **Contenido**:
  - Lista de presupuestos con:
    - Paciente
    - Fecha de creación
    - Monto total
    - Estado (borrador, enviado, aceptado, rechazado)
  - Filtros por estado
  - Búsqueda
  - Botón "Nuevo presupuesto"

### 16. Crear/Editar Presupuesto
- **Ruta**: `/budgets/new` o `/budgets/:id/edit`
- **Descripción**: Formulario para crear o editar presupuesto
- **Contenido**:
  - Seleccionar paciente
  - Fecha de validez
  - Lista de tratamientos:
    - Nombre del tratamiento
    - Descripción
    - Cantidad
    - Precio unitario
    - Descuento
  - Botón "Agregar tratamiento"
  - Subtotal
  - Descuento global
  - Total
  - Notas/Condiciones
  - Botones:
    - Guardar borrador
    - Enviar por email/WhatsApp
    - Imprimir PDF
    - Compartir

### 17. Detalle de Presupuesto
- **Ruta**: `/budgets/:id`
- **Descripción**: Vista detallada de un presupuesto
- **Contenido**:
  - Información del paciente
  - Fecha de creación y validez
  - Estado
  - Lista de tratamientos con precios
  - Total
  - Botones:
    - Editar
    - Marcar como aceptado/rechazado
    - Reenviar
    - Convertir en plan de tratamiento
    - Imprimir/Compartir

### 18. Pagos
- **Ruta**: `/payments`
- **Descripción**: Gestión de pagos
- **Contenido**:
  - Lista de pagos recientes
  - Filtros (pagado, pendiente, parcial)
  - Búsqueda por paciente
  - Estadísticas:
    - Ingresos del día/semana/mes
    - Pagos pendientes
  - Botón "Registrar pago"

### 19. Registrar Pago
- **Ruta**: `/payments/new`
- **Descripción**: Formulario para registrar un pago
- **Contenido**:
  - Seleccionar paciente
  - Tratamiento asociado (opcional)
  - Monto
  - Método de pago (efectivo, tarjeta, transferencia)
  - Fecha
  - Concepto
  - Notas
  - Opción de enviar recibo por email
  - Botón "Registrar pago"

---

## 📊 Reportes y Estadísticas

### 20. Reportes
- **Ruta**: `/reports`
- **Descripción**: Estadísticas y reportes de la clínica
- **Contenido**:
  - Selector de período (hoy, semana, mes, año, personalizado)
  - Gráficos:
    - Ingresos en el tiempo
    - Citas por estado
    - Tratamientos más realizados
    - Tasa de ocupación del calendario
  - Métricas:
    - Total de pacientes nuevos
    - Total de ingresos
    - Promedio de ingresos por paciente
    - Citas canceladas vs completadas
  - Botón "Exportar reporte" (PDF/Excel)

---

## ⚙️ Configuración

### 21. Editar Perfil
- **Ruta**: `/profile/edit`
- **Descripción**: Editar información del dentista
- **Contenido**:
  - Foto de perfil (cambiar)
  - Nombre completo
  - Especialidad
  - Número de colegiado
  - Email
  - Teléfono
  - Dirección de la clínica
  - Horarios de atención
  - Botón "Guardar cambios"

### 22. Configuración de Notificaciones
- **Ruta**: `/settings/notifications`
- **Descripción**: Preferencias de notificaciones
- **Contenido**:
  - Switches para:
    - Recordatorios de citas
    - Nuevas citas reservadas
    - Pagos recibidos
    - Presupuestos aceptados
    - Cumpleaños de pacientes
  - Configurar con cuánta anticipación enviar recordatorios
  - Horario de notificaciones (no molestar)

### 23. Horario de Atención
- **Ruta**: `/settings/schedule`
- **Descripción**: Configurar horarios de trabajo
- **Contenido**:
  - Días de la semana
  - Hora de inicio y fin por día
  - Duración predeterminada de citas
  - Descansos/Bloques no disponibles
  - Días festivos/Vacaciones

### 24. Plantillas de Tratamientos
- **Ruta**: `/settings/treatments`
- **Descripción**: Configurar catálogo de tratamientos
- **Contenido**:
  - Lista de tratamientos predefinidos
  - Cada uno con:
    - Nombre
    - Categoría (Limpieza, Endodoncia, Ortodoncia, etc.)
    - Duración estimada
    - Precio predeterminado
    - Descripción
  - Botón "Agregar tratamiento"
  - Opciones de editar/eliminar

---

## 🔔 Vistas Adicionales

### 25. Notificaciones
- **Ruta**: `/notifications`
- **Descripción**: Centro de notificaciones
- **Contenido**:
  - Lista de notificaciones recientes
  - Tipos:
    - Recordatorios de citas
    - Nuevas citas
    - Pagos
    - Cumpleaños
    - Sistema
  - Marcar como leída
  - Filtrar por tipo
  - Limpiar todas

### 26. Búsqueda Global
- **Ruta**: `/search`
- **Descripción**: Búsqueda universal en la app
- **Contenido**:
  - Barra de búsqueda
  - Resultados agrupados por:
    - Pacientes
    - Citas
    - Tratamientos
    - Presupuestos
  - Filtros de búsqueda
  - Búsquedas recientes

### 27. Documentos del Paciente
- **Ruta**: `/patients/:id/documents`
- **Descripción**: Galería de documentos y archivos
- **Contenido**:
  - Tabs:
    - Radiografías
    - Fotos clínicas
    - Consentimientos informados
    - Recetas
    - Otros documentos
  - Opción de subir archivos
  - Visor de imágenes
  - Opción de compartir/descargar

### 28. Nueva Cita
- **Ruta**: `/appointments/new`
- **Descripción**: Formulario para agendar una cita
- **Contenido**:
  - Seleccionar paciente (o crear nuevo)
  - Fecha y hora
  - Duración
  - Tipo de tratamiento
  - Notas
  - Recordatorios (automático por email/SMS)
  - Botón "Agendar cita"

### 29. Nuevo Paciente
- **Ruta**: `/patients/new`
- **Descripción**: Formulario de registro de nuevo paciente
- **Contenido**:
  - Foto (opcional)
  - Datos personales:
    - Nombre completo
    - Fecha de nacimiento
    - Género
    - DNI/Identificación
  - Contacto:
    - Teléfono
    - Email
    - Dirección
  - Contacto de emergencia
  - Información médica:
    - Alergias
    - Enfermedades crónicas
    - Medicación actual
    - Antecedentes médicos relevantes
  - Odontólogo anterior
  - ¿Cómo nos conoció?
  - Botón "Registrar paciente"

### 30. Ayuda y Soporte
- **Ruta**: `/help`
- **Descripción**: Centro de ayuda
- **Contenido**:
  - Preguntas frecuentes
  - Tutoriales en video
  - Guías de uso
  - Contactar soporte
  - Reportar un problema
  - Sugerencias

---

## 📱 Modales y Overlays

### Modal: Confirmar Acción
- Usado para confirmar acciones importantes (eliminar, cancelar citas, etc.)

### Modal: Filtros Avanzados
- Para calendario, pacientes, presupuestos

### Modal: Seleccionar Fecha/Hora
- Picker de fecha y hora para citas

### Modal: Compartir
- Opciones para compartir presupuestos, reportes (WhatsApp, Email, etc.)

### Modal: Cámara/Galería
- Para subir fotos de perfil o documentos

### Bottom Sheet: Acciones Rápidas
- Menú contextual para acciones en listas (editar, eliminar, compartir, etc.)

---

## 🎨 Notas de Diseño

### Colores Principales (Sugeridos)
- Primario: Azul dental (#2196F3 o similar)
- Secundario: Verde menta (#4CAF50)
- Acento: Naranja suave (#FF9800)
- Fondo: Blanco/Gris claro
- Texto: Gris oscuro (#333333)

### Iconografía
- Tab Home: Casa/Dashboard
- Tab Calendario: Calendario
- Tab Pacientes: Grupo de personas/Lista
- Tab Perfil: Usuario

### Navegación
- Tab bar en la parte inferior para las 4 vistas principales
- Stack navigation para vistas de detalle
- Drawer opcional para acceso rápido a configuración y reportes

---

## 🚀 Prioridades de Desarrollo (MVP)

### Fase 1 - Esencial
1. Autenticación (Login/Registro)
2. Dashboard
3. Pacientes (lista y detalle)
4. Calendario básico
5. Nueva cita
6. Nuevo paciente

### Fase 2 - Importante
7. Historial de tratamientos
8. Odontograma
9. Presupuestos
10. Perfil y configuración básica

### Fase 3 - Complementario
11. Pagos
12. Reportes
13. Notificaciones
14. Documentos
15. Búsqueda global

---

**Última actualización**: 16 de noviembre de 2025
