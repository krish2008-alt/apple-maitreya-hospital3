import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type { BookingStatus } from "../backend.d";
import type {
  BookingPublic,
  DoctorPublic,
  PaymentPublic,
  Review,
  TimeSlot,
} from "../backend.d";
import type {
  CreateBookingInput,
  CreatePaymentInput,
  CreateReviewInput,
} from "../types/hospital";

function useBackend() {
  return useActor(createActor);
}

// ─── Doctor hooks ─────────────────────────────────────────────────────────────

export function useDoctors() {
  const { actor, isFetching } = useBackend();
  return useQuery<DoctorPublic[]>({
    queryKey: ["doctors"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDoctors();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useDoctor(doctorId: bigint | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<DoctorPublic | null>({
    queryKey: ["doctor", doctorId?.toString()],
    queryFn: async () => {
      if (!actor || doctorId === null) return null;
      return actor.getDoctor(doctorId);
    },
    enabled: !!actor && !isFetching && doctorId !== null,
  });
}

// ─── Slot hooks ───────────────────────────────────────────────────────────────

export function useAvailableSlots(doctorId: bigint | null, date: string) {
  const { actor, isFetching } = useBackend();
  return useQuery<TimeSlot[]>({
    queryKey: ["slots", doctorId?.toString(), date],
    queryFn: async () => {
      if (!actor || doctorId === null || !date) return [];
      return actor.getAvailableSlots(doctorId, date);
    },
    enabled: !!actor && !isFetching && doctorId !== null && !!date,
  });
}

// ─── Booking hooks ────────────────────────────────────────────────────────────

export function useMyBookings() {
  const { actor, isFetching } = useBackend();
  return useQuery<BookingPublic[]>({
    queryKey: ["my-bookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateBookingInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.createBooking(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["slots"] });
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    },
  });
}

export function useCancelBooking() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (bookingId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.cancelBooking(bookingId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
    },
  });
}

// ─── Payment hooks ────────────────────────────────────────────────────────────

export function useRecordPayment() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreatePaymentInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.recordPayment(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
  });
}

export function useConfirmPayment() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (paymentId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.confirmPayment(paymentId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["admin-payments"] });
    },
  });
}

export function useFailPayment() {
  const { actor } = useBackend();
  return useMutation({
    mutationFn: async (paymentId: bigint) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.failPayment(paymentId);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
  });
}

// ─── Review hooks ─────────────────────────────────────────────────────────────

export function useReviews() {
  const { actor, isFetching } = useBackend();
  return useQuery<Review[]>({
    queryKey: ["reviews"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listReviews();
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1000,
  });
}

export function useSubmitReview() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateReviewInput) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.submitReview(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["reviews"] });
    },
  });
}

// ─── Admin hooks ──────────────────────────────────────────────────────────────

export function useAdminBookings() {
  const { actor, isFetching } = useBackend();
  return useQuery<BookingPublic[]>({
    queryKey: ["admin-bookings"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.adminListAllBookings();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminPayments() {
  const { actor, isFetching } = useBackend();
  return useQuery<PaymentPublic[]>({
    queryKey: ["admin-payments"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.adminListAllPayments();
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminDoctorBookings(doctorId: bigint | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<BookingPublic[]>({
    queryKey: ["admin-doctor-bookings", doctorId?.toString()],
    queryFn: async () => {
      if (!actor || doctorId === null) return [];
      const result = await actor.adminGetDoctorBookings(doctorId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    enabled: !!actor && !isFetching && doctorId !== null,
  });
}

export function useAdminSetDoctorActive() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      doctorId,
      isActive,
    }: { doctorId: bigint; isActive: boolean }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminSetDoctorActive(doctorId, isActive);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["doctors"] });
    },
  });
}

export function useAdminOverrideBookingStatus() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      status,
    }: { bookingId: bigint; status: BookingStatus }) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminOverrideBookingStatus(bookingId, status);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["my-bookings"] });
    },
  });
}

export function useAdminAddAdmin() {
  const { actor } = useBackend();
  return useMutation({
    mutationFn: async (principal: Principal) => {
      if (!actor) throw new Error("Not connected");
      const result = await actor.adminAddAdmin(principal);
      if (result.__kind__ === "err") throw new Error(result.err);
    },
  });
}

export function useIsAdmin(principal: Principal | null) {
  const { actor, isFetching } = useBackend();
  return useQuery<boolean>({
    queryKey: ["is-admin", principal?.toString()],
    queryFn: async () => {
      if (!actor || !principal) return false;
      return actor.isAdmin(principal);
    },
    enabled: !!actor && !isFetching && !!principal,
  });
}
