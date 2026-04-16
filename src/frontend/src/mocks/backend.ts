import type { backendInterface, BookingPublic, DoctorPublic, PaymentPublic, Review } from "../backend";
import { BookingStatus, PaymentStatus } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const anon = Principal.anonymous();

const sampleDoctors: DoctorPublic[] = [
  {
    id: BigInt(0),
    name: "Dr. Aroon Narendra Trivedi",
    specialty: "Pediatric & Neonatal Urologist / Surgeon",
    isActive: true,
    availableSlots: [
      { hour: BigInt(9), minute: BigInt(0) },
      { hour: BigInt(10), minute: BigInt(0) },
      { hour: BigInt(11), minute: BigInt(0) },
      { hour: BigInt(14), minute: BigInt(0) },
      { hour: BigInt(15), minute: BigInt(0) },
    ],
  },
  {
    id: BigInt(1),
    name: "Dr. K.C. Jain",
    specialty: "Spine & Brain Surgeon – MCh Neurosurgery AIIMS",
    isActive: true,
    availableSlots: [
      { hour: BigInt(9), minute: BigInt(0) },
      { hour: BigInt(10), minute: BigInt(0) },
      { hour: BigInt(14), minute: BigInt(0) },
    ],
  },
  {
    id: BigInt(2),
    name: "Dr. Ashutosh Shah",
    specialty: "Cosmetic / Plastic Surgeon",
    isActive: true,
    availableSlots: [
      { hour: BigInt(11), minute: BigInt(0) },
      { hour: BigInt(15), minute: BigInt(0) },
      { hour: BigInt(16), minute: BigInt(0) },
    ],
  },
];

const sampleReviews: Review[] = [
  {
    id: BigInt(0),
    patientPrincipal: anon,
    rating: BigInt(5),
    text: "Exceptional care from the entire team. Dr. Trivedi handled my child's case with utmost professionalism and compassion. Highly recommend!",
    timestamp: BigInt(Date.now() * 1_000_000),
  },
  {
    id: BigInt(1),
    patientPrincipal: anon,
    rating: BigInt(5),
    text: "Dr. K.C. Jain is a phenomenal neurosurgeon. His expertise and calm demeanor gave our family immense confidence. World-class treatment at Apple Maitreya.",
    timestamp: BigInt(Date.now() * 1_000_000),
  },
  {
    id: BigInt(2),
    patientPrincipal: anon,
    rating: BigInt(4),
    text: "Very clean and well-organized hospital. The staff is courteous and the facilities are top-notch. Waiting time could be reduced a little.",
    timestamp: BigInt(Date.now() * 1_000_000),
  },
  {
    id: BigInt(3),
    patientPrincipal: anon,
    rating: BigInt(5),
    text: "Dr. Ashutosh Shah performed cosmetic surgery on me and the results are beyond my expectations. The hospital ambiance is luxurious and calming.",
    timestamp: BigInt(Date.now() * 1_000_000),
  },
  {
    id: BigInt(4),
    patientPrincipal: anon,
    rating: BigInt(4),
    text: "Great experience overall. Online booking was seamless, and the consultation was thorough. Apple Maitreya sets a new standard for private hospitals in Surat.",
    timestamp: BigInt(Date.now() * 1_000_000),
  },
];

const sampleBooking: BookingPublic = {
  id: BigInt(1),
  status: BookingStatus.confirmed,
  doctorId: BigInt(0),
  date: "2026-04-20",
  createdAt: BigInt(Date.now() * 1_000_000),
  meetingLink: "https://meet.example.com/apple-maitreya-room-abc123",
  patientPrincipal: anon,
  timeSlot: { hour: BigInt(10), minute: BigInt(0) },
};

const samplePayment: PaymentPublic = {
  id: BigInt(1),
  status: PaymentStatus.success,
  bookingId: BigInt(1),
  timestamp: BigInt(Date.now() * 1_000_000),
  amount: BigInt(50000),
};

export const mockBackend: backendInterface = {
  adminAddAdmin: async (_newAdmin) => ({ __kind__: "ok", ok: null }),
  adminGetDoctorBookings: async (_doctorId) => ({ __kind__: "ok", ok: [sampleBooking] }),
  adminListAllBookings: async () => ({ __kind__: "ok", ok: [sampleBooking] }),
  adminListAllPayments: async () => ({ __kind__: "ok", ok: [samplePayment] }),
  adminOverrideBookingStatus: async (_bookingId, _status) => ({ __kind__: "ok", ok: null }),
  adminSetDoctorActive: async (_doctorId, _isActive) => ({ __kind__: "ok", ok: null }),
  cancelBooking: async (_bookingId) => ({ __kind__: "ok", ok: null }),
  confirmPayment: async (_paymentId) => ({ __kind__: "ok", ok: sampleBooking }),
  createBooking: async (_input) => ({ __kind__: "ok", ok: sampleBooking }),
  failPayment: async (_paymentId) => ({ __kind__: "ok", ok: null }),
  getAvailableSlots: async (_doctorId, _date) => [
    { hour: BigInt(9), minute: BigInt(0) },
    { hour: BigInt(10), minute: BigInt(0) },
    { hour: BigInt(14), minute: BigInt(0) },
  ],
  getDoctor: async (_doctorId) => sampleDoctors[0],
  getMyBookings: async () => [sampleBooking],
  isAdmin: async (_principal) => true,
  listDoctors: async () => sampleDoctors,
  listReviews: async () => sampleReviews,
  recordPayment: async (_input) => ({ __kind__: "ok", ok: samplePayment }),
  submitReview: async (_input) => ({
    __kind__: "ok",
    ok: {
      id: BigInt(5),
      patientPrincipal: anon,
      rating: BigInt(5),
      text: "Great service!",
      timestamp: BigInt(Date.now() * 1_000_000),
    },
  }),
};
