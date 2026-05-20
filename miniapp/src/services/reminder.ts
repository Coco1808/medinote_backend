import { request } from '@/utils/request';
import type { Reminder, ReminderLog } from '@/types';

export const reminderApi = {
  today() {
    return request<{ items: ReminderLog[] }>({ url: '/reminders/today' });
  },

  list(patientId: string) {
    return request<{ items: Reminder[] }>({
      url: `/patients/${patientId}/reminders`,
    });
  },

  create(patientId: string, data: Record<string, unknown>) {
    return request<Reminder>({
      url: `/patients/${patientId}/reminders`,
      method: 'POST',
      data,
    });
  },

  update(patientId: string, id: string, data: Record<string, unknown>) {
    return request<Reminder>({
      url: `/patients/${patientId}/reminders/${id}`,
      method: 'PATCH',
      data,
    });
  },

  remove(patientId: string, id: string) {
    return request<{ success: boolean }>({
      url: `/patients/${patientId}/reminders/${id}`,
      method: 'DELETE',
    });
  },

  confirmLog(logId: string) {
    return request<ReminderLog>({
      url: `/reminder-logs/${logId}/confirm`,
      method: 'POST',
    });
  },

  snoozeLog(logId: string, minutes: number) {
    return request<ReminderLog>({
      url: `/reminder-logs/${logId}/snooze`,
      method: 'POST',
      data: { minutes },
    });
  },
};
