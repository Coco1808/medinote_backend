import { request } from '@/utils/request';
import type { Medication } from '@/types';

export const medicationApi = {
  list(patientId: string, activeOnly = false) {
    return request<{ items: Medication[] }>({
      url: `/patients/${patientId}/medications?activeOnly=${activeOnly}`,
    });
  },

  create(patientId: string, data: Partial<Medication>) {
    return request<Medication>({
      url: `/patients/${patientId}/medications`,
      method: 'POST',
      data,
    });
  },

  update(patientId: string, id: string, data: Partial<Medication>) {
    return request<Medication>({
      url: `/patients/${patientId}/medications/${id}`,
      method: 'PATCH',
      data,
    });
  },

  remove(patientId: string, id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${patientId}/medications/${id}`,
      method: 'DELETE',
    });
  },
};
