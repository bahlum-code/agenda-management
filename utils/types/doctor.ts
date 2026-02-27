export interface DoctorAvailability {
  id: number;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface DoctorBilling {
  id: number;
  doctorId: number;
  totalAmount: string;
}

export interface Specialty {
  id: number;
  specialtyName: string;
}

export interface Doctor {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  clinicAddress: string;
  specialty: string;
  Specialty: Specialty | null;
  DoctorAvailabilities: DoctorAvailability[];
  DoctorBillings: DoctorBilling[];
}