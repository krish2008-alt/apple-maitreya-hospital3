import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCancelBooking,
  useDoctors,
  useMyBookings,
} from "@/hooks/useHospital";
import { BookingStatus, formatTimeSlot } from "@/types/hospital";
import type { BookingPublic, DoctorPublic } from "@/types/hospital";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  Calendar,
  CalendarDays,
  CheckCircle,
  Clock,
  Copy,
  ExternalLink,
  LayoutDashboard,
  LogIn,
  MessageSquarePlus,
  Star,
  Stethoscope,
  Video,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Status Badge Config ─────────────────────────────────────────────────────
const STATUS_CONFIG: Record<string, { label: string; className: string }> = {
  pending: {
    label: "Pending",
    className: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  },
  confirmed: {
    label: "Confirmed",
    className: "bg-teal-500/20 text-teal-400 border-teal-500/30",
  },
  cancelled: {
    label: "Cancelled",
    className: "bg-red-500/20 text-red-400 border-red-500/30",
  },
  completed: {
    label: "Completed",
    className: "bg-green-500/20 text-green-400 border-green-500/30",
  },
};

// ─── Skeletons ───────────────────────────────────────────────────────────────
function CardSkeleton() {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex items-center gap-4">
        <Skeleton className="w-16 h-16 rounded-2xl bg-white/5" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-5 w-40 bg-white/5" />
          <Skeleton className="h-4 w-24 bg-white/5" />
        </div>
        <Skeleton className="h-6 w-20 rounded-full bg-white/5" />
      </div>
      <div className="flex gap-3">
        <Skeleton className="h-4 w-32 bg-white/5" />
        <Skeleton className="h-4 w-24 bg-white/5" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-10 flex-1 rounded-xl bg-white/5" />
        <Skeleton className="h-10 w-24 rounded-xl bg-white/5" />
      </div>
    </div>
  );
}

function StatSkeleton() {
  return (
    <div className="glass-card p-5 space-y-2">
      <Skeleton className="h-4 w-24 bg-white/5" />
      <Skeleton className="h-8 w-16 bg-white/5" />
    </div>
  );
}

// ─── Login Gate ───────────────────────────────────────────────────────────────
function LoginGate() {
  const { login } = useInternetIdentity();
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card max-w-md w-full p-10 text-center space-y-6"
      >
        <div
          className="w-20 h-20 rounded-full mx-auto flex items-center justify-center"
          style={{
            background:
              "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))",
            boxShadow: "0 0 40px rgba(45,212,191,0.15)",
          }}
        >
          <LayoutDashboard className="w-9 h-9 text-teal-400" />
        </div>
        <div>
          <h1 className="heading-md text-foreground mb-2">
            My Health Dashboard
          </h1>
          <p className="text-muted-foreground body-md">
            Sign in with Internet Identity to view your appointments and health
            records.
          </p>
        </div>
        <Button
          data-ocid="dashboard-login-btn"
          onClick={() => login()}
          className="w-full h-12 text-base btn-glow rounded-xl font-semibold"
          style={{ background: "linear-gradient(135deg, #2DD4BF, #0D9488)" }}
        >
          <LogIn className="w-5 h-5 mr-2" />
          Sign In with Internet Identity
        </Button>
      </motion.div>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  color,
  delay = 0,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass-card glass-card-hover float-card p-5"
      data-ocid={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-muted-foreground body-sm">{label}</p>
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
      </div>
      <p className="text-3xl font-bold font-display" style={{ color }}>
        {value}
      </p>
    </motion.div>
  );
}

