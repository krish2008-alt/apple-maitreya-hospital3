import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  ExternalLink,
  LayoutDashboard,
  Share2,
  Shield,
  Video,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  useConfirmPayment,
  useFailPayment,
  useMyBookings,
  useRecordPayment,
} from "../hooks/useHospital";
import { BookingStatus, PaymentStatus } from "../types/hospital";
import type { BookingPublic, PaymentPublic } from "../types/hospital";

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatDateDisplay(dateStr: string): string {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatTimeSlot(slot: { hour: bigint; minute: bigint }): string {
  const h = Number(slot.hour);
  const m = Number(slot.minute);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
}

// ─── Page state detection ─────────────────────────────────────────────────────
type PageMode =
  | "loading"
  | "no-booking"
  | "pending-payment"
  | "payment-success"
  | "payment-failed";

function usePageMode(bookings: BookingPublic[] | undefined) {
  const params = new URLSearchParams(window.location.search);
  const paymentStatus = params.get("payment");
  const bookingId = params.get("bookingId");
  const paymentId = params.get("paymentId");

  if (!bookings)
    return { mode: "loading" as PageMode, booking: null, bookingId, paymentId };

  if (paymentStatus === "success" && bookingId) {
    const booking =
      bookings.find((b) => b.id.toString() === bookingId) ??
      bookings.find((b) => b.status === BookingStatus.confirmed) ??
      null;
    return {
      mode: "payment-success" as PageMode,
      booking,
      bookingId,
      paymentId,
    };
  }

  if (paymentStatus === "failed") {
    const booking = bookings.find((b) => b.id.toString() === bookingId) ?? null;
    return {
      mode: "payment-failed" as PageMode,
      booking,
      bookingId,
      paymentId,
    };
  }

  const pending = bookings.find((b) => b.status === BookingStatus.pending);
  if (pending)
    return {
      mode: "pending-payment" as PageMode,
      booking: pending,
      bookingId: pending.id.toString(),
      paymentId,
    };

  const confirmed = bookings.find(
    (b) => b.status === BookingStatus.confirmed && b.meetingLink,
  );
  if (confirmed)
    return {
      mode: "payment-success" as PageMode,
      booking: confirmed,
      bookingId: confirmed.id.toString(),
      paymentId,
    };

  return {
    mode: "no-booking" as PageMode,
    booking: null,
    bookingId,
    paymentId,
  };
}

// ─── Animation variants ────────────────────────────────────────────────────────
const fadeSlideUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

// ─── How it works step ────────────────────────────────────────────────────────
interface StepProps {
  step: number;
  icon: React.ReactNode;
  title: string;
  desc: string;
  active: boolean;
  done: boolean;
  delay: number;
}

function AutomationStep({
  step,
  icon,
  title,
  desc,
  active,
  done,
  delay,
}: StepProps) {
  return (
    <motion.div
      variants={fadeSlideUp}
      transition={{ delay }}
      className="flex flex-col items-center text-center gap-3 relative"
    >
      <div
        className={`
          w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-smooth
          ${done ? "bg-teal-400/20 border border-teal-400/40 glow-teal" : active ? "bg-teal-400/10 border border-teal-400/25 glow-teal" : "glass-card"}
        `}
        style={
          done || active
            ? { boxShadow: "0 0 20px rgba(45,212,191,0.25)" }
            : undefined
        }
      >
        {done ? (
          <Check className="w-7 h-7 text-teal-400" />
        ) : (
          <span className={active ? "text-teal-400" : "text-muted-foreground"}>
            {icon}
          </span>
        )}
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
          Step {step}
        </p>
        <p
          className={`heading-sm ${done || active ? "text-teal-400" : "text-foreground"}`}
        >
          {title}
        </p>
        <p className="body-sm text-muted-foreground mt-1 max-w-[160px]">
          {desc}
        </p>
      </div>
    </motion.div>
  );
}

// ─── Connector ────────────────────────────────────────────────────────────────
function Connector({ done }: { done: boolean }) {
  return (
    <div className="hidden md:flex items-center flex-1 mx-2 mt-[-40px]">
      <div
        className={`h-px flex-1 transition-smooth ${done ? "bg-teal-400/50" : "bg-border"}`}
      />
      <div
        className={`w-2 h-2 rounded-full transition-smooth ${done ? "bg-teal-400" : "bg-border"}`}
      />
      <div
        className={`h-px flex-1 transition-smooth ${done ? "bg-teal-400/50" : "bg-border"}`}
      />
    </div>
  );
}

// ─── Booking summary card ─────────────────────────────────────────────────────
function BookingSummaryCard({ booking }: { booking: BookingPublic }) {
  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="heading-sm text-foreground">Appointment Summary</p>
        <Badge
          variant="outline"
          className="text-yellow-400 border-yellow-400/30 bg-yellow-400/10"
        >
          Awaiting Payment
        </Badge>
      </div>
      <div className="divider-teal" />
      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="body-sm text-muted-foreground">Doctor ID</p>
          <p className="body-md font-semibold">
            Dr. #{booking.doctorId.toString()}
          </p>
        </div>
        <div>
          <p className="body-sm text-muted-foreground">Booking Ref</p>
          <p className="body-md font-semibold font-mono">
            #{booking.id.toString().padStart(6, "0")}
          </p>
        </div>
        <div>
          <p className="body-sm text-muted-foreground">Date</p>
          <p className="body-md font-semibold">
            {formatDateDisplay(booking.date)}
          </p>
        </div>
        <div>
          <p className="body-sm text-muted-foreground">Time</p>
          <p className="body-md font-semibold">
            {formatTimeSlot(booking.timeSlot)}
          </p>
        </div>
      </div>
      <div className="divider-teal" />
      <div className="flex items-center justify-between">
        <div>
          <p className="body-sm text-muted-foreground">Consultation Fee</p>
          <p className="text-3xl font-bold text-teal-400 font-display">₹999</p>
        </div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <Shield className="w-4 h-4" />
          <span className="body-sm">Secure checkout</span>
        </div>
      </div>
    </div>
  );
}

