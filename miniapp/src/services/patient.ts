import { request } from '@/utils/request';
import type { Patient } from '@/types';

export const patientApi = {
  list() {
    return request<{ items: Patient[] }>({ url: '/patients' });
  },

  get(id: string) {
    return request<Patient>({ url: `/patients/${id}` });
  },

  create(data: Partial<Patient>) {
    return request<Patient>({ url: '/patients', method: 'POST', data });
  },

  update(id: string, data: Partial<Patient>) {
    return request<Patient>({ url: `/patients/${id}`, method: 'PATCH', data });
  },

  remove(id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${id}`,
      method: 'DELETE',
    });
  },
};
