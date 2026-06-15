import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { HospitalCampus, FontLevel, Patient, AppointmentRecord } from '@/types';
import { CAMPUSES, DEFAULT_CAMPUS_ID } from '@/config/campuses';
import { MOCK_PATIENTS, APPOINTMENT_HISTORY } from '@/data/payments';

interface AppState {
  currentCampusId: string;
  fontLevel: FontLevel;
  patients: Patient[];
  selectedPatientId: string | null;
  appointmentHistory: AppointmentRecord[];
  selectedDepartmentId: string | null;
  selectedDoctorId: string | null;
  selectedScheduleDate: string | null;
  selectedTimeSlotId: string | null;
  pendingPaymentIds: string[];

  setCurrentCampus: (id: string) => void;
  getCurrentCampus: () => HospitalCampus;
  getAllCampuses: () => HospitalCampus[];

  setFontLevel: (level: FontLevel) => void;

  setSelectedPatient: (id: string) => void;
  getDefaultPatient: () => Patient | undefined;
  getSelectedPatient: () => Patient | undefined;

  setSelectedDepartment: (id: string | null) => void;
  setSelectedDoctor: (id: string | null) => void;
  setSelectedScheduleDate: (date: string | null) => void;
  setSelectedTimeSlot: (id: string | null) => void;
  clearAppointmentSelection: () => void;

  togglePendingPayment: (id: string) => void;
  clearPendingPayments: () => void;

  addAppointment: (record: AppointmentRecord) => void;

  initializeTheme: () => void;
}

const FONT_BASE_MAP: Record<FontLevel, { base: string; lg: string; xl: string; twoxl: string; threexl: string }> = {
  standard: { base: '18px', lg: '20px', xl: '24px', twoxl: '28px', threexl: '32px' },
  large: { base: '21px', lg: '23px', xl: '27px', twoxl: '32px', threexl: '36px' },
  xlarge: { base: '24px', lg: '26px', xl: '30px', twoxl: '36px', threexl: '42px' },
};

const applyFontLevel = (level: FontLevel) => {
  const sizes = FONT_BASE_MAP[level];
  const root = document.documentElement;
  root.style.setProperty('--font-size-base', sizes.base);
  root.style.setProperty('--font-size-lg', sizes.lg);
  root.style.setProperty('--font-size-xl', sizes.xl);
  root.style.setProperty('--font-size-2xl', sizes.twoxl);
  root.style.setProperty('--font-size-3xl', sizes.threexl);
  root.style.fontSize = sizes.base;
};

const applyCampusTheme = (campus: HospitalCampus) => {
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', campus.brandColor);
  root.style.setProperty('--brand-primary-light', campus.brandColorLight);
  document.title = `${campus.shortName} - 市人民医院集团`;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentCampusId: DEFAULT_CAMPUS_ID,
      fontLevel: 'standard',
      patients: MOCK_PATIENTS,
      selectedPatientId: MOCK_PATIENTS.find((p) => p.isDefault)?.id || null,
      appointmentHistory: APPOINTMENT_HISTORY,
      selectedDepartmentId: null,
      selectedDoctorId: null,
      selectedScheduleDate: null,
      selectedTimeSlotId: null,
      pendingPaymentIds: [],

      setCurrentCampus: (id) => {
        const campus = CAMPUSES.find((c) => c.id === id);
        if (campus) {
          applyCampusTheme(campus);
          set({ currentCampusId: id });
        }
      },
      getCurrentCampus: () => {
        return CAMPUSES.find((c) => c.id === get().currentCampusId) || CAMPUSES[0];
      },
      getAllCampuses: () => CAMPUSES,

      setFontLevel: (level) => {
        applyFontLevel(level);
        set({ fontLevel: level });
      },

      setSelectedPatient: (id) => set({ selectedPatientId: id }),
      getDefaultPatient: () => MOCK_PATIENTS.find((p) => p.isDefault),
      getSelectedPatient: () => {
        const id = get().selectedPatientId;
        return get().patients.find((p) => p.id === id);
      },

      setSelectedDepartment: (id) => set({ selectedDepartmentId: id, selectedDoctorId: null, selectedScheduleDate: null, selectedTimeSlotId: null }),
      setSelectedDoctor: (id) => set({ selectedDoctorId: id, selectedScheduleDate: null, selectedTimeSlotId: null }),
      setSelectedScheduleDate: (date) => set({ selectedScheduleDate: date, selectedTimeSlotId: null }),
      setSelectedTimeSlot: (id) => set({ selectedTimeSlotId: id }),
      clearAppointmentSelection: () =>
        set({
          selectedDepartmentId: null,
          selectedDoctorId: null,
          selectedScheduleDate: null,
          selectedTimeSlotId: null,
        }),

      togglePendingPayment: (id) => {
        const current = get().pendingPaymentIds;
        if (current.includes(id)) {
          set({ pendingPaymentIds: current.filter((x) => x !== id) });
        } else {
          set({ pendingPaymentIds: [...current, id] });
        }
      },
      clearPendingPayments: () => set({ pendingPaymentIds: [] }),

      addAppointment: (record) => {
        set({ appointmentHistory: [record, ...get().appointmentHistory] });
      },

      initializeTheme: () => {
        const state = get();
        const campus = state.getCurrentCampus();
        applyCampusTheme(campus);
        applyFontLevel(state.fontLevel);
      },
    }),
    {
      name: 'hospital-app-storage',
      onRehydrateStorage: () => (state) => {
        if (state) {
          setTimeout(() => {
            const campus = state.getCurrentCampus();
            applyCampusTheme(campus);
            applyFontLevel(state.fontLevel);
          }, 0);
        }
      },
      partialize: (state) => ({
        currentCampusId: state.currentCampusId,
        fontLevel: state.fontLevel,
        patients: state.patients,
        selectedPatientId: state.selectedPatientId,
        appointmentHistory: state.appointmentHistory,
      }),
    },
  ),
);