// ─── Meeting link card ────────────────────────────────────────────────────────
function MeetingLinkCard({ booking }: { booking: BookingPublic }) {
  const [copied, setCopied] = useState(false);
  const link = booking.meetingLink ?? "";

  function handleCopy() {
    if (!link) return;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      toast.success("Meeting link copied!");
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({
        title: "Apple Maitreya Hospital — Consultation",
        url: link,
      });
    } else {
      handleCopy();
    }
  }

  return (
    <div className="glass-card p-6 flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center glow-teal">
          <Video className="w-6 h-6 text-teal-400" />
        </div>
        <div>
          <p className="heading-sm">Your Consultation Link is Ready</p>
          <p className="body-sm text-muted-foreground">
            Share with your doctor — same link for both.
          </p>
        </div>
      </div>
      <div className="bg-background/60 rounded-xl border border-border p-3 flex items-center gap-3 min-w-0">
        <p className="body-sm text-teal-400 truncate flex-1 font-mono min-w-0">
          {link || "Generating link…"}
        </p>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy meeting link"
          className="flex-shrink-0 p-2 rounded-lg hover:bg-muted transition-smooth"
        >
          {copied ? (
            <Check className="w-4 h-4 text-teal-400" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>
      <div className="flex gap-3 flex-wrap">
        <Button
          asChild
          className="flex-1 btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold transition-premium"
          data-ocid="join-consultation-btn"
          disabled={!link}
        >
          <a href={link} target="_blank" rel="noopener noreferrer">
            <Video className="w-4 h-4 mr-2" />
            Join Consultation
            <ExternalLink className="w-4 h-4 ml-2 opacity-70" />
          </a>
        </Button>
        <Button
          variant="outline"
          onClick={handleShare}
          className="border-teal-400/30 text-teal-400 hover:bg-teal-400/10 transition-smooth"
          data-ocid="share-meeting-link-btn"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Share
        </Button>
      </div>
      <Button
        variant="ghost"
        onClick={() => {
          window.location.href = "/dashboard";
        }}
        className="text-muted-foreground hover:text-foreground"
        data-ocid="view-dashboard-btn"
      >
        <LayoutDashboard className="w-4 h-4 mr-2" />
        View in Dashboard
      </Button>
    </div>
  );
}

// ─── Simulate payment modal ────────────────────────────────────────────────────
interface SimulatePaymentModalProps {
  booking: BookingPublic;
  onConfirm: () => void;
  onCancel: () => void;
  isPending: boolean;
}

function SimulatePaymentModal({
  booking,
  onConfirm,
  onCancel,
  isPending,
}: SimulatePaymentModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
        className="glass-card p-8 max-w-md w-full"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center">
            <CreditCard className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <p className="heading-sm">Demo Payment Checkout</p>
            <p className="body-sm text-muted-foreground">
              Stripe integration (simulation mode)
            </p>
          </div>
        </div>

        <div
          className="glass-card p-4 mb-6"
          style={{ background: "rgba(45,212,191,0.04)" }}
        >
          <div className="flex justify-between body-sm mb-2">
            <span className="text-muted-foreground">Consultation Fee</span>
            <span>₹999.00</span>
          </div>
          <div className="flex justify-between body-sm mb-2">
            <span className="text-muted-foreground">Booking Ref</span>
            <span className="font-mono">
              #{booking.id.toString().padStart(6, "0")}
            </span>
          </div>
          <div className="divider-teal my-3" />
          <div className="flex justify-between heading-sm">
            <span>Total</span>
            <span className="text-teal-400">₹999.00</span>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            className="flex-1"
            disabled={isPending}
            data-ocid="payment-cancel-btn"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isPending}
            className="flex-1 btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold transition-premium"
            data-ocid="payment-confirm-btn"
          >
            {isPending ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                Processing…
              </span>
            ) : (
              <>
                <Zap className="w-4 h-4 mr-2" />
                Pay ₹999
              </>
            )}
          </Button>
        </div>
        <p className="body-sm text-muted-foreground text-center mt-4">
          🔒 This is a demo simulation. In production, Stripe handles payment
          securely.
        </p>
      </motion.div>
    </motion.div>
  );
}

