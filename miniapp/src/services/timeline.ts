import { request } from '@/utils/request';
import type { TimelineEvent } from '@/types';

export const timelineApi = {
  get(patientId: string, from: string, to: string) {
    return request<{ items: TimelineEvent[] }>({
      url: `/patients/${patientId}/timeline?from=${from}&to=${to}`,
    });
  },
};
