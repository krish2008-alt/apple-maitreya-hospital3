import Types "../types/hospital";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Nat "mo:core/Nat";

module {
  // ── Default slots shared by all 3 doctors ─────────────────────────────────

  let defaultSlots : [Types.TimeSlot] = [
    { hour = 9;  minute = 0 },
    { hour = 10; minute = 0 },
    { hour = 11; minute = 0 },
    { hour = 14; minute = 0 },
    { hour = 15; minute = 0 },
    { hour = 16; minute = 0 },
    { hour = 17; minute = 0 },
  ];

  // ── Doctor helpers ────────────────────────────────────────────────────────

  /// Seed the initial 3 doctors into the doctors list.
  public func seedDoctors(doctors : List.List<Types.Doctor>) {
    doctors.add({
      id              = 0;
      name            = "Dr. Aroon Narendra Trivedi";
      specialty       = "Pediatric & Neonatal Urologist / Surgeon";
      var isActive    = true;
      availableSlots  = defaultSlots;
    });
    doctors.add({
      id              = 1;
      name            = "Dr. K.C. Jain";
      specialty       = "Spine & Brain Surgeon – MCh Neurosurgery AIIMS";
      var isActive    = true;
      availableSlots  = defaultSlots;
    });
    doctors.add({
      id              = 2;
      name            = "Dr. Ashutosh Shah";
      specialty       = "Cosmetic / Plastic Surgeon";
      var isActive    = true;
      availableSlots  = defaultSlots;
    });
  };

  /// Seed 5 initial reviews.
  public func seedReviews(reviews : List.List<Types.Review>, nextReviewId : [var Nat]) {
    let anonymous = Principal.anonymous();
    let now = Time.now();
    let seedData : [(Nat, Text)] = [
      (5, "Exceptional care from the entire team. Dr. Trivedi handled my child's case with utmost professionalism and compassion. Highly recommend!"),
      (5, "Dr. K.C. Jain is a phenomenal neurosurgeon. His expertise and calm demeanor gave our family immense confidence. World-class treatment at Apple Maitreya."),
      (4, "Very clean and well-organized hospital. The staff is courteous and the facilities are top-notch. Waiting time could be reduced a little."),
      (5, "Dr. Ashutosh Shah performed cosmetic surgery on me and the results are beyond my expectations. The hospital ambiance is luxurious and calming."),
      (4, "Great experience overall. Online booking was seamless, and the consultation was thorough. Apple Maitreya sets a new standard for private hospitals in Surat."),
    ];
    for ((rating, text) in seedData.values()) {
      reviews.add({
        id               = nextReviewId[0];
        patientPrincipal = anonymous;
        rating;
        text;
        timestamp        = now;
      });
      nextReviewId[0] += 1;
    };
  };

  /// Convert internal Doctor to shared DoctorPublic.
  public func toPublicDoctor(doc : Types.Doctor) : Types.DoctorPublic {
    { doc with isActive = doc.isActive };
  };

  /// Convert internal Booking to shared BookingPublic.
  public func toPublicBooking(bk : Types.Booking) : Types.BookingPublic {
    {
      bk with
      status      = bk.status;
      meetingLink = bk.meetingLink;
    };
  };

  /// Convert internal Payment to shared PaymentPublic.
  public func toPublicPayment(pmt : Types.Payment) : Types.PaymentPublic {
    { pmt with status = pmt.status };
  };

  // ── Availability ──────────────────────────────────────────────────────────

  func slotEqual(a : Types.TimeSlot, b : Types.TimeSlot) : Bool {
    a.hour == b.hour and a.minute == b.minute;
  };

  /// Return available time slots for a doctor on a given date (exclude already-booked).
  public func getAvailableSlots(
    doctors  : List.List<Types.Doctor>,
    bookings : List.List<Types.Booking>,
    doctorId : Nat,
    date     : Text,
  ) : [Types.TimeSlot] {
    let doctorOpt = doctors.find(func(d : Types.Doctor) : Bool { d.id == doctorId });
    switch (doctorOpt) {
      case (null) { [] };
      case (?doctor) {
        doctor.availableSlots.filter(func(slot : Types.TimeSlot) : Bool {
          not isSlotBooked(bookings, doctorId, date, slot)
        })
      };
    };
  };

  // ── Booking helpers ───────────────────────────────────────────────────────

  /// Check whether a specific slot is already booked (non-cancelled).
  public func isSlotBooked(
    bookings : List.List<Types.Booking>,
    doctorId : Nat,
    date     : Text,
    timeSlot : Types.TimeSlot,
  ) : Bool {
    let found = bookings.find(func(b : Types.Booking) : Bool {
      b.doctorId == doctorId and
      b.date == date and
      slotEqual(b.timeSlot, timeSlot) and
      b.status != #cancelled
    });
    switch (found) { case (?_) true; case null false }
  };

  /// Create a new booking record (caller adds it to the list).
  public func newBooking(
    id     : Nat,
    caller : Principal,
    input  : Types.CreateBookingInput,
  ) : Types.Booking {
    {
      id;
      doctorId         = input.doctorId;
      patientPrincipal = caller;
      date             = input.date;
      timeSlot         = input.timeSlot;
      var status       = #pending;
      var meetingLink  = null;
      createdAt        = Time.now();
    };
  };

  /// Create a new payment record.
  public func newPayment(
    id    : Nat,
    input : Types.CreatePaymentInput,
  ) : Types.Payment {
    {
      id;
      bookingId   = input.bookingId;
      amount      = input.amount;
      var status  = #pending;
      timestamp   = Time.now();
    };
  };

  // ── Meeting link ──────────────────────────────────────────────────────────

  /// Generate a unique consultation URL for a booking.
  /// Format: https://meet.applemaitreya.com/consult-<bookingId>-<hash>
  public func generateMeetingLink(bookingId : Nat, timestamp : Time.Time) : Text {
    // Derive a short hash from timestamp to ensure uniqueness
    let ts     = Int.abs(timestamp);
    let hash   = (ts / 1_000_000) % 1_000_000_000; // 9-digit nanosecond-based hash
    "https://meet.applemaitreya.com/consult-" # bookingId.toText() # "-" # hash.toText()
  };

  // ── Admin helpers ─────────────────────────────────────────────────────────

  /// Return all bookings for a given doctor as public records.
  public func getBookingsByDoctor(
    bookings : List.List<Types.Booking>,
    doctorId : Nat,
  ) : [Types.BookingPublic] {
    bookings
      .filter(func(b : Types.Booking) : Bool { b.doctorId == doctorId })
      .map<Types.Booking, Types.BookingPublic>(func(b) { toPublicBooking(b) })
      .toArray()
  };
};