// ─── Appointment Card ─────────────────────────────────────────────────────────
function AppointmentCard({
  booking,
  doctor,
  onCancel,
  isCancelling,
  delay = 0,
}: {
  booking: BookingPublic;
  doctor: DoctorPublic | undefined;
  onCancel: (id: bigint) => void;
  isCancelling: boolean;
  delay?: number;
}) {
  const [showCancel, setShowCancel] = useState(false);
  const statusCfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  const doctorIndex = doctor ? Number(doctor.id) : -1;
  const imageUrl = `/assets/dr-${doctorIndex === 0 ? "trivedi" : doctorIndex === 1 ? "jain" : "ashutosh"}.jpg`;
  const initials =
    doctor?.name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2) ?? "DR";

  const handleCopy = () => {
    if (booking.meetingLink) {
      navigator.clipboard.writeText(booking.meetingLink);
      toast.success("Meeting link copied!");
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="glass-card glass-card-hover float-card p-6 space-y-4"
        data-ocid="appointment-card"
      >
        {/* Header row */}
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={imageUrl}
              alt={doctor?.name ?? "Doctor"}
              className="w-16 h-16 rounded-2xl object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                (
                  e.target as HTMLImageElement
                ).nextElementSibling?.classList.remove("hidden");
              }}
            />
            <div
              className="hidden w-16 h-16 rounded-2xl flex items-center justify-center text-teal-400 font-bold text-lg"
              style={{
                background:
                  "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))",
              }}
            >
              {initials}
            </div>
            <div
              className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center"
              style={{
                background:
                  booking.status === BookingStatus.confirmed
                    ? "#2DD4BF"
                    : "#F59E0B",
              }}
            >
              <CheckCircle className="w-3 h-3 text-black" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="heading-sm text-foreground truncate">
              {doctor?.name ?? `Doctor #${booking.doctorId.toString()}`}
            </h3>
            <p className="text-muted-foreground text-sm">
              {doctor?.specialty ?? "Specialist"}
            </p>
          </div>
          <Badge className={`shrink-0 text-xs border ${statusCfg.className}`}>
            {statusCfg.label}
          </Badge>
        </div>

        {/* Time & Date */}
        <div className="flex items-center gap-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4 text-teal-400" />
            {booking.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-teal-400" />
            {formatTimeSlot(booking.timeSlot)}
          </span>
        </div>

        {/* Meeting link */}
        {booking.meetingLink && (
          <div
            className="flex items-center gap-2 p-3 rounded-xl border border-teal-500/20"
            style={{ background: "rgba(45,212,191,0.05)" }}
          >
            <Video className="w-4 h-4 text-teal-400 shrink-0" />
            <p className="text-teal-400 text-xs font-mono truncate flex-1">
              {booking.meetingLink}
            </p>
            <button
              type="button"
              data-ocid="copy-meeting-link"
              onClick={handleCopy}
              className="shrink-0 p-1 rounded hover:bg-teal-400/10 transition-colors text-teal-400"
              aria-label="Copy meeting link"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          {booking.meetingLink &&
            booking.status === BookingStatus.confirmed && (
              <Button
                data-ocid="join-consultation-btn"
                className="flex-1 h-10 text-sm btn-glow rounded-xl font-semibold"
                style={{
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E",
                }}
                onClick={() => window.open(booking.meetingLink, "_blank")}
              >
                <Video className="w-4 h-4 mr-1.5" />
                Join Consultation
                <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            )}
          {booking.status !== BookingStatus.cancelled && (
            <Button
              data-ocid="cancel-booking-btn"
              variant="outline"
              className="h-10 px-4 text-sm rounded-xl border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-smooth"
              onClick={() => setShowCancel(true)}
              disabled={isCancelling}
            >
              <X className="w-3.5 h-3.5 mr-1" />
              Cancel
            </Button>
          )}
        </div>
      </motion.div>

      {/* Cancel confirmation dialog */}
      <AlertDialog open={showCancel} onOpenChange={setShowCancel}>
        <AlertDialogContent className="glass-card border-white/10 bg-black/60 backdrop-blur-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="heading-sm">
              Cancel Appointment?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              This will cancel your appointment with{" "}
              <span className="text-foreground font-medium">
                {doctor?.name ?? "the doctor"}
              </span>{" "}
              on{" "}
              <span className="text-foreground font-medium">
                {booking.date}
              </span>{" "}
              at{" "}
              <span className="text-foreground font-medium">
                {formatTimeSlot(booking.timeSlot)}
              </span>
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              data-ocid="cancel-dialog-dismiss"
              className="rounded-xl border-white/10 hover:bg-white/5"
            >
              Keep Appointment
            </AlertDialogCancel>
            <AlertDialogAction
              data-ocid="cancel-dialog-confirm"
              className="rounded-xl bg-red-500/80 hover:bg-red-500 text-white"
              onClick={() => {
                onCancel(booking.id);
                setShowCancel(false);
              }}
            >
              Yes, Cancel
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}

// ─── Booking History Row ──────────────────────────────────────────────────────
function HistoryRow({
  booking,
  doctor,
  index,
}: {
  booking: BookingPublic;
  doctor: DoctorPublic | undefined;
  index: number;
}) {
  const statusCfg = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.pending;
  return (
    <motion.tr
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-white/5 hover:bg-white/3 transition-colors"
      data-ocid="history-row"
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-teal-400 text-xs font-bold shrink-0"
            style={{ background: "rgba(45,212,191,0.1)" }}
          >
            {(doctor?.name ?? "DR")
              .split(" ")
              .map((n) => n[0])
              .join("")
              .slice(0, 2)}
          </div>
          <span className="text-foreground text-sm font-medium truncate max-w-[120px]">
            {doctor?.name ?? `Dr. #${booking.doctorId.toString()}`}
          </span>
        </div>
      </td>
      <td className="py-3 px-4 text-muted-foreground text-sm whitespace-nowrap">
        {booking.date}
      </td>
      <td className="py-3 px-4 text-muted-foreground text-sm whitespace-nowrap">
        {formatTimeSlot(booking.timeSlot)}
      </td>
      <td className="py-3 px-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusCfg.className}`}
        >
          {statusCfg.label}
        </span>
      </td>
      <td className="py-3 px-4">
        {booking.meetingLink ? (
          <span className="text-teal-400 text-xs flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> Paid
          </span>
        ) : (
          <span className="text-muted-foreground text-xs">—</span>
        )}
      </td>
      <td className="py-3 px-4">
        {booking.meetingLink && booking.status === BookingStatus.confirmed && (
          <button
            type="button"
            data-ocid="history-join-btn"
            className="text-teal-400 text-xs hover:text-teal-300 flex items-center gap-1 transition-colors"
            onClick={() => window.open(booking.meetingLink, "_blank")}
          >
            <Video className="w-3 h-3" /> Join
          </button>
        )}
      </td>
    </motion.tr>
  );
}

// ─── Quick Action Card ─────────────────────────────────────────────────────────
function QuickAction({
  label,
  desc,
  icon: Icon,
  href,
  accent,
  delay = 0,
}: {
  label: string;
  desc: string;
  icon: React.ElementType;
  href: string;
  accent: string;
  delay?: number;
}) {
  return (
    <Link
      to={href as "/"}
      className="glass-card glass-card-hover float-card p-5 cursor-pointer block"
      data-ocid={`quick-action-${label.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay }}
      >
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          style={{ background: `${accent}20` }}
        >
          <Icon className="w-5 h-5" style={{ color: accent }} />
        </div>
        <h4 className="text-foreground font-semibold text-sm mb-1">{label}</h4>
        <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
      </motion.div>
    </Link>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function Dashboard() {
  const { loginStatus, identity } = useInternetIdentity();
  const { data: bookings = [], isLoading: loadingBookings } = useMyBookings();
  const { data: doctors = [], isLoading: loadingDoctors } = useDoctors();
  const cancelBooking = useCancelBooking();

  const isLoading = loadingBookings || loadingDoctors;

  const principalStr = identity?.getPrincipal().toString() ?? "";
  const truncatedPrincipal =
    principalStr.length > 20
      ? `${principalStr.slice(0, 8)}...${principalStr.slice(-6)}`
      : principalStr;

  const doctorMap = useMemo(() => {
    const m = new Map<string, DoctorPublic>();
    for (const d of doctors) {
      m.set(d.id.toString(), d);
    }
    return m;
  }, [doctors]);

  const today = new Date().toISOString().split("T")[0];

  const upcoming = useMemo(
    () =>
      bookings
        .filter((b) => b.status === BookingStatus.confirmed && b.date >= today)
        .sort((a, b) => a.date.localeCompare(b.date)),
    [bookings, today],
  );

  const allSorted = useMemo(
    () => [...bookings].sort((a, b) => b.date.localeCompare(a.date)),
    [bookings],
  );

  // Show login gate if not authenticated
  if (loginStatus !== "success") {
    return <LoginGate />;
  }

  const totalCount = bookings.length;
  const upcomingCount = upcoming.length;
  const completedCount = bookings.filter(
    (b) => b.status === BookingStatus.confirmed && b.date < today,
  ).length;

  const handleCancel = (id: bigint) => {
    cancelBooking.mutate(id, {
      onSuccess: () => toast.success("Appointment cancelled"),
      onError: (err) =>
        toast.error(`Failed to cancel: ${(err as Error).message}`),
    });
  };

  return (
    <div
      className="min-h-screen grain-overlay"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(45,212,191,0.06) 0%, transparent 70%), #0D0F0E",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        {/* ── Dashboard Header ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
              style={{
                background:
                  "linear-gradient(135deg, rgba(45,212,191,0.2), rgba(13,148,136,0.1))",
                boxShadow: "0 0 20px rgba(45,212,191,0.2)",
              }}
            >
              <Activity className="w-6 h-6 text-teal-400" />
            </div>
            <div>
              <h1 className="heading-lg text-gradient-teal">
                My Health Dashboard
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">
                Welcome,{" "}
                <span className="text-foreground font-mono text-xs">
                  {truncatedPrincipal}
                </span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-teal-400 text-xs font-medium">Connected</span>
          </div>
        </motion.div>

        {/* ── Stats Row ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-3 gap-4">
          {isLoading ? (
            <>
              <StatSkeleton />
              <StatSkeleton />
              <StatSkeleton />
            </>
          ) : (
            <>
              <StatCard
                label="Total Bookings"
                value={totalCount}
                icon={Calendar}
                color="#2DD4BF"
                delay={0.1}
              />
              <StatCard
                label="Upcoming"
                value={upcomingCount}
                icon={CalendarDays}
                color="#F59E0B"
                delay={0.2}
              />
              <StatCard
                label="Completed"
                value={completedCount}
                icon={CheckCircle}
                color="#10B981"
                delay={0.3}
              />
            </>
          )}
        </div>

        {/* ── Upcoming Appointments ──────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #2DD4BF, #0D9488)",
              }}
            />
            <h2 className="heading-md text-foreground">
              Upcoming Appointments
            </h2>
            {upcomingCount > 0 && (
              <Badge className="bg-teal-500/20 text-teal-400 border-teal-500/30 text-xs">
                {upcomingCount}
              </Badge>
            )}
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 gap-4">
              <CardSkeleton />
              <CardSkeleton />
            </div>
          ) : upcoming.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-10 text-center space-y-4"
              data-ocid="upcoming-empty-state"
            >
              <div
                className="w-16 h-16 rounded-full mx-auto flex items-center justify-center"
                style={{ background: "rgba(45,212,191,0.1)" }}
              >
                <CalendarDays className="w-7 h-7 text-teal-400/60" />
              </div>
              <div>
                <p className="text-foreground font-semibold mb-1">
                  No upcoming appointments
                </p>
                <p className="text-muted-foreground text-sm">
                  Ready to schedule your next visit?
                </p>
              </div>
              <Button
                data-ocid="book-first-btn"
                className="btn-glow rounded-xl font-semibold"
                style={{
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E",
                }}
                onClick={() => window.location.assign("/book")}
              >
                Book an Appointment
              </Button>
            </motion.div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              <AnimatePresence>
                {upcoming.map((booking, i) => (
                  <AppointmentCard
                    key={booking.id.toString()}
                    booking={booking}
                    doctor={doctorMap.get(booking.doctorId.toString())}
                    onCancel={handleCancel}
                    isCancelling={cancelBooking.isPending}
                    delay={i * 0.1}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* ── Booking History ─────────────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #F59E0B, #D97706)",
              }}
            />
            <h2 className="heading-md text-foreground">Booking History</h2>
          </div>

          <div className="glass-card overflow-hidden">
            {isLoading ? (
              <div className="p-6 space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="flex gap-4 items-center">
                    <Skeleton className="h-4 w-32 bg-white/5" />
                    <Skeleton className="h-4 w-24 bg-white/5" />
                    <Skeleton className="h-4 w-20 bg-white/5" />
                    <Skeleton className="h-5 w-20 rounded-full bg-white/5" />
                    <Skeleton className="h-4 w-12 bg-white/5" />
                  </div>
                ))}
              </div>
            ) : allSorted.length === 0 ? (
              <div
                className="p-12 text-center space-y-3"
                data-ocid="history-empty-state"
              >
                <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto" />
                <p className="text-foreground font-semibold">
                  No appointments yet
                </p>
                <p className="text-muted-foreground text-sm">
                  Book your first consultation to get started
                </p>
                <Button
                  data-ocid="book-first-history-btn"
                  variant="outline"
                  className="rounded-xl border-teal-500/30 text-teal-400 hover:bg-teal-500/10 mt-2"
                  onClick={() => window.location.assign("/book")}
                >
                  <Stethoscope className="w-4 h-4 mr-2" />
                  Book Your First Consultation
                </Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      {[
                        "Doctor",
                        "Date",
                        "Time",
                        "Status",
                        "Payment",
                        "Action",
                      ].map((col) => (
                        <th
                          key={col}
                          className="py-3 px-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allSorted.map((booking, i) => (
                      <HistoryRow
                        key={booking.id.toString()}
                        booking={booking}
                        doctor={doctorMap.get(booking.doctorId.toString())}
                        index={i}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* ── Quick Actions ─────────────────────────────────────────────── */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-1 h-6 rounded-full"
              style={{
                background: "linear-gradient(180deg, #A78BFA, #7C3AED)",
              }}
            />
            <h2 className="heading-md text-foreground">Quick Actions</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <QuickAction
              label="Book New Appointment"
              desc="Schedule a visit with any of our specialist doctors"
              icon={Calendar}
              href="/book"
              accent="#2DD4BF"
              delay={0.1}
            />
            <QuickAction
              label="Online Consultation"
              desc="Connect with a doctor from the comfort of your home"
              icon={Video}
              href="/consultation"
              accent="#F59E0B"
              delay={0.2}
            />
            <QuickAction
              label="Leave a Review"
              desc="Share your experience and help others choose better care"
              icon={MessageSquarePlus}
              href="/reviews"
              accent="#A78BFA"
              delay={0.3}
            />
          </div>
        </section>

        {/* ── Footer spacing ──────────────────────────────────────────────── */}
        <div className="divider-teal" />
        <p className="text-center text-muted-foreground text-xs pb-4">
          Apple Maitreya Hospital — Your health, our priority
        </p>
      </div>
    </div>
  );
}
