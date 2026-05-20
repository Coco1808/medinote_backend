import { request } from '@/utils/request';
import type { MedicalRecord } from '@/types';

export const medicalApi = {
  list(patientId: string) {
    return request<MedicalRecord[]>({
      url: `/patients/${patientId}/medical-records`,
    });
  },

  create(patientId: string, data: Partial<MedicalRecord>) {
    return request<MedicalRecord>({
      url: `/patients/${patientId}/medical-records`,
      method: 'POST',
      data,
    });
  },

  update(patientId: string, id: string, data: Partial<MedicalRecord>) {
    return request<MedicalRecord>({
      url: `/patients/${patientId}/medical-records/${id}`,
      method: 'PATCH',
      data,
    });
  },

  remove(patientId: string, id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${patientId}/medical-records/${id}`,
      method: 'DELETE',
    });
  },
};
