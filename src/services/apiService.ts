import { apiFetch } from '../api/client';
import type { HealthResponse, MeResponse, Patient } from '../types/api';

export function getHealth(): Promise<HealthResponse> {
  return apiFetch<HealthResponse>('/api/health');
}

export function getMe(): Promise<MeResponse> {
  return apiFetch<MeResponse>('/api/auth/me');
}

export function getPatients(): Promise<Patient[]> {
  return apiFetch<Patient[]>('/api/patients');
}