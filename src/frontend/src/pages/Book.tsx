import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Award,
  Calendar,
  Check,
  CheckCircle,
  Clock,
  GraduationCap,
  IndianRupee,
  LogIn,
  Star,
  Stethoscope,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  useAvailableSlots,
  useCreateBooking,
  useDoctors,
} from "../hooks/useHospital";
import { useHospitalStore } from "../store/hospitalStore";
import type { DoctorPublic, TimeSlot } from "../types/hospital";
import { DOCTOR_ENRICHMENTS, formatTimeSlot } from "../types/hospital";

// ─── Step indicator ──────────────────────────────────────────────────────────

const STEPS = [
  { label: "Doctor", icon: Stethoscope },
  { label: "Date & Time", icon: Calendar },
  { label: "Confirm", icon: CheckCircle },
];

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, idx) => {
        const Icon = step.icon;
        const done = idx < current;
        const active = idx === current;
        return (
          <div key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{
                  scale: active ? 1.15 : 1,
                  boxShadow: active ? "0 0 20px rgba(45,212,191,0.45)" : "none",
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors duration-300 ${
                  done
                    ? "border-teal-500 bg-teal-500/20"
                    : active
                      ? "border-teal-400 bg-teal-400/15"
                      : "border-white/20 bg-white/5"
                }`}
              >
                {done ? (
                  <Check className="w-4 h-4 text-teal-400" />
                ) : (
                  <Icon
                    className={`w-4 h-4 ${active ? "text-teal-400" : "text-muted-foreground"}`}
                  />
                )}
              </motion.div>
              <span
                className={`font-body text-xs font-medium whitespace-nowrap transition-colors duration-300 ${
                  active
                    ? "text-teal-400"
                    : done
                      ? "text-teal-500/70"
                      : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={`w-16 h-px mx-2 mb-4 transition-colors duration-500 ${
                  idx < current
                    ? "bg-gradient-to-r from-teal-500 to-teal-400"
                    : "bg-white/10"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 1: Doctor selection ─────────────────────────────────────────────────

interface DoctorCardProps {
  doctor: DoctorPublic;
  selected: boolean;
  onSelect: () => void;
}

function DoctorCard({ doctor, selected, onSelect }: DoctorCardProps) {
  const enrichment = DOCTOR_ENRICHMENTS[Number(doctor.id)] ?? {
    imageUrl: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    bio: "Experienced specialist committed to exceptional patient care.",
    experience: 10,
    education: "MBBS, MD — Medical College",
  };

  // Map id to generated images
  const generatedImages: Record<number, string> = {
    0: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    1: "/assets/generated/dr-jain.dim_200x200.jpg",
    2: "/assets/generated/dr-ashutosh.dim_200x200.jpg",
  };
  const imageUrl = generatedImages[Number(doctor.id)] ?? enrichment.imageUrl;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      onClick={onSelect}
      data-ocid={`doctor-card-${doctor.id}`}
      className={`relative glass-card p-6 cursor-pointer transition-all duration-300 ${
        selected
          ? "border-teal-400/60 shadow-[0_0_28px_rgba(45,212,191,0.28)]"
          : "hover:border-white/20"
      }`}
    >
      {/* Selected glow ring */}
      {selected && (
        <div className="absolute inset-0 rounded-3xl border border-teal-400/40 pointer-events-none" />
      )}

      {/* Selected badge */}
      {selected && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute top-4 right-4 w-7 h-7 rounded-full bg-teal-400 flex items-center justify-center shadow-[0_0_12px_rgba(45,212,191,0.5)]"
        >
          <Check className="w-3.5 h-3.5 text-black" />
        </motion.div>
      )}

      <div className="flex flex-col sm:flex-row gap-5">
        {/* Avatar */}
        <div className="shrink-0">
          <div
            className={`w-20 h-20 rounded-full overflow-hidden ring-2 transition-all duration-300 ${
              selected
                ? "ring-teal-400 shadow-[0_0_16px_rgba(45,212,191,0.35)]"
                : "ring-white/15"
            }`}
          >
            <img
              src={imageUrl}
              alt={doctor.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src =
                  "/assets/generated/dr-trivedi.dim_200x200.jpg";
              }}
            />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-bold text-lg text-gradient-gold truncate">
            {doctor.name}
          </h3>
          <div className="flex items-center gap-2 mt-0.5 mb-3">
            <Badge
              className="font-body text-xs rounded-full px-2.5 py-0.5"
              style={{
                background: "rgba(45,212,191,0.12)",
                color: "#2DD4BF",
                border: "1px solid rgba(45,212,191,0.25)",
              }}
            >
              {doctor.specialty}
            </Badge>
            {!doctor.isActive && (
              <Badge
                variant="secondary"
                className="font-body text-xs rounded-full"
              >
                Unavailable
              </Badge>
            )}
          </div>

          <p className="font-body text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
            {enrichment.bio}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
            <span className="flex items-center gap-1.5 text-muted-foreground font-body">
              <Award className="w-3.5 h-3.5 text-teal-400" />
              {enrichment.experience}+ yrs experience
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground font-body">
              <GraduationCap className="w-3.5 h-3.5 text-teal-400" />
              {enrichment.education.split("—")[0].trim()}
            </span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/10">
        <div className="flex items-center gap-1.5">
          <IndianRupee className="w-4 h-4 text-amber-400" />
          <span className="font-display font-bold text-amber-400 text-lg">
            999
          </span>
          <span className="font-body text-xs text-muted-foreground">
            / consultation
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="font-body text-sm text-muted-foreground">4.3</span>
        </div>
      </div>
    </motion.div>
  );
}

function DoctorSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex gap-5">
        <Skeleton className="w-20 h-20 rounded-full shrink-0 bg-white/5" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-40 bg-white/5" />
          <Skeleton className="h-4 w-24 bg-white/5" />
          <Skeleton className="h-12 w-full bg-white/5" />
        </div>
      </div>
      <Skeleton className="h-px w-full bg-white/5" />
      <div className="flex justify-between">
        <Skeleton className="h-4 w-20 bg-white/5" />
        <Skeleton className="h-4 w-12 bg-white/5" />
      </div>
    </div>
  );
}

function Step1Doctor({
  selectedId,
  onSelect,
  onNext,
}: {
  selectedId: bigint | null;
  onSelect: (id: bigint) => void;
  onNext: () => void;
}) {
  const { data: doctors, isLoading } = useDoctors();

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="text-center mb-8">
        <h2 className="heading-lg text-gradient-teal mb-2">
          Choose Your Doctor
        </h2>
        <p className="font-body text-muted-foreground">
          Select the specialist best suited to your needs
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-4 mb-8">
        {isLoading ? (
          <>
            <DoctorSkeleton />
            <DoctorSkeleton />
            <DoctorSkeleton />
          </>
        ) : !doctors || doctors.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Stethoscope className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="font-body text-muted-foreground">
              No doctors available at the moment. Please try again later.
            </p>
          </div>
        ) : (
          doctors.map((doc) => (
            <DoctorCard
              key={doc.id.toString()}
              doctor={doc}
              selected={selectedId === doc.id}
              onSelect={() => doc.isActive && onSelect(doc.id)}
            />
          ))
        )}
      </div>

      <div className="flex justify-end">
        <Button
          onClick={onNext}
          disabled={selectedId === null}
          data-ocid="step1-next-btn"
          className="btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          style={{
            background:
              selectedId !== null
                ? "linear-gradient(135deg, #2DD4BF, #0D9488)"
                : undefined,
            color: selectedId !== null ? "#0D0F0E" : undefined,
          }}
        >
          Next
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Step 2: Date & Time ──────────────────────────────────────────────────────

function TimeSlotButton({
  slot,
  selected,
  disabled,
  onSelect,
}: {
  slot: TimeSlot;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
}) {
  const label = formatTimeSlot(slot);
  return (
    <button
      type="button"
      onClick={() => !disabled && onSelect()}
      disabled={disabled}
      data-ocid={`slot-btn-${slot.hour}-${slot.minute}`}
      className={`relative px-4 py-3 rounded-xl font-body text-sm font-medium transition-all duration-300 border
        ${
          disabled
            ? "border-white/8 text-muted-foreground/40 bg-white/3 cursor-not-allowed line-through opacity-50"
            : selected
              ? "border-teal-400/60 bg-teal-400/15 text-teal-300 shadow-[0_0_14px_rgba(45,212,191,0.25)]"
              : "border-white/15 text-muted-foreground hover:border-teal-400/40 hover:text-teal-300 hover:bg-teal-400/8"
        }`}
    >
      <div className="flex items-center gap-2">
        <Clock className="w-3.5 h-3.5" />
        {label}
      </div>
      {disabled && (
        <span className="absolute -top-1.5 -right-1.5 text-[9px] bg-destructive/80 text-destructive-foreground rounded px-1 font-body leading-none py-0.5">
          Booked
        </span>
      )}
      {selected && !disabled && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-teal-400 flex items-center justify-center"
        >
          <Check className="w-2.5 h-2.5 text-black" />
        </motion.div>
      )}
    </button>
  );
}

const SKELETON_KEYS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];

function SlotSkeletons() {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
      {SKELETON_KEYS.map((k) => (
        <Skeleton key={k} className="h-11 rounded-xl bg-white/5" />
      ))}
    </div>
  );
}

// Fallback hardcoded slots if backend returns empty
const FALLBACK_SLOTS: TimeSlot[] = [
  { hour: 9n, minute: 0n },
  { hour: 10n, minute: 0n },
  { hour: 11n, minute: 0n },
  { hour: 14n, minute: 0n },
  { hour: 15n, minute: 0n },
  { hour: 16n, minute: 0n },
  { hour: 17n, minute: 0n },
];

function Step2DateTime({
  doctorId,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotSelect,
  onBack,
  onNext,
}: {
  doctorId: bigint | null;
  selectedDate: string;
  selectedSlot: TimeSlot | null;
  onDateChange: (d: string) => void;
  onSlotSelect: (s: TimeSlot) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const { data: backendSlots, isLoading: slotsLoading } = useAvailableSlots(
    doctorId,
    selectedDate,
  );

  // Use backend slots if available, fallback to hardcoded
  const allSlots = FALLBACK_SLOTS;
  const availableSet = useMemo(() => {
    if (!backendSlots || backendSlots.length === 0) return new Set<string>();
    return new Set(
      backendSlots.map((s) => `${s.hour.toString()}-${s.minute.toString()}`),
    );
  }, [backendSlots]);

  const isSlotBooked = (s: TimeSlot) => {
    if (!selectedDate) return false;
    if (!backendSlots) return false;
    // Slot is booked if backend returned slots and this slot is NOT in the list
    if (backendSlots.length > 0) {
      return !availableSet.has(`${s.hour.toString()}-${s.minute.toString()}`);
    }
    // If backend returned empty, all are booked
    return backendSlots.length === 0 && !!selectedDate;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="text-center mb-8">
        <h2 className="heading-lg text-gradient-teal mb-2">
          Select Date & Time
        </h2>
        <p className="font-body text-muted-foreground">
          Choose your preferred appointment slot
        </p>
      </div>

      {/* Date picker */}
      <div className="glass-card p-6 mb-5">
        <label
          htmlFor="date-input"
          className="flex items-center gap-2 font-body text-sm font-semibold text-foreground mb-3"
        >
          <Calendar className="w-4 h-4 text-teal-400" />
          Appointment Date
        </label>
        <input
          id="date-input"
          type="date"
          min={today}
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
          data-ocid="date-input"
          className="w-full bg-white/5 border border-white/15 rounded-xl px-4 py-3 font-body text-sm text-foreground
            focus:outline-none focus:border-teal-400/50 focus:ring-1 focus:ring-teal-400/30
            [color-scheme:dark] placeholder:text-muted-foreground transition-colors duration-200"
        />
      </div>

      {/* Time slots */}
      <div className="glass-card p-6 mb-8">
        <p className="flex items-center gap-2 font-body text-sm font-semibold text-foreground mb-4">
          <Clock className="w-4 h-4 text-teal-400" />
          Available Time Slots
          {slotsLoading && selectedDate && (
            <span className="font-body text-xs text-muted-foreground ml-1">
              (loading…)
            </span>
          )}
        </p>

        {!selectedDate ? (
          <div className="text-center py-6">
            <Calendar className="w-8 h-8 text-muted-foreground/50 mx-auto mb-2" />
            <p className="font-body text-sm text-muted-foreground">
              Select a date to see available slots
            </p>
          </div>
        ) : slotsLoading ? (
          <SlotSkeletons />
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {allSlots.map((slot) => (
              <TimeSlotButton
                key={`${slot.hour}-${slot.minute}`}
                slot={slot}
                selected={
                  selectedSlot?.hour === slot.hour &&
                  selectedSlot?.minute === slot.minute
                }
                disabled={isSlotBooked(slot)}
                onSelect={() => onSlotSelect(slot)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={onBack}
          data-ocid="step2-back-btn"
          className="font-body rounded-full px-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          onClick={onNext}
          disabled={!selectedDate || selectedSlot === null}
          data-ocid="step2-next-btn"
          className="btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
          style={{
            background:
              selectedDate && selectedSlot !== null
                ? "linear-gradient(135deg, #2DD4BF, #0D9488)"
                : undefined,
            color:
              selectedDate && selectedSlot !== null ? "#0D0F0E" : undefined,
          }}
        >
          Next
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Step 3: Confirm ──────────────────────────────────────────────────────────

function Step3Confirm({
  doctorId,
  date,
  timeSlot,
  onBack,
}: {
  doctorId: bigint | null;
  date: string;
  timeSlot: TimeSlot | null;
  onBack: () => void;
}) {
  const { login, loginStatus } = useInternetIdentity();
  const navigate = useNavigate();
  const { resetBookingDraft } = useHospitalStore();
  const createBooking = useCreateBooking();
  const { data: doctors } = useDoctors();

  const doctor = useMemo(
    () => doctors?.find((d) => d.id === doctorId) ?? null,
    [doctors, doctorId],
  );

  const enrichment = useMemo(() => {
    if (!doctor) return null;
    return (
      DOCTOR_ENRICHMENTS[Number(doctor.id)] ?? {
        imageUrl: "/assets/generated/dr-trivedi.dim_200x200.jpg",
        bio: "",
        experience: 10,
        education: "",
      }
    );
  }, [doctor]);

  const generatedImages: Record<number, string> = {
    0: "/assets/generated/dr-trivedi.dim_200x200.jpg",
    1: "/assets/generated/dr-jain.dim_200x200.jpg",
    2: "/assets/generated/dr-ashutosh.dim_200x200.jpg",
  };
  const imageUrl = doctor
    ? (generatedImages[Number(doctor.id)] ??
      enrichment?.imageUrl ??
      "/assets/generated/dr-trivedi.dim_200x200.jpg")
    : null;

  const formattedDate = useMemo(() => {
    if (!date) return "";
    const d = new Date(`${date}T00:00:00`);
    return d.toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [date]);

  const formattedTime = timeSlot ? formatTimeSlot(timeSlot) : "";
  const isLoggedIn = loginStatus === "success";
  const isCreating = createBooking.isPending;

  const handleConfirm = async () => {
    if (!doctorId || !timeSlot || !date) return;
    try {
      await createBooking.mutateAsync({
        doctorId,
        date,
        timeSlot,
      });
      toast.success("Booking confirmed! Redirecting to consultation...", {
        duration: 4000,
      });
      resetBookingDraft();
      navigate({ to: "/consultation" });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Booking failed";
      if (
        msg.toLowerCase().includes("already booked") ||
        msg.toLowerCase().includes("conflict") ||
        msg.toLowerCase().includes("slot")
      ) {
        toast.error(
          "This slot is already booked. Please select another time.",
          { duration: 6000 },
        );
      } else {
        toast.error(`Booking error: ${msg}`, { duration: 5000 });
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="text-center mb-8">
        <h2 className="heading-lg text-gradient-teal mb-2">
          Confirm Appointment
        </h2>
        <p className="font-body text-muted-foreground">
          Review your details before proceeding
        </p>
      </div>

      {/* Summary card */}
      <div className="glass-card p-6 mb-5 border border-teal-400/15">
        <div className="flex items-start gap-5">
          {imageUrl && (
            <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden ring-2 ring-teal-400/40 shadow-[0_0_14px_rgba(45,212,191,0.2)]">
              <img
                src={imageUrl}
                alt={doctor?.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src =
                    "/assets/generated/dr-trivedi.dim_200x200.jpg";
                }}
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-display font-bold text-xl text-gradient-gold truncate">
              {doctor?.name ?? "—"}
            </h3>
            <p className="font-body text-sm text-teal-400 mb-3">
              {doctor?.specialty ?? ""}
            </p>

            <div className="divider-teal mb-4" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-body text-xs text-muted-foreground mb-0.5">
                    Date
                  </p>
                  <p className="font-body text-sm text-foreground font-medium">
                    {formattedDate}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-body text-xs text-muted-foreground mb-0.5">
                    Time
                  </p>
                  <p className="font-body text-sm text-foreground font-medium">
                    {formattedTime}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <IndianRupee className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-body text-xs text-muted-foreground mb-0.5">
                    Consultation Fee
                  </p>
                  <p className="font-body text-sm font-bold text-amber-400">
                    ₹999
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-teal-400 mt-0.5 shrink-0" />
                <div>
                  <p className="font-body text-xs text-muted-foreground mb-0.5">
                    Type
                  </p>
                  <p className="font-body text-sm text-foreground font-medium">
                    In-person / Online
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login prompt */}
      {!isLoggedIn && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="glass-card p-5 mb-5 border border-amber-400/20 bg-amber-400/5"
          data-ocid="login-prompt"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="font-body text-sm font-semibold text-amber-400 mb-1">
                Login Required
              </p>
              <p className="font-body text-sm text-muted-foreground mb-3">
                Please sign in with Internet Identity to confirm your booking.
              </p>
              <Button
                onClick={login}
                disabled={loginStatus === "logging-in"}
                data-ocid="login-ii-btn"
                className="font-body text-sm rounded-full px-5"
                style={{
                  background: "linear-gradient(135deg, #F59E0B, #D97706)",
                  color: "#0D0F0E",
                }}
              >
                <LogIn className="w-4 h-4 mr-2" />
                {loginStatus === "logging-in"
                  ? "Connecting..."
                  : "Login with Internet Identity"}
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between">
        <Button
          variant="ghost"
          onClick={onBack}
          disabled={isCreating}
          data-ocid="step3-back-btn"
          className="font-body rounded-full px-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Button
          onClick={handleConfirm}
          disabled={!isLoggedIn || isCreating}
          data-ocid="confirm-booking-btn"
          className="btn-glow font-body font-semibold rounded-full px-8 py-3 h-auto disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none relative overflow-hidden"
          style={{
            background:
              isLoggedIn && !isCreating
                ? "linear-gradient(135deg, #2DD4BF, #0D9488)"
                : undefined,
            color: isLoggedIn && !isCreating ? "#0D0F0E" : undefined,
          }}
        >
          {isCreating ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full border-2 border-current/30 border-t-current animate-spin" />
              Confirming...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              Confirm &amp; Proceed to Payment
            </span>
          )}
        </Button>
      </div>
    </motion.div>
  );
}

// ─── Main Book page ──────────────────────────────────────────────────────────

export default function Book() {
  const { bookingDraft, setBookingDraft } = useHospitalStore();
  const [step, setStep] = useState(0);

  const handleSetStep = (next: number) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0D0F0E" }}>
      {/* Hero strip */}
      <section
        className="relative py-16 px-4 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(45,212,191,0.06) 0%, transparent 100%)",
          borderBottom: "1px solid rgba(45,212,191,0.08)",
        }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 60% 60% at 50% 0%, rgba(45,212,191,0.18) 0%, transparent 70%)",
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <Badge
            className="font-body text-xs rounded-full px-3 py-1 mb-4"
            style={{
              background: "rgba(45,212,191,0.12)",
              color: "#2DD4BF",
              border: "1px solid rgba(45,212,191,0.25)",
            }}
          >
            <Calendar className="w-3 h-3 mr-1.5 inline" />
            Book Appointment
          </Badge>
          <h1 className="heading-display text-gradient-teal mb-3">
            Schedule a Consultation
          </h1>
          <p className="font-body text-muted-foreground text-lg max-w-lg mx-auto">
            Book your appointment with our specialists at Apple Maitreya
            Hospital in just a few steps.
          </p>
        </motion.div>
      </section>

      {/* Wizard */}
      <section className="section-pad max-w-2xl mx-auto">
        <StepIndicator current={step} />

        <AnimatePresence mode="wait">
          {step === 0 && (
            <Step1Doctor
              key="step1"
              selectedId={bookingDraft.doctorId}
              onSelect={(id) => setBookingDraft({ doctorId: id })}
              onNext={() => handleSetStep(1)}
            />
          )}

          {step === 1 && (
            <Step2DateTime
              key="step2"
              doctorId={bookingDraft.doctorId}
              selectedDate={bookingDraft.date}
              selectedSlot={bookingDraft.timeSlot}
              onDateChange={(d) => setBookingDraft({ date: d, timeSlot: null })}
              onSlotSelect={(s) => setBookingDraft({ timeSlot: s })}
              onBack={() => handleSetStep(0)}
              onNext={() => handleSetStep(2)}
            />
          )}

          {step === 2 && (
            <Step3Confirm
              key="step3"
              doctorId={bookingDraft.doctorId}
              date={bookingDraft.date}
              timeSlot={bookingDraft.timeSlot}
              onBack={() => handleSetStep(1)}
            />
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