// ─── Success checkmark animation ──────────────────────────────────────────────
function SuccessCheck() {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
      className="mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6"
      style={{
        background:
          "radial-gradient(circle, rgba(45,212,191,0.2) 0%, rgba(45,212,191,0.05) 100%)",
        boxShadow:
          "0 0 40px rgba(45,212,191,0.3), 0 0 80px rgba(45,212,191,0.1)",
        border: "1px solid rgba(45,212,191,0.4)",
      }}
    >
      <CheckCircle2 className="w-10 h-10 text-teal-400" />
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function Consultation() {
  const { data: bookings, isLoading } = useMyBookings();
  const recordPayment = useRecordPayment();
  const confirmPayment = useConfirmPayment();
  const failPayment = useFailPayment();

  const [showSimulator, setShowSimulator] = useState(false);
  const [activePayment, setActivePayment] = useState<PaymentPublic | null>(
    null,
  );
  const confirmedRef = useRef(false);
  const confirmMutateRef = useRef(confirmPayment.mutate);
  confirmMutateRef.current = confirmPayment.mutate;

  const { mode, booking, paymentId } = usePageMode(
    isLoading ? undefined : bookings,
  );

  // Auto-confirm on payment=success redirect (run once when paymentId arrives)
  useEffect(() => {
    if (mode === "payment-success" && paymentId && !confirmedRef.current) {
      confirmedRef.current = true;
      confirmMutateRef.current(BigInt(paymentId), {
        onSuccess: () => {
          toast.success("Payment confirmed! Your consultation link is ready.");
          window.history.replaceState({}, "", window.location.pathname);
        },
        onError: (err) => {
          toast.error(`Confirmation error: ${err.message}`);
        },
      });
    }
  }, [mode, paymentId]);

  // Simulate payment flow
  async function handleSimulatePayment() {
    if (!booking) return;
    try {
      const payment = await recordPayment.mutateAsync({
        bookingId: booking.id,
        amount: BigInt(99900),
      });
      setActivePayment(payment);
      setShowSimulator(true);
    } catch (err) {
      toast.error(
        `Failed to initiate payment: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
    }
  }

  async function handleConfirmSimulated() {
    if (!activePayment) return;
    try {
      await confirmPayment.mutateAsync(activePayment.id);
      setShowSimulator(false);
      setActivePayment(null);
      toast.success("🎉 Payment successful! Consultation link generated.");
    } catch (err) {
      toast.error(
        `Payment confirmation failed: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
    }
  }

  async function handleCancelSimulated() {
    if (activePayment) {
      try {
        await failPayment.mutateAsync(activePayment.id);
      } catch {
        // silent
      }
    }
    setShowSimulator(false);
    setActivePayment(null);
  }

  const isModeSuccess = mode === "payment-success";
  const isModePending = mode === "pending-payment";
  const isModeNoBooking = mode === "no-booking";
  const isModeLoading = mode === "loading" || isLoading;
  const isModeFailure = mode === "payment-failed";

  return (
    <div className="min-h-screen bg-background grain-overlay">
      {/* Header band */}
      <div className="relative overflow-hidden border-b border-border/40">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(45,212,191,0.15), transparent)",
          }}
        />
        <div className="max-w-4xl mx-auto px-4 py-14 relative z-10 text-center">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p
              variants={fadeSlideUp}
              className="text-sm uppercase tracking-[0.2em] text-teal-400 mb-3"
            >
              Apple Maitreya Hospital
            </motion.p>
            <motion.h1 variants={fadeSlideUp} className="heading-display mb-4">
              Online <span className="text-gradient-teal">Consultation</span>
            </motion.h1>
            <motion.p
              variants={fadeSlideUp}
              className="body-lg text-muted-foreground max-w-xl mx-auto"
            >
              Pay securely and connect with your doctor instantly. The entire
              process is fully automated.
            </motion.p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* ── How it works ── */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.p
            variants={fadeSlideUp}
            className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-8"
          >
            How It Works
          </motion.p>
          <div className="flex items-start gap-0 md:gap-2">
            <AutomationStep
              step={1}
              delay={0}
              icon={<CreditCard className="w-7 h-7" />}
              title="Pay Online"
              desc="Secure one-click payment via card, UPI, or net banking"
              active={isModePending}
              done={isModeSuccess}
            />
            <Connector done={isModeSuccess} />
            <AutomationStep
              step={2}
              delay={0.1}
              icon={<CheckCircle2 className="w-7 h-7" />}
              title="Booking Confirmed"
              desc="Instant booking confirmation after payment clears"
              active={false}
              done={isModeSuccess}
            />
            <Connector done={isModeSuccess} />
            <AutomationStep
              step={3}
              delay={0.2}
              icon={<Video className="w-7 h-7" />}
              title="Join Consultation"
              desc="Auto-generated meeting link, shared with your doctor"
              active={isModeSuccess}
              done={isModeSuccess && !!booking?.meetingLink}
            />
          </div>
        </motion.section>

        <div className="divider-teal" />

        {/* ── Main content area ── */}
        <AnimatePresence mode="wait">
          {/* LOADING */}
          {isModeLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
              data-ocid="consultation-loading"
            >
              <Skeleton className="h-48 w-full rounded-2xl" />
              <Skeleton className="h-14 w-2/3 rounded-xl" />
              <Skeleton className="h-12 w-full rounded-xl" />
            </motion.div>
          )}

          {/* NO BOOKING */}
          {isModeNoBooking && !isModeLoading && (
            <motion.div
              key="no-booking"
              variants={stagger}
              initial="hidden"
              animate="show"
              className="flex flex-col items-center text-center gap-6 py-12"
              data-ocid="no-booking-state"
            >
              <motion.div
                variants={fadeSlideUp}
                className="w-24 h-24 rounded-3xl glass-card flex items-center justify-center"
              >
                <Video className="w-12 h-12 text-muted-foreground" />
              </motion.div>
              <motion.div variants={fadeSlideUp}>
                <h2 className="heading-lg mb-2">No Appointment Booked Yet</h2>
                <p className="body-md text-muted-foreground max-w-md">
                  Book an appointment with one of our doctors first, then come
                  back here to pay and get your consultation link.
                </p>
              </motion.div>
              <motion.div variants={fadeSlideUp}>
                <Button
                  onClick={() => {
                    window.location.href = "/book";
                  }}
                  className="btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold px-8 py-3 rounded-xl transition-premium"
                  data-ocid="book-appointment-cta"
                >
                  Book Appointment
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* PENDING PAYMENT */}
          {isModePending && booking && !isModeLoading && (
            <motion.div
              key="pending-payment"
              variants={stagger}
              initial="hidden"
              animate="show"
              className="space-y-6"
              data-ocid="pending-payment-section"
            >
              <motion.div variants={fadeSlideUp}>
                <BookingSummaryCard booking={booking} />
              </motion.div>

              <motion.div
                variants={fadeSlideUp}
                className="flex flex-col gap-3"
              >
                <Button
                  onClick={handleSimulatePayment}
                  disabled={recordPayment.isPending}
                  className="btn-glow w-full py-4 text-lg bg-teal-500 hover:bg-teal-400 text-background font-bold rounded-xl transition-premium"
                  data-ocid="proceed-payment-btn"
                >
                  {recordPayment.isPending ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                      Preparing checkout…
                    </span>
                  ) : (
                    <>
                      <Zap className="w-5 h-5 mr-2" />
                      Proceed to Payment — ₹999
                    </>
                  )}
                </Button>
                <p className="text-center body-sm text-muted-foreground flex items-center justify-center gap-2">
                  <Shield className="w-3.5 h-3.5" />
                  Secured by Stripe • UPI / Card / Net Banking accepted
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* PAYMENT SUCCESS */}
          {isModeSuccess && !isModeLoading && (
            <motion.div
              key="payment-success"
              variants={stagger}
              initial="hidden"
              animate="show"
              className="space-y-6"
              data-ocid="payment-success-section"
            >
              <motion.div variants={fadeSlideUp} className="text-center">
                <SuccessCheck />
                <h2 className="heading-lg mb-2">
                  Payment <span className="text-gradient-teal">Successful</span>
                </h2>
                <p className="body-md text-muted-foreground">
                  Your consultation has been confirmed and your meeting link is
                  ready.
                </p>
              </motion.div>

              {/* Booking details strip */}
              {booking && (
                <motion.div
                  variants={fadeSlideUp}
                  className="glass-card p-4 grid grid-cols-3 gap-4 text-center"
                >
                  <div>
                    <p className="body-sm text-muted-foreground">Date</p>
                    <p className="body-md font-semibold truncate">
                      {booking.date}
                    </p>
                  </div>
                  <div>
                    <p className="body-sm text-muted-foreground">Time</p>
                    <p className="body-md font-semibold">
                      {formatTimeSlot(booking.timeSlot)}
                    </p>
                  </div>
                  <div>
                    <p className="body-sm text-muted-foreground">Ref</p>
                    <p className="body-md font-semibold font-mono">
                      #{booking.id.toString().padStart(6, "0")}
                    </p>
                  </div>
                </motion.div>
              )}

              {confirmPayment.isPending && (
                <motion.div
                  variants={fadeSlideUp}
                  className="glass-card p-6 flex flex-col items-center gap-3 text-center"
                >
                  <span className="w-10 h-10 border-2 border-teal-400/30 border-t-teal-400 rounded-full animate-spin" />
                  <p className="body-md text-muted-foreground">
                    Generating your meeting link…
                  </p>
                </motion.div>
              )}

              {!confirmPayment.isPending && booking && (
                <motion.div variants={fadeSlideUp}>
                  <MeetingLinkCard booking={booking} />
                </motion.div>
              )}

              <motion.div
                variants={fadeSlideUp}
                className="glass-card p-4 border border-teal-400/20 text-center"
              >
                <p className="body-sm text-muted-foreground">
                  <span className="text-teal-400 font-semibold">
                    Share this link with your doctor.
                  </span>{" "}
                  They have the same link — no separate setup needed.
                </p>
              </motion.div>
            </motion.div>
          )}

          {/* PAYMENT FAILED */}
          {isModeFailure && !isModeLoading && (
            <motion.div
              key="payment-failed"
              variants={stagger}
              initial="hidden"
              animate="show"
              className="flex flex-col items-center text-center gap-6 py-12"
              data-ocid="payment-failed-section"
            >
              <motion.div
                variants={fadeSlideUp}
                className="w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center"
              >
                <span className="text-3xl">✕</span>
              </motion.div>
              <motion.div variants={fadeSlideUp}>
                <h2 className="heading-lg mb-2 text-red-400">Payment Failed</h2>
                <p className="body-md text-muted-foreground">
                  Your payment could not be processed. Your booking is still
                  reserved — please try again.
                </p>
              </motion.div>
              <motion.div variants={fadeSlideUp}>
                <Button
                  onClick={handleSimulatePayment}
                  disabled={recordPayment.isPending}
                  className="btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold px-8 py-3 rounded-xl transition-premium"
                  data-ocid="retry-payment-btn"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Retry Payment
                </Button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Features strip ── */}
        <motion.section
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: <Zap className="w-5 h-5 text-teal-400" />,
                title: "Instant Confirmation",
                desc: "Booking confirmed the moment payment clears.",
              },
              {
                icon: <Shield className="w-5 h-5 text-teal-400" />,
                title: "Secure Payments",
                desc: "Stripe-grade encryption on every transaction.",
              },
              {
                icon: <Video className="w-5 h-5 text-teal-400" />,
                title: "Auto Meeting Link",
                desc: "No manual setup — link generated automatically.",
              },
            ].map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                variants={fadeSlideUp}
                transition={{ delay: i * 0.08 }}
                className="glass-card glass-card-hover float-card p-5 flex gap-4"
              >
                <div className="mt-0.5 flex-shrink-0">{icon}</div>
                <div>
                  <p className="body-md font-semibold mb-1">{title}</p>
                  <p className="body-sm text-muted-foreground">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* Simulate payment modal */}
      <AnimatePresence>
        {showSimulator && booking && (
          <SimulatePaymentModal
            booking={activePayment ? { ...booking } : booking}
            onConfirm={handleConfirmSimulated}
            onCancel={handleCancelSimulated}
            isPending={confirmPayment.isPending}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
