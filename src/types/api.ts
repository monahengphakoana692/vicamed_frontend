export interface HealthResponse {
  status: string;
  service: string;
}

export interface MeResponse {
  authenticated: boolean;
  userId: string;
  email: string | null;
  roles: string[];
}

export interface Patient {
  id: string;
  patientNumber: string | null;
  firstName: string | null;
  lastName: string | null;
  dateOfBirth: string | null;
  sex: string | null;
  nationalId: string | null;
  phoneNumber: string | null;
  email: string | null;
  displayName: string | null;
  isActive: boolean | null;
  createdAt: string | null;
  updatedAt: string | null;
}