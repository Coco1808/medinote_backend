import { request } from '@/utils/request';
import type { DoctorOrder } from '@/types';

export const doctorOrderApi = {
  list(patientId: string) {
    return request<{ items: DoctorOrder[] }>({
      url: `/patients/${patientId}/doctor-orders`,
    });
  },

  create(patientId: string, data: Partial<DoctorOrder>) {
    return request<DoctorOrder>({
      url: `/patients/${patientId}/doctor-orders`,
      method: 'POST',
      data,
    });
  },

  update(patientId: string, id: string, data: Partial<DoctorOrder>) {
    return request<DoctorOrder>({
      url: `/patients/${patientId}/doctor-orders/${id}`,
      method: 'PATCH',
      data,
    });
  },

  remove(patientId: string, id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${patientId}/doctor-orders/${id}`,
      method: 'DELETE',
    });
  },
};
