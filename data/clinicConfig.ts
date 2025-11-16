/**
 * Configuración de la clínica dental
 * Datos maestros que se configuran una vez y se reutilizan en toda la app
 */

export interface Dentist {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  licenseNumber: string;
  email: string;
  phone: string;
  isActive: boolean;
  schedule?: ClinicSchedule[]; // Horario específico del dentista
}

export interface TreatmentTemplate {
  id: string;
  name: string;
  category: 'preventive' | 'restorative' | 'cosmetic' | 'surgery' | 'orthodontics' | 'endodontics' | 'other';
  defaultPrice: number;
  estimatedDuration: number; // en minutos
  description?: string;
  materials?: string[]; // Materiales comúnmente usados
  requiresAnesthesia?: boolean;
  active: boolean;
}

export interface MaterialTemplate {
  id: string;
  name: string;
  brand?: string;
  unitPrice: number;
  unit: 'unidad' | 'ml' | 'gr' | 'caja';
  stock?: number;
  active: boolean;
}

export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  treatments: string[]; // IDs de tratamientos incluidos
  discountPercentage: number;
  totalPrice: number;
  active: boolean;
}

export interface ClinicSchedule {
  dayOfWeek: number; // 0 = domingo, 1 = lunes, etc.
  isOpen: boolean;
  openTime: string; // "08:00"
  closeTime: string; // "20:00"
  breakStart?: string; // "13:00"
  breakEnd?: string; // "15:00"
}

export interface ClinicInfo {
  id: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  website?: string;
  logo?: string;
  taxId: string; // CUIT/RUT
  ownerEmail: string; // Email del administrador/dueño
  dentists: Dentist[]; // Equipo de odontólogos
  schedule: ClinicSchedule[];
  createdAt: string;
}

// ========================================
// CONFIGURACIÓN DE LA CLÍNICA
// ========================================

export const clinicInfo: ClinicInfo = {
  id: 'clinic-1',
  name: 'DentalPlus',
  address: 'Av. Corrientes 1234',
  city: 'Ciudad Autónoma de Buenos Aires',
  province: 'Buenos Aires',
  postalCode: '1043',
  phone: '+54 11 4567-8900',
  email: 'contacto@dentalplus.com.ar',
  website: 'www.dentalplus.com.ar',
  taxId: '30-12345678-9',
  ownerEmail: 'dra.ramirez@dentalplus.com.ar',
  createdAt: '2024-01-15',
  dentists: [
    {
      id: 'd1',
      firstName: 'Carolina',
      lastName: 'Ramírez',
      specialty: 'Odontología General',
      licenseNumber: 'MN-12345',
      email: 'dra.ramirez@dentalplus.com.ar',
      phone: '+54 11 5555-1111',
      isActive: true,
    },
    {
      id: 'd2',
      firstName: 'Martín',
      lastName: 'Fernández',
      specialty: 'Endodoncia',
      licenseNumber: 'MN-54321',
      email: 'dr.fernandez@dentalplus.com.ar',
      phone: '+54 11 5555-2222',
      isActive: true,
    },
    {
      id: 'd3',
      firstName: 'Lucía',
      lastName: 'Torres',
      specialty: 'Ortodoncia',
      licenseNumber: 'MN-98765',
      email: 'dra.torres@dentalplus.com.ar',
      phone: '+54 11 5555-3333',
      isActive: true,
    },
  ],
  schedule: [
    { dayOfWeek: 0, isOpen: false, openTime: '', closeTime: '' }, // Domingo
    { dayOfWeek: 1, isOpen: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '15:00' }, // Lunes
    { dayOfWeek: 2, isOpen: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '15:00' }, // Martes
    { dayOfWeek: 3, isOpen: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '15:00' }, // Miércoles
    { dayOfWeek: 4, isOpen: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '15:00' }, // Jueves
    { dayOfWeek: 5, isOpen: true, openTime: '08:00', closeTime: '20:00', breakStart: '13:00', breakEnd: '15:00' }, // Viernes
    { dayOfWeek: 6, isOpen: true, openTime: '09:00', closeTime: '13:00' }, // Sábado (medio día)
  ],
};

