import { create } from 'zustand';
import Taro from '@tarojs/taro';
import { STORAGE_KEYS } from '@/constants';
import type { Patient, UserInfo } from '@/types';
import { patientApi } from '@/services/patient';

interface AppState {
  user: UserInfo | null;
  patients: Patient[];
  currentPatientId: string | null;
  currentPatient: Patient | null;
  isOwner: boolean;
  setUser: (user: UserInfo | null) => void;
  loadPatients: () => Promise<void>;
  setCurrentPatient: (id: string) => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  patients: [],
  currentPatientId: null,
  currentPatient: null,
  isOwner: true,

  setUser: (user) => set({ user }),

  loadPatients: async () => {
    const res = await patientApi.list();
    const patients = res.items || [];
    set({ patients });

    const savedId = Taro.getStorageSync(STORAGE_KEYS.PATIENT_ID);
    const target =
      patients.find((p) => p.id === savedId) || patients[0] || null;

    if (target) {
      const { currentPatientId } = get();
      if (currentPatientId !== target.id) {
        await get().setCurrentPatient(target.id);
      }
    } else {
      set({ currentPatientId: null, currentPatient: null, isOwner: true });
    }
  },

  setCurrentPatient: async (id: string) => {
    if (get().currentPatientId === id && get().currentPatient) {
      return;
    }
    Taro.setStorageSync(STORAGE_KEYS.PATIENT_ID, id);
    const detail = await patientApi.get(id);
    const user = get().user;
    const isOwner = user ? detail.ownerUserId === user.id : true;
    set({
      currentPatientId: id,
      currentPatient: detail,
      isOwner,
    });
  },

  hydrate: async () => {
    const user = Taro.getStorageSync(STORAGE_KEYS.USER);
    if (user) set({ user });
    const token = Taro.getStorageSync(STORAGE_KEYS.TOKEN);
    if (token) {
      await get().loadPatients();
    }
  },
}));
