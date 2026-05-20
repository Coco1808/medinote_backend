import { request } from '@/utils/request';
import type { FamilyRelation } from '@/types';

export const familyApi = {
  createInvitation(patientId: string) {
    return request<{ inviteCode: string; expiresAt: string; sharePath: string }>({
      url: '/family/invitations',
      method: 'POST',
      data: { patientId },
    });
  },

  acceptInvitation(code: string) {
    return request<{ invitationId: string; needPatientConfirm: boolean }>({
      url: '/family/invitations/accept',
      method: 'POST',
      data: { code },
    });
  },

  confirmInvitation(id: string) {
    return request<{ success: boolean }>({
      url: `/family/invitations/${id}/confirm`,
      method: 'POST',
    });
  },

  relations() {
    return request<{
      myPatientsFamily: FamilyRelation[];
      joinedAsFamily: FamilyRelation[];
    }>({ url: '/family/relations' });
  },

  updatePermission(relationId: string, data: Record<string, number>) {
    return request<FamilyRelation>({
      url: `/family/relations/${relationId}`,
      method: 'PATCH',
      data,
    });
  },

  removeRelation(relationId: string) {
    return request<{ success: boolean }>({
      url: `/family/relations/${relationId}`,
      method: 'DELETE',
    });
  },

  messages(patientId: string) {
    return request<{ id: string; content: string; createdAt: string }[]>({
      url: `/family/patients/${patientId}/messages`,
    });
  },

  sendMessage(patientId: string, content: string, parentId?: string) {
    return request({
      url: `/family/patients/${patientId}/messages`,
      method: 'POST',
      data: { content, parentId },
    });
  },
};
