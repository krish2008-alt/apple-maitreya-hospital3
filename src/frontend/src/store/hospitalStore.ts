import { create } from "zustand";

export interface BookingDraft {
  doctorId: bigint | null;
  date: string;
  timeSlot: { hour: bigint; minute: bigint } | null;
}

interface User {
  principal: string | null;
  isAdmin: boolean;
}

interface HospitalStore {
  user: User;
  bookingDraft: BookingDraft;
  setUser: (user: Partial<User>) => void;
  setBookingDraft: (draft: Partial<BookingDraft>) => void;
  resetBookingDraft: () => void;
  clearUser: () => void;
}

const defaultBookingDraft: BookingDraft = {
  doctorId: null,
  date: "",
  timeSlot: null,
};

export const useHospitalStore = create<HospitalStore>((set) => ({
  user: {
    principal: null,
    isAdmin: false,
  },
  bookingDraft: defaultBookingDraft,

  setUser: (user) =>
    set((state) => ({
      user: { ...state.user, ...user },
    })),

  clearUser: () =>
    set(() => ({
      user: { principal: null, isAdmin: false },
    })),

  setBookingDraft: (draft) =>
    set((state) => ({
      bookingDraft: { ...state.bookingDraft, ...draft },
    })),

  resetBookingDraft: () =>
    set(() => ({
      bookingDraft: defaultBookingDraft,
    })),
}));
