import Types "../types/hospital";
import HospitalLib "../lib/hospital";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";
import Time "mo:core/Time";

/// Exposes the public API of the hospital domain.
/// State is injected via mixin parameters.
mixin (
  doctors         : List.List<Types.Doctor>,
  bookings        : List.List<Types.Booking>,
  payments        : List.List<Types.Payment>,
  reviews         : List.List<Types.Review>,
  adminPrincipals : Set.Set<Principal>,
  nextBookingId   : [var Nat],
  nextPaymentId   : [var Nat],
  nextReviewId    : [var Nat],
) {

  // ── Auth helpers ──────────────────────────────────────────────────────────

  /// Check whether a principal has admin privileges.
  public query func isAdmin(principal : Principal) : async Bool {
    adminPrincipals.contains(principal)
  };

  // ── Doctor queries ────────────────────────────────────────────────────────

  /// List all doctors (active and inactive).
  public query func listDoctors() : async [Types.DoctorPublic] {
    doctors.map<Types.Doctor, Types.DoctorPublic>(
      func(d) { HospitalLib.toPublicDoctor(d) }
    ).toArray()
  };

  /// Get a single doctor by ID.
  public query func getDoctor(doctorId : Nat) : async ?Types.DoctorPublic {
    switch (doctors.find(func(d : Types.Doctor) : Bool { d.id == doctorId })) {
      case (?d) { ?HospitalLib.toPublicDoctor(d) };
      case null { null };
    }
  };

  /// Get available time slots for a doctor on a specific date.
  public query func getAvailableSlots(doctorId : Nat, date : Text) : async [Types.TimeSlot] {
    HospitalLib.getAvailableSlots(doctors, bookings, doctorId, date)
  };

  // ── Booking mutations ─────────────────────────────────────────────────────

  /// Create a new appointment booking for the caller.
  /// Returns #err if the slot is already taken or doctor not found/inactive.
  public shared ({ caller }) func createBooking(input : Types.CreateBookingInput) : async { #ok : Types.BookingPublic; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    switch (doctors.find(func(d : Types.Doctor) : Bool { d.id == input.doctorId })) {
      case (null) { return #err("Doctor not found") };
      case (?d) {
        if (not d.isActive) { return #err("Doctor is not available") };
      };
    };
    if (HospitalLib.isSlotBooked(bookings, input.doctorId, input.date, input.timeSlot)) {
      return #err("Time slot already booked");
    };
    let booking = HospitalLib.newBooking(nextBookingId[0], caller, input);
    nextBookingId[0] += 1;
    bookings.add(booking);
    #ok(HospitalLib.toPublicBooking(booking))
  };

  /// Cancel an existing booking (caller must own it or be admin).
  public shared ({ caller }) func cancelBooking(bookingId : Nat) : async { #ok; #err : Text } {
    switch (bookings.find(func(b : Types.Booking) : Bool { b.id == bookingId })) {
      case (null) { #err("Booking not found") };
      case (?booking) {
        let isOwner = Principal.equal(booking.patientPrincipal, caller);
        let isAdm   = adminPrincipals.contains(caller);
        if (not isOwner and not isAdm) {
          return #err("Unauthorized: you do not own this booking");
        };
        if (booking.status == #cancelled) {
          return #err("Booking is already cancelled");
        };
        booking.status := #cancelled;
        #ok
      };
    }
  };

  /// Get all bookings belonging to the calling patient.
  public query ({ caller }) func getMyBookings() : async [Types.BookingPublic] {
    bookings
      .filter(func(b : Types.Booking) : Bool { Principal.equal(b.patientPrincipal, caller) })
      .map<Types.Booking, Types.BookingPublic>(func(b) { HospitalLib.toPublicBooking(b) })
      .toArray()
  };

  // ── Payment mutations ─────────────────────────────────────────────────────

  /// Record a payment for a booking (creates a pending payment record).
  public shared ({ caller }) func recordPayment(input : Types.CreatePaymentInput) : async { #ok : Types.PaymentPublic; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    switch (bookings.find(func(b : Types.Booking) : Bool { b.id == input.bookingId })) {
      case (null) { return #err("Booking not found") };
      case (?b) {
        if (not Principal.equal(b.patientPrincipal, caller) and
            not adminPrincipals.contains(caller)) {
          return #err("Unauthorized");
        };
      };
    };
    let payment = HospitalLib.newPayment(nextPaymentId[0], input);
    nextPaymentId[0] += 1;
    payments.add(payment);
    #ok(HospitalLib.toPublicPayment(payment))
  };

  /// Mark a payment as succeeded; triggers booking confirmation + meeting link generation.
  /// Automation: Payment success → confirm booking → generate meeting link.
  public shared ({ caller }) func confirmPayment(paymentId : Nat) : async { #ok : Types.BookingPublic; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    switch (payments.find(func(p : Types.Payment) : Bool { p.id == paymentId })) {
      case (null) { #err("Payment not found") };
      case (?payment) {
        if (payment.status != #pending) {
          return #err("Payment is not in pending state");
        };
        switch (bookings.find(func(b : Types.Booking) : Bool { b.id == payment.bookingId })) {
          case (null) { #err("Associated booking not found") };
          case (?booking) {
            if (not Principal.equal(booking.patientPrincipal, caller) and
                not adminPrincipals.contains(caller)) {
              return #err("Unauthorized");
            };
            // Automation: mark payment success
            payment.status := #success;
            // Confirm booking
            booking.status := #confirmed;
            // Generate meeting link
            let link = HospitalLib.generateMeetingLink(booking.id, payment.timestamp);
            booking.meetingLink := ?link;
            #ok(HospitalLib.toPublicBooking(booking))
          };
        }
      };
    }
  };

  /// Mark a payment as failed.
  public shared ({ caller }) func failPayment(paymentId : Nat) : async { #ok; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    switch (payments.find(func(p : Types.Payment) : Bool { p.id == paymentId })) {
      case (null) { #err("Payment not found") };
      case (?payment) {
        if (payment.status != #pending) {
          return #err("Payment is not in pending state");
        };
        if (not adminPrincipals.contains(caller)) {
          // Verify caller owns the associated booking
          switch (bookings.find(func(b : Types.Booking) : Bool { b.id == payment.bookingId })) {
            case (null) { return #err("Associated booking not found") };
            case (?booking) {
              if (not Principal.equal(booking.patientPrincipal, caller)) {
                return #err("Unauthorized");
              };
            };
          };
        };
        payment.status := #failed;
        #ok
      };
    }
  };

  // ── Review mutations ──────────────────────────────────────────────────────

  /// Submit a review (caller is patient, rating 1–5).
  public shared ({ caller }) func submitReview(input : Types.CreateReviewInput) : async { #ok : Types.Review; #err : Text } {
    if (caller.isAnonymous()) {
      return #err("Authentication required");
    };
    if (input.rating < 1 or input.rating > 5) {
      return #err("Rating must be between 1 and 5");
    };
    let review : Types.Review = {
      id               = nextReviewId[0];
      patientPrincipal = caller;
      rating           = input.rating;
      text             = input.text;
      timestamp        = Time.now();
    };
    nextReviewId[0] += 1;
    reviews.add(review);
    #ok(review)
  };

  /// List all submitted reviews.
  public query func listReviews() : async [Types.Review] {
    reviews.toArray()
  };

  // ── Admin panel ───────────────────────────────────────────────────────────

  /// Admin: list all bookings across all patients.
  public query ({ caller }) func adminListAllBookings() : async { #ok : [Types.BookingPublic]; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    #ok(bookings.map<Types.Booking, Types.BookingPublic>(
      func(b) { HospitalLib.toPublicBooking(b) }
    ).toArray())
  };

  /// Admin: list all payments.
  public query ({ caller }) func adminListAllPayments() : async { #ok : [Types.PaymentPublic]; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    #ok(payments.map<Types.Payment, Types.PaymentPublic>(
      func(p) { HospitalLib.toPublicPayment(p) }
    ).toArray())
  };

  /// Admin: get all booked slots for a doctor.
  public query ({ caller }) func adminGetDoctorBookings(doctorId : Nat) : async { #ok : [Types.BookingPublic]; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    #ok(HospitalLib.getBookingsByDoctor(bookings, doctorId))
  };

  /// Admin: enable or disable a doctor.
  public shared ({ caller }) func adminSetDoctorActive(doctorId : Nat, isActive : Bool) : async { #ok; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    switch (doctors.find(func(d : Types.Doctor) : Bool { d.id == doctorId })) {
      case (null) { #err("Doctor not found") };
      case (?d) {
        d.isActive := isActive;
        #ok
      };
    }
  };

  /// Admin: add a new admin principal.
  public shared ({ caller }) func adminAddAdmin(newAdmin : Principal) : async { #ok; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    adminPrincipals.add(newAdmin);
    #ok
  };

  /// Admin: manual override — directly update booking status.
  public shared ({ caller }) func adminOverrideBookingStatus(bookingId : Nat, status : Types.BookingStatus) : async { #ok; #err : Text } {
    if (not adminPrincipals.contains(caller)) {
      return #err("Unauthorized: admin only");
    };
    switch (bookings.find(func(b : Types.Booking) : Bool { b.id == bookingId })) {
      case (null) { #err("Booking not found") };
      case (?b) {
        b.status := status;
        #ok
      };
    }
  };
};
