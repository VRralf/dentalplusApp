/**
 * Tipos TypeScript para DentalPlus
 */

export interface Patient {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  allergies: string[];
  medicalConditions: string[];
  lastVisit?: string;
  nextAppointment?: string;
  photo?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  duration: number; // minutos
  type: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Treatment {
  id: string;
  patientId: string;
  date: string;
  type: string;
  tooth?: string;
  description: string;
  cost: number;
  notes?: string;
}

export interface Budget {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  validUntil: string;
  items: BudgetItem[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  notes?: string;
}

export interface BudgetItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Payment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  amount: number;
  method: 'cash' | 'card' | 'transfer';
  concept: string;
  notes?: string;
}

export interface Dentist {
  id: string;
  firstName: string;
  lastName: string;
  specialty: string;
  licenseNumber: string;
  email: string;
  phone: string;
  clinicName: string;
  clinicAddress: string;
  photo?: string;
}
