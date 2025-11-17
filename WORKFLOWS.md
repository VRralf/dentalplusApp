# 🔄 FLUJOS DE TRABAJO - DentalPlus

## Descripción
Este documento define los flujos de trabajo principales para la gestión de una clínica dental, identificando qué pantallas y funcionalidades necesitamos para cada proceso.

---

## 📋 ÍNDICE DE FLUJOS

1. [Primer Contacto y Registro](#1-primer-contacto-y-registro)
2. [Agendamiento de Citas](#2-agendamiento-de-citas)
3. [Atención y Diagnóstico](#3-atención-y-diagnóstico)
4. [Presupuesto y Aprobación](#4-presupuesto-y-aprobación)
5. [Realización del Tratamiento](#5-realización-del-tratamiento)
6. [Cobro y Facturación](#6-cobro-y-facturación)
7. [Seguimiento Post-Tratamiento](#7-seguimiento-post-tratamiento)

---

## 1️⃣ PRIMER CONTACTO Y REGISTRO

### **Actores:** Secretaria / Asistente
### **Objetivo:** Registrar nuevo paciente en el sistema

### **Flujo:**
```
Paciente llama/llega
    ↓
Secretaria abre app
    ↓
Tab "Pacientes" → Botón "Nuevo Paciente"
    ↓
Completa formulario:
  • Datos personales (nombre, DNI, fecha nacimiento)
  • Contacto (teléfono, email, dirección)
  • Obra social / Prepaga
  • Motivo de consulta
    ↓
Guarda → Paciente creado
```

### **Pantallas Involucradas:**
- ✅ `/app/(tabs)/patients.tsx` - Lista de pacientes
- ✅ `/app/patients/new.tsx` - Formulario nuevo paciente
- ✅ `/app/patients/[id].tsx` - Ficha del paciente

### **Estado:** ✅ **COMPLETO**

---

## 2️⃣ AGENDAMIENTO DE CITAS

### **Actores:** Secretaria / Cualquier usuario
### **Objetivo:** Agendar cita para un paciente

### **Flujo:**
```
Tab "Agenda" → Botón "+" Nueva Cita
    ↓
Completa formulario:
  • Selecciona paciente (búsqueda con avatares)
  • Fecha (chips "Hoy"/"Mañana" o selector)
  • Hora (selector)
  • Duración (chips 15/30/45/60/90/120 min)
  • Odontólogo asignado
  • Tipo de tratamiento
  • Notas adicionales
    ↓
Guarda → Cita aparece en agenda
    ↓
Odontólogo ve la cita en su agenda del día
```

### **Pantallas Involucradas:**
- ✅ `/app/(tabs)/calendar.tsx` - Agenda/calendario
- ✅ `/app/appointments/new.tsx` - Nueva cita
- ✅ `/app/appointments/[id].tsx` - Detalle de cita
- ⚠️ **FALTA:** Selector de odontólogo en formulario

### **Estado:** ⚠️ **CASI COMPLETO** (falta selector de dentista)

---

## 3️⃣ ATENCIÓN Y DIAGNÓSTICO

### **Actores:** Odontólogo
### **Objetivo:** Examinar paciente y determinar tratamiento necesario

### **Flujo:**
```
Odontólogo ve cita en agenda
    ↓
Abre ficha del paciente
    ↓
Revisa:
  • Tab "Info" - Datos del paciente
  • Tab "Historial" - Tratamientos previos
  • Tab "Documentos" - Estudios, radiografías
    ↓
Examina al paciente
    ↓
OPCIÓN A: Usa Odontograma visual
  • Marca piezas afectadas
  • Indica tipo de problema
  • Guarda diagnóstico
    ↓
OPCIÓN B: Toma notas
  • Tab "Notas" → Escribe diagnóstico
  • Identifica tratamientos necesarios
```

### **Pantallas Involucradas:**
- ✅ `/app/patients/[id].tsx` - Ficha completa del paciente
- ❌ **FALTA:** `/app/patients/[id]/odontogram.tsx` - Odontograma visual
- ✅ Tab "Notas" en ficha (básico)

### **Estado:** ⚠️ **PARCIAL** (falta odontograma)

---

## 4️⃣ PRESUPUESTO Y APROBACIÓN

### **Actores:** Odontólogo / Secretaria
### **Objetivo:** Crear presupuesto y obtener aprobación del paciente

### **Flujo:**
```
Desde ficha del paciente
    ↓
Tab "Presupuestos" → Botón "Nuevo Presupuesto"
    ↓
Buscador de tratamientos:
  • Input de búsqueda filtra por nombre/descripción
  • Tratamientos agrupados por 7 categorías:
    - 🛡️ Preventivos, 🔧 Restauradores, ✨ Estéticos
    - ⚕️ Cirugía, 📐 Ortodoncia, 🦷 Endodoncia, 📋 Otros
  • Cada tratamiento muestra: nombre, duración, precio
  • Tap en tratamiento → Se agrega al presupuesto
    ↓
Items agregados:
  • Control de cantidad (botones +/-)
  • Precio unitario y subtotal por item
  • Botón X para eliminar
    ↓
Opciones:
  • Descuento (%) editable
  • Validez en días (default 30)
  • Notas/observaciones
    ↓
Sistema calcula automáticamente:
  • Subtotal de todos los items
  • Monto de descuento
  • Duración total estimada
  • Total final
    ↓
Guarda → Presupuesto creado con estado "Pendiente"
```

### **Edición y Gestión:**
```
Desde Tab "Presupuestos" → Tap en presupuesto
    ↓
Modo Vista (por defecto):
  • Estado con badge de color
  • Fechas (creado, válido hasta)
  • Lista de tratamientos y totales
  • Notas
  • Botones: "Enviar" e "Imprimir"
    ↓
Tap en ícono lápiz → Modo Edición:
  • Cambiar estado (Aprobar/Rechazar)
  • Agregar más tratamientos (con buscador)
  • Editar cantidades
  • Eliminar tratamientos
  • Modificar descuento y notas
  • Acciones: Duplicar o Eliminar presupuesto
  • Botón: "Guardar Cambios"
```

### **Estados del Presupuesto:**
- 🟡 **Pendiente** - Recién creado, esperando revisión
- 🔵 **Enviado** - Compartido con el paciente
- 🟢 **Aprobado/Aceptado** - Paciente acepta el presupuesto
- 🔴 **Rechazado** - Paciente rechaza o presupuesto cancelado
- ⚫ **Borrador** - En construcción, no finalizado

### **Pantallas Implementadas:**
- ✅ `/app/patients/[id].tsx` - Tab "Presupuestos" con lista
- ✅ `/app/budgets/new.tsx` - Crear presupuesto con buscador inteligente
- ✅ `/app/budgets/[id].tsx` - Ver/Editar presupuesto (modo dual)
- ❌ `/app/budgets/[id]/preview.tsx` - Vista previa para enviar/imprimir (pendiente)

### **Características Implementadas:**
✅ Buscador inteligente de tratamientos con filtro en tiempo real
✅ Agrupación automática por categorías
✅ Cálculo automático de totales y descuentos
✅ Control de cantidades por tratamiento
✅ Sistema de estados con colores visuales
✅ Modo vista/edición con toggle
✅ Alertas de confirmación para acciones críticas
✅ Lista clickeable de presupuestos en ficha del paciente

### **Estado:** ✅ **FUNCIONAL** (falta envío/impresión)

---

## 5️⃣ REALIZACIÓN DEL TRATAMIENTO

### **Actores:** Odontólogo
### **Objetivo:** Registrar el tratamiento realizado

### **Flujo:**
```
Durante/después de atender al paciente
    ↓
Ficha del paciente → Tab "Historial"
    ↓
Botón "Registrar Tratamiento"
    ↓
Completa formulario:
  • Fecha (chips o selector día/mes/año)
  • Tipo de tratamiento (12 opciones)
  • Pieza dental (notación FDI)
  • Costo (chips $15k-$150k o manual)
  • Descripción detallada
  • Materiales utilizados
  • Notas adicionales
    ↓
Guarda → Aparece en historial
    ↓
Se vincula automáticamente a:
  • Presupuesto (si existe)
  • Pago pendiente
```

### **Pantallas Involucradas:**
- ✅ `/app/patients/[id]/new-treatment.tsx` - Registrar tratamiento
- ✅ Tab "Historial" en ficha del paciente
- ⚠️ **FALTA:** Vinculación con presupuesto

### **Estado:** ✅ **COMPLETO** (falta integración con presupuestos)

---

## 6️⃣ COBRO Y FACTURACIÓN

### **Actores:** Secretaria / Asistente
### **Objetivo:** Registrar pago y emitir comprobante

### **Flujo:**
```
Ficha del paciente → Tab "Pagos"
    ↓
Ve lista de:
  • Tratamientos realizados pendientes
  • Pagos parciales
  • Saldo total
    ↓
Botón "Registrar Pago"
    ↓
Completa formulario:
  • Monto a pagar
  • Método de pago:
    - Efectivo
    - Débito
    - Crédito (cuotas)
    - Transferencia
    - Obra Social (% cobertura)
  • Fecha
  • Concepto (vincula a tratamiento)
  • Descuento (si aplica)
    ↓
Sistema calcula:
  • Saldo restante
  • Actualiza estado del presupuesto
    ↓
Genera comprobante:
  • Vista previa
  • Enviar por email
  • Imprimir
```

### **Pantallas Necesarias:**
- ✅ Tab "Pagos" en ficha (vista lista)
- ❌ `/app/payments/new.tsx` - Registrar pago
- ❌ `/app/payments/[id].tsx` - Detalle del pago
- ❌ `/app/payments/[id]/receipt.tsx` - Comprobante para imprimir

### **Estado:** ⚠️ **PARCIAL** (solo vista, falta registro)

---

## 7️⃣ SEGUIMIENTO POST-TRATAMIENTO

### **Actores:** Secretaria / Odontólogo
### **Objetivo:** Agendar controles y dar seguimiento

### **Flujo:**
```
Después de tratamiento
    ↓
Ficha del paciente → Tab "Citas"
    ↓
Botón "Nueva Cita"
    ↓
Agenda control:
  • Fecha sugerida (ej: +1 semana)
  • Duración corta (15-30 min)
  • Tipo: "Control post-[tratamiento]"
  • Mismo odontólogo
    ↓
Sistema puede (opcional):
  • Enviar recordatorio automático
  • Notificar al paciente
```

### **Pantallas Involucradas:**
- ✅ `/app/appointments/new.tsx` - Nueva cita
- ❌ **FALTA:** Sistema de recordatorios/notificaciones

### **Estado:** ✅ **COMPLETO** (básico, sin recordatorios)

---

## 🎯 PRIORIZACIÓN PARA MVP

### **FASE 1 - MVP Básico** ✅ (COMPLETADO)
- [x] Registro de pacientes
- [x] Agendamiento de citas
- [x] Registro de tratamientos
- [x] Vista de historial
- [x] Selección multi-usuario
- [x] Sistema de presupuestos (crear, ver, editar, cambiar estado)

### **FASE 2 - MVP Funcional** (EN PROGRESO)
**Completado:**
1. ✅ **Presupuestos completos** (nuevo, lista, detalle/edición con buscador inteligente)

**Prioridad Alta:**
2. ❌ **Registro de Pagos** (formulario completo) ← **SIGUIENTE RECOMENDADO**
3. ❌ **Odontograma visual** (mapa dental interactivo)
4. ❌ **Vista previa/impresión de presupuestos** (PDF o compartir)

**Prioridad Media:**
5. ⚠️ Selector de odontólogo en citas
6. ⚠️ Vinculación presupuesto-tratamiento-pago
7. ❌ Comprobantes de pago imprimibles
- [x] Vista de historial
- [x] Selección multi-usuario

### **FASE 2 - MVP Funcional** (SIGUIENTE)
**Prioridad Alta:**
1. ❌ **Presupuestos** (nuevo, lista, detalle, envío)
2. ❌ **Registro de Pagos** (formulario completo)
3. ❌ **Odontograma visual** (mapa dental interactivo)

**Prioridad Media:**
4. ⚠️ Selector de odontólogo en citas
5. ⚠️ Vinculación presupuesto-tratamiento-pago
6. ❌ Comprobantes imprimibles

### **FASE 3 - MVP Completo**
**Prioridad Baja:**
7. ❌ Recordatorios automáticos
8. ❌ Estadísticas y reportes
9. ❌ Gestión de inventario
10. ❌ Backup y sincronización

---

## 📊 RESUMEN DE ESTADO ACTUALIZADO

| Flujo | Estado | Pantallas Completadas | Prioridad Siguiente |
|-------|--------|----------------------|-------------------|
| 1. Primer Contacto | ✅ 100% | Todas | - |
| 2. Agendamiento | ⚠️ 90% | 2/2 | Selector dentista |
| 3. Diagnóstico | ⚠️ 60% | 1/2 | Odontograma |
| 4. Presupuesto | ✅ 85% | 3/4 | Vista previa/Envío |
| 5. Tratamiento | ✅ 100% | Todas | - |
| 6. Cobro | ⚠️ 30% | 1/4 | **Registro de pagos** |
| 7. Seguimiento | ✅ 100% | Todas | - |

---

## 🚀 SIGUIENTE PASO RECOMENDADO

**Opción 1: Registro de Pagos** (`/app/payments/new.tsx`)
- **Por qué:** Completa el ciclo comercial (presupuesto → tratamiento → cobro)
- **Impacto:** Alto - funcionalidad crítica para operar
- **Complejidad:** Media - formulario con múltiples métodos de pago
- **Conecta con:** Presupuestos aprobados y tratamientos realizados

**Opción 2: Vista Previa de Presupuestos** (`/app/budgets/[id]/preview.tsx`)
- **Por qué:** Permite enviar/imprimir presupuestos profesionales
- **Impacto:** Alto - mejora presentación al cliente
- **Complejidad:** Media-Alta - requiere diseño de documento
- **Conecta con:** Sistema de presupuestos ya implementado

**Opción 3: Odontograma Visual** (`/app/patients/[id]/odontogram.tsx`)
- **Por qué:** Herramienta visual profesional para diagnóstico
- **Impacto:** Alto - diferenciador vs competencia
- **Complejidad:** Alta - requiere gráficos interactivos
- **Conecta con:** Diagnóstico y registro de tratamientos

**Recomendación:** Continuar con **Registro de Pagos** para completar el flujo comercial end-to-end.
- Permite generar documentos formales

**Pantallas a crear:**
1. `/app/patients/[id]/budgets.tsx` - Tab de presupuestos en ficha
2. `/app/budgets/new.tsx` - Formulario crear presupuesto
3. `/app/budgets/[id].tsx` - Vista/edición presupuesto
4. `/app/budgets/[id]/preview.tsx` - Vista previa para enviar/imprimir

---

## 📝 NOTAS TÉCNICAS

- Todos los flujos usan datos de `/data/clinicConfig.ts` (tratamientos, precios, materiales)
- Sistema multi-usuario respeta roles (odontólogo, asistente, secretaria)
- No hay backend: todo es dummy data por ahora
- Color scheme: Verde dental (#00A896) en todas las pantallas

---

## 🎨 DETALLES DE IMPLEMENTACIÓN - PRESUPUESTOS

### **Buscador Inteligente de Tratamientos:**
- Input con icono de búsqueda
- Filtra en tiempo real por nombre y descripción
- Botón X para limpiar búsqueda
- Lista scroll vertical (máx 400px de altura)
- Agrupación automática por 7 categorías con emojis
- Cada tratamiento muestra: nombre, precio, duración, botón +

### **Gestión de Items:**
- Cards con información completa por tratamiento
- Control de cantidad con botones +/- (mínimo 1)
- Cálculo automático de subtotal por item
- Botón X rojo para eliminar (con confirmación)
- Validación: no permite guardar sin items

### **Cálculo de Totales:**
- Subtotal: suma de todos los items
- Descuento: % aplicable sobre subtotal
- Total final con descuento aplicado
- Duración total estimada (suma de duraciones × cantidades)
- Actualización en tiempo real

### **Sistema de Estados:**
- Badges con colores distintivos por estado
- Transiciones de estado con alertas de confirmación
- Solo presupuestos "Pendientes" pueden cambiar a Aprobado/Rechazado
- Estados afectan acciones disponibles

### **Modo Dual Vista/Edición:**
- Toggle con ícono de lápiz en header
- Vista: solo lectura, botones de enviar/imprimir
- Edición: campos editables, buscador, acciones de gestión
- Guardado con confirmación visual

### **Validaciones:**
- Cantidad mínima de 1 por tratamiento
- Descuento debe ser número entre 0-100
- Validez en días debe ser número positivo
- Confirmación para acciones destructivas (eliminar)
- Alertas claras en español

Esta información detallada facilita la presentación al cliente y la continuidad del desarrollo.
