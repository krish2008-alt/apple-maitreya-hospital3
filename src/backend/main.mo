import Types "types/hospital";
import HospitalLib "lib/hospital";
import HospitalApi "mixins/hospital-api";
import List "mo:core/List";
import Set "mo:core/Set";
import Principal "mo:core/Principal";

actor self {
  // ── Shared state ──────────────────────────────────────────────────────────
  let doctors   = List.empty<Types.Doctor>();
  let bookings  = List.empty<Types.Booking>();
  let payments  = List.empty<Types.Payment>();
  let reviews   = List.empty<Types.Review>();

  let adminPrincipals = Set.empty<Principal>();

  // Mutable counters as single-element arrays so they can be passed into mixins
  let nextBookingId : [var Nat] = [var 0];
  let nextPaymentId : [var Nat] = [var 0];
  let nextReviewId  : [var Nat] = [var 0];

  // ── First-run initialisation ──────────────────────────────────────────────
  // Seed doctors and reviews, register deployer as admin
  do {
    HospitalLib.seedDoctors(doctors);
    HospitalLib.seedReviews(reviews, nextReviewId);
    // The deployer principal is the canister's own principal during install
    let deployer = Principal.fromActor(self);
    adminPrincipals.add(deployer);
  };

  // ── Mixin composition ─────────────────────────────────────────────────────
  include HospitalApi(
    doctors,
    bookings,
    payments,
    reviews,
    adminPrincipals,
    nextBookingId,
    nextPaymentId,
    nextReviewId,
  );
};
