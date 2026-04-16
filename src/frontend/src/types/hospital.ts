import type { Principal } from "@icp-sdk/core/principal";

// Re-export all backend types so pages import from one place
export type {
  TimeSlot,
  BookingPublic,
  DoctorPublic,
  Review,
  PaymentPublic,
  CreateBookingInput,
  CreatePaymentInput,
  CreateReviewInput,
} from "../backend.d";
export { BookingStatus, PaymentStatus } from "../backend.d";

// ─── Doctor (frontend-enriched) ───────────────────────────────────────────────
export interface Doctor {
  id: bigint;
  name: string;
  specialty: string;
  isActive: boolean;
  availableSlots: Array<{ hour: bigint; minute: bigint }>;
  imageUrl?: string;
  bio?: string;
  experience?: number;
  education?: string;
}

// ─── Booking draft (form state) ───────────────────────────────────────────────
export interface BookingDraft {
  doctorId: bigint | null;
  date: string;
  timeSlot: { hour: bigint; minute: bigint } | null;
}

// ─── API result helper ────────────────────────────────────────────────────────
export type ApiResult<T> =
  | { __kind__: "ok"; ok: T }
  | { __kind__: "err"; err: string };

export function isOk<T>(
  result: ApiResult<T>,
): result is { __kind__: "ok"; ok: T } {
  return result.__kind__ === "ok";
}

export function isErr<T>(
  result: ApiResult<T>,
): result is { __kind__: "err"; err: string } {
  return result.__kind__ === "err";
}

// ─── Time slot formatter ──────────────────────────────────────────────────────
export function formatTimeSlot(slot: { hour: bigint; minute: bigint }): string {
  const h = Number(slot.hour);
  const m = Number(slot.minute);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m.toString().padStart(2, "0");
  return `${displayH}:${displayM} ${ampm}`;
}

// ─── Static doctor enrichments ────────────────────────────────────────────────
export const DOCTOR_ENRICHMENTS: Record<
  number,
  { imageUrl: string; bio: string; experience: number; education: string }
> = {
  0: {
    imageUrl: "/assets/dr-trivedi.jpg",
    bio: "Dr. Trivedi is a seasoned physician with over 15 years of experience in internal medicine and critical care.",
    experience: 15,
    education: "MBBS, MD Internal Medicine — Surat Medical College",
  },
  1: {
    imageUrl: "/assets/dr-jain.jpg",
    bio: "Dr. Jain specialises in laparoscopic and general surgery with a record of 2000+ successful procedures.",
    experience: 12,
    education: "MBBS, MS Surgery — Gujarat University",
  },
  2: {
    imageUrl: "/assets/dr-ashutosh.jpg",
    bio: "Dr. Ashutosh brings expertise in orthopaedics and sports medicine, helping patients regain mobility and strength.",
    experience: 10,
    education:
      "MBBS, DNB Orthopaedics — All India Institute of Medical Sciences",
  },
};

// Suppress unused import warning - Principal used in Review type
type _PrincipalRef = Principal;
