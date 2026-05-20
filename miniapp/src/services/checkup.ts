import { request } from '@/utils/request';
import type { Checkup } from '@/types';

export const checkupApi = {
  list(patientId: string) {
    return request<{ items: Checkup[] }>({
      url: `/patients/${patientId}/checkups`,
    });
  },

  create(patientId: string, data: Partial<Checkup>) {
    return request<Checkup>({
      url: `/patients/${patientId}/checkups`,
      method: 'POST',
      data,
    });
  },

  update(patientId: string, id: string, data: Partial<Checkup>) {
    return request<Checkup>({
      url: `/patients/${patientId}/checkups/${id}`,
      method: 'PATCH',
      data,
    });
  },

  remove(patientId: string, id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${patientId}/checkups/${id}`,
      method: 'DELETE',
    });
  },
};
