export interface DoctorAvailability {
  id: number;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

export interface User {
  clinicAddress: string;
  consultationCost?: string;
  createdAt: string;
  DoctorAvailabilities?: DoctorAvailability[];
  email: string;
  firstName: string;
  id: number;
  lastName: string;
  licenseNumber: string;
  password: string;
  phoneNumber: string;
  role: "Doctor" | "Nurse" | "Admin"; // assuming role could be one of several values
  specialty: string;
  updatedAt: string;
}
