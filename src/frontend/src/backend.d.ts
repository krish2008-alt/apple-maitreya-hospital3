import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TimeSlot {
    hour: bigint;
    minute: bigint;
}
export type Time = bigint;
export interface CreatePaymentInput {
    bookingId: bigint;
    amount: bigint;
}
export interface PaymentPublic {
    id: bigint;
    status: PaymentStatus;
    bookingId: bigint;
    timestamp: Time;
    amount: bigint;
}
export interface CreateBookingInput {
    doctorId: bigint;
    date: string;
    timeSlot: TimeSlot;
}
export interface BookingPublic {
    id: bigint;
    status: BookingStatus;
    doctorId: bigint;
    date: string;
    createdAt: Time;
    meetingLink?: string;
    patientPrincipal: Principal;
    timeSlot: TimeSlot;
}
export interface CreateReviewInput {
    text: string;
    rating: bigint;
}
export interface Review {
    id: bigint;
    text: string;
    patientPrincipal: Principal;
    timestamp: Time;
    rating: bigint;
}
export interface DoctorPublic {
    id: bigint;
    name: string;
    isActive: boolean;
    specialty: string;
    availableSlots: Array<TimeSlot>;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum PaymentStatus {
    pending = "pending",
    success = "success",
    failed = "failed"
}
export interface backendInterface {
    adminAddAdmin(newAdmin: Principal): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminGetDoctorBookings(doctorId: bigint): Promise<{
        __kind__: "ok";
        ok: Array<BookingPublic>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminListAllBookings(): Promise<{
        __kind__: "ok";
        ok: Array<BookingPublic>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminListAllPayments(): Promise<{
        __kind__: "ok";
        ok: Array<PaymentPublic>;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminOverrideBookingStatus(bookingId: bigint, status: BookingStatus): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    adminSetDoctorActive(doctorId: bigint, isActive: boolean): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    cancelBooking(bookingId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    confirmPayment(paymentId: bigint): Promise<{
        __kind__: "ok";
        ok: BookingPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    createBooking(input: CreateBookingInput): Promise<{
        __kind__: "ok";
        ok: BookingPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    failPayment(paymentId: bigint): Promise<{
        __kind__: "ok";
        ok: null;
    } | {
        __kind__: "err";
        err: string;
    }>;
    getAvailableSlots(doctorId: bigint, date: string): Promise<Array<TimeSlot>>;
    getDoctor(doctorId: bigint): Promise<DoctorPublic | null>;
    getMyBookings(): Promise<Array<BookingPublic>>;
    isAdmin(principal: Principal): Promise<boolean>;
    listDoctors(): Promise<Array<DoctorPublic>>;
    listReviews(): Promise<Array<Review>>;
    recordPayment(input: CreatePaymentInput): Promise<{
        __kind__: "ok";
        ok: PaymentPublic;
    } | {
        __kind__: "err";
        err: string;
    }>;
    submitReview(input: CreateReviewInput): Promise<{
        __kind__: "ok";
        ok: Review;
    } | {
        __kind__: "err";
        err: string;
    }>;
}
