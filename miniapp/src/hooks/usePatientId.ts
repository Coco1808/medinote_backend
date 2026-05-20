import { useAppStore } from '@/store/app';

export function usePatientId(): string | null {
  return useAppStore((s) => s.currentPatientId);
}
