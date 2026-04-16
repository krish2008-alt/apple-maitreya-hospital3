import Time "mo:core/Time";
import Principal "mo:core/Principal";

module {
  // ── Shared / API boundary types ──────────────────────────────────────────

  public type BookingStatus = {
    #pending;
    #confirmed;
    #cancelled;
  };

  public type PaymentStatus = {
    #pending;
    #success;
    #failed;
  };

  public type TimeSlot = {
    hour : Nat;   // 0–23
    minute : Nat; // 0 or 30
  };

  public type Doctor = {
    id : Nat;
    name : Text;
    specialty : Text;
    var isActive : Bool;
    availableSlots : [TimeSlot]; // default available slots per day
  };

  // Shared (immutable) version for API boundary
  public type DoctorPublic = {
    id : Nat;
    name : Text;
    specialty : Text;
    isActive : Bool;
    availableSlots : [TimeSlot];
  };

  public type Booking = {
    id : Nat;
    doctorId : Nat;
    patientPrincipal : Principal;
    date : Text; // ISO-8601 date string, e.g. "2026-04-15"
    timeSlot : TimeSlot;
    var status : BookingStatus;
    var meetingLink : ?Text;
    createdAt : Time.Time;
  };

  // Shared (immutable) version for API boundary
  public type BookingPublic = {
    id : Nat;
    doctorId : Nat;
    patientPrincipal : Principal;
    date : Text;
    timeSlot : TimeSlot;
    status : BookingStatus;
    meetingLink : ?Text;
    createdAt : Time.Time;
  };

  public type Payment = {
    id : Nat;
    bookingId : Nat;
    amount : Nat; // in smallest currency unit (e.g. paise)
    var status : PaymentStatus;
    timestamp : Time.Time;
  };

  // Shared (immutable) version for API boundary
  public type PaymentPublic = {
    id : Nat;
    bookingId : Nat;
    amount : Nat;
    status : PaymentStatus;
    timestamp : Time.Time;
  };

  public type Review = {
    id : Nat;
    patientPrincipal : Principal;
    rating : Nat; // 1–5
    text : Text;
    timestamp : Time.Time;
  };

  // ── Input types ──────────────────────────────────────────────────────────

  public type CreateBookingInput = {
    doctorId : Nat;
    date : Text;
    timeSlot : TimeSlot;
  };

  public type CreatePaymentInput = {
    bookingId : Nat;
    amount : Nat;
  };

  public type CreateReviewInput = {
    rating : Nat;
    text : Text;
  };
};