// ========================================
// CATÁLOGO DE TRATAMIENTOS
// ========================================

export const treatmentTemplates: TreatmentTemplate[] = [
  // PREVENTIVOS
  {
    id: 't1',
    name: 'Consulta Odontológica',
    category: 'preventive',
    defaultPrice: 15000,
    estimatedDuration: 30,
    description: 'Consulta general, revisión y diagnóstico',
    active: true,
  },
  {
    id: 't2',
    name: 'Limpieza Dental (Profilaxis)',
    category: 'preventive',
    defaultPrice: 30000,
    estimatedDuration: 45,
    description: 'Limpieza profunda, remoción de sarro y placa',
    materials: ['Pasta profiláctica', 'Flúor tópico'],
    active: true,
  },
  {
    id: 't3',
    name: 'Aplicación de Flúor',
    category: 'preventive',
    defaultPrice: 8000,
    estimatedDuration: 15,
    description: 'Aplicación tópica de flúor para prevención de caries',
    materials: ['Gel de flúor'],
    active: true,
  },
  {
    id: 't4',
    name: 'Sellado de Fisuras',
    category: 'preventive',
    defaultPrice: 12000,
    estimatedDuration: 30,
    description: 'Sellado preventivo de surcos dentales',
    materials: ['Sellante dental', 'Ácido grabador'],
    active: true,
  },

  // RESTAURATIVOS
  {
    id: 't5',
    name: 'Empaste Simple (1 superficie)',
    category: 'restorative',
    defaultPrice: 25000,
    estimatedDuration: 45,
    description: 'Obturación con resina compuesta',
    materials: ['Resina compuesta', 'Adhesivo dental', 'Ácido grabador'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't6',
    name: 'Empaste Compuesto (2-3 superficies)',
    category: 'restorative',
    defaultPrice: 40000,
    estimatedDuration: 60,
    description: 'Obturación compleja con resina',
    materials: ['Resina compuesta', 'Adhesivo dental', 'Ácido grabador'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't7',
    name: 'Reconstrucción Dental',
    category: 'restorative',
    defaultPrice: 55000,
    estimatedDuration: 90,
    description: 'Reconstrucción de diente muy dañado',
    materials: ['Resina compuesta', 'Adhesivo dental', 'Poste de fibra'],
    requiresAnesthesia: true,
    active: true,
  },

  // ENDODONCIA
  {
    id: 't8',
    name: 'Endodoncia Unirradicular',
    category: 'endodontics',
    defaultPrice: 85000,
    estimatedDuration: 90,
    description: 'Tratamiento de conducto en diente con una raíz',
    materials: ['Limas endodónticas', 'Gutapercha', 'Cemento sellador'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't9',
    name: 'Endodoncia Birradicular',
    category: 'endodontics',
    defaultPrice: 120000,
    estimatedDuration: 120,
    description: 'Tratamiento de conducto en diente con dos raíces',
    materials: ['Limas endodónticas', 'Gutapercha', 'Cemento sellador'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't10',
    name: 'Endodoncia Multirradicular',
    category: 'endodontics',
    defaultPrice: 150000,
    estimatedDuration: 150,
    description: 'Tratamiento de conducto en molar',
    materials: ['Limas endodónticas', 'Gutapercha', 'Cemento sellador'],
    requiresAnesthesia: true,
    active: true,
  },

  // CIRUGÍA
  {
    id: 't11',
    name: 'Extracción Simple',
    category: 'surgery',
    defaultPrice: 35000,
    estimatedDuration: 30,
    description: 'Extracción dental sin complicaciones',
    materials: ['Anestesia local', 'Sutura'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't12',
    name: 'Extracción Compleja',
    category: 'surgery',
    defaultPrice: 60000,
    estimatedDuration: 60,
    description: 'Extracción con elevación de colgajo',
    materials: ['Anestesia local', 'Sutura', 'Antibióticos'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't13',
    name: 'Extracción de Muela del Juicio',
    category: 'surgery',
    defaultPrice: 80000,
    estimatedDuration: 90,
    description: 'Extracción quirúrgica de tercer molar',
    materials: ['Anestesia local', 'Sutura', 'Antibióticos', 'Analgésicos'],
    requiresAnesthesia: true,
    active: true,
  },
  {
    id: 't14',
    name: 'Implante Dental',
    category: 'surgery',
    defaultPrice: 200000,
    estimatedDuration: 120,
    description: 'Colocación de implante osteointegrado',
    materials: ['Implante de titanio', 'Tornillo de cierre', 'Sutura'],
    requiresAnesthesia: true,
    active: true,
  },

  // PRÓTESIS
  {
    id: 't15',
    name: 'Corona de Porcelana',
    category: 'restorative',
    defaultPrice: 120000,
    estimatedDuration: 60,
    description: 'Corona cerámica individual',
    materials: ['Corona de porcelana', 'Cemento dental'],
    active: true,
  },
  {
    id: 't16',
    name: 'Puente Fijo (3 unidades)',
    category: 'restorative',
    defaultPrice: 320000,
    estimatedDuration: 90,
    description: 'Puente dental fijo de tres piezas',
    materials: ['Puente dental', 'Cemento dental'],
    active: true,
  },
  {
    id: 't17',
    name: 'Prótesis Completa (Superior o Inferior)',
    category: 'restorative',
    defaultPrice: 180000,
    estimatedDuration: 60,
    description: 'Dentadura completa removible',
    materials: ['Base acrílica', 'Dientes artificiales'],
    active: true,
  },

  // ORTODONCIA
  {
    id: 't18',
    name: 'Consulta Ortodóncica',
    category: 'orthodontics',
    defaultPrice: 20000,
    estimatedDuration: 45,
    description: 'Evaluación y plan de tratamiento ortodóncico',
    active: true,
  },
  {
    id: 't19',
    name: 'Brackets Metálicos (Arcada Completa)',
    category: 'orthodontics',
    defaultPrice: 350000,
    estimatedDuration: 120,
    description: 'Colocación de brackets tradicionales',
    materials: ['Brackets metálicos', 'Arcos', 'Adhesivo ortodóncico'],
    active: true,
  },
  {
    id: 't20',
    name: 'Control Mensual de Ortodoncia',
    category: 'orthodontics',
    defaultPrice: 25000,
    estimatedDuration: 30,
    description: 'Ajuste y control de brackets',
    materials: ['Arcos', 'Ligaduras'],
    active: true,
  },

  // ESTÉTICOS
  {
    id: 't21',
    name: 'Blanqueamiento Dental LED',
    category: 'cosmetic',
    defaultPrice: 65000,
    estimatedDuration: 90,
    description: 'Blanqueamiento profesional con luz LED',
    materials: ['Gel blanqueador', 'Protector gingival'],
    active: true,
  },
  {
    id: 't22',
    name: 'Carillas de Porcelana (por unidad)',
    category: 'cosmetic',
    defaultPrice: 95000,
    estimatedDuration: 60,
    description: 'Carilla estética de cerámica',
    materials: ['Carilla de porcelana', 'Adhesivo dental'],
    active: true,
  },
];

// ========================================
// CATÁLOGO DE MATERIALES
// ========================================

export const materialTemplates: MaterialTemplate[] = [
  { id: 'm1', name: 'Resina Compuesta A2', brand: '3M', unitPrice: 15000, unit: 'unidad', stock: 5, active: true },
  { id: 'm2', name: 'Resina Compuesta A3', brand: '3M', unitPrice: 15000, unit: 'unidad', stock: 3, active: true },
  { id: 'm3', name: 'Adhesivo Dental Universal', brand: 'Kerr', unitPrice: 25000, unit: 'unidad', stock: 2, active: true },
  { id: 'm4', name: 'Anestesia Lidocaína 2%', brand: 'Septodont', unitPrice: 3000, unit: 'unidad', stock: 20, active: true },
  { id: 'm5', name: 'Agujas Dentales 27G', unitPrice: 500, unit: 'caja', stock: 5, active: true },
  { id: 'm6', name: 'Guantes de Látex (caja 100)', unitPrice: 8000, unit: 'caja', stock: 10, active: true },
  { id: 'm7', name: 'Mascarillas Quirúrgicas (caja 50)', unitPrice: 5000, unit: 'caja', stock: 8, active: true },
  { id: 'm8', name: 'Gel de Flúor Menta', brand: 'Colgate', unitPrice: 8000, unit: 'unidad', stock: 4, active: true },
  { id: 'm9', name: 'Cemento Dental Temporal', brand: 'Kerr', unitPrice: 12000, unit: 'unidad', stock: 2, active: true },
  { id: 'm10', name: 'Cemento Definitivo', brand: 'GC', unitPrice: 35000, unit: 'unidad', stock: 1, active: true },
  { id: 'm11', name: 'Limas Endodónticas Set', brand: 'Dentsply', unitPrice: 45000, unit: 'unidad', stock: 2, active: true },
  { id: 'm12', name: 'Gutapercha (puntas)', unitPrice: 8000, unit: 'caja', stock: 3, active: true },
  { id: 'm13', name: 'Brackets Metálicos Set', brand: 'Ormco', unitPrice: 120000, unit: 'unidad', stock: 1, active: true },
  { id: 'm14', name: 'Arcos Ortodóncicos', brand: 'American Orthodontics', unitPrice: 15000, unit: 'unidad', stock: 5, active: true },
  { id: 'm15', name: 'Gel Blanqueador 35%', brand: 'Philips', unitPrice: 50000, unit: 'unidad', stock: 2, active: true },
];

// ========================================
// PAQUETES DE SERVICIOS
// ========================================

export const servicePackages: ServicePackage[] = [
  {
    id: 'p1',
    name: 'Pack Prevención Anual',
    description: '2 limpiezas + 2 consultas + aplicación de flúor',
    treatments: ['t1', 't1', 't2', 't2', 't3'],
    discountPercentage: 15,
    totalPrice: 75000,
    active: true,
  },
  {
    id: 'p2',
    name: 'Pack Blanqueamiento Completo',
    description: 'Limpieza + blanqueamiento LED + kit para casa',
    treatments: ['t2', 't21'],
    discountPercentage: 10,
    totalPrice: 85000,
    active: true,
  },
  {
    id: 'p3',
    name: 'Pack Familiar (4 personas)',
    description: 'Consulta + limpieza para toda la familia',
    treatments: ['t1', 't1', 't1', 't1', 't2', 't2', 't2', 't2'],
    discountPercentage: 20,
    totalPrice: 140000,
    active: true,
  },
];

// ========================================
// FUNCIONES AUXILIARES
// ========================================

export const getTreatmentById = (id: string): TreatmentTemplate | undefined => {
  return treatmentTemplates.find(t => t.id === id && t.active);
};

export const getTreatmentsByCategory = (category: string): TreatmentTemplate[] => {
  return treatmentTemplates.filter(t => t.category === category && t.active);
};

export const getMaterialById = (id: string): MaterialTemplate | undefined => {
  return materialTemplates.find(m => m.id === id && m.active);
};

export const getActiveTreatments = (): TreatmentTemplate[] => {
  return treatmentTemplates.filter(t => t.active);
};

export const getActiveMaterials = (): MaterialTemplate[] => {
  return materialTemplates.filter(m => m.active);
};

export const getCategoryLabel = (category: string): string => {
  const labels: Record<string, string> = {
    preventive: 'Preventivo',
    restorative: 'Restaurativo',
    cosmetic: 'Estético',
    surgery: 'Cirugía',
    orthodontics: 'Ortodoncia',
    endodontics: 'Endodoncia',
    other: 'Otro',
  };
  return labels[category] || category;
};

// Funciones para gestionar dentistas
export const getDentistById = (id: string): Dentist | undefined => {
  return clinicInfo.dentists.find(d => d.id === id && d.isActive);
};

export const getActiveDentists = (): Dentist[] => {
  return clinicInfo.dentists.filter(d => d.isActive);
};

export const getDentistFullName = (dentist: Dentist): string => {
  return `Dr${dentist.specialty.includes('Dra') ? 'a' : ''}. ${dentist.firstName} ${dentist.lastName}`;
};

export const getClinicFullAddress = (): string => {
  return `${clinicInfo.address}, ${clinicInfo.city}, ${clinicInfo.province}`;
};

