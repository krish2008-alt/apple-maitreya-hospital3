import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  GraduationCap,
  Phone,
  Star,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { DoctorPublic } from "../backend.d";
import { useDoctors } from "../hooks/useHospital";
import { DOCTOR_ENRICHMENTS } from "../types/hospital";

// ─── Static doctor enrichments (detailed for this page) ────────────────────────
const DOCTORS_DETAIL = [
  {
    id: 0,
    name: "Dr. Aroon Narendra Trivedi",
    title: "Consultant Pediatric & Neonatal Urologist / Surgeon",
    specialties: [
      "Pediatric Urology",
      "Neonatal Surgery",
      "Pediatric Oncosurgery",
    ],
    credentials: "MS, MCh Pediatric Surgery",
    experience: "Expert in complex pediatric and neonatal cases",
    quote: "Every child deserves the best start in life",
    imageUrl: "/assets/dr-trivedi.jpg",
    education: DOCTOR_ENRICHMENTS[0]?.education ?? "MS, MCh Pediatric Surgery",
    nextSlot: "Tomorrow, 10:00 AM",
    slotsAvailable: 4,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "teal",
  },
  {
    id: 1,
    name: "Dr. K.C. Jain",
    title: "Consultant Spine & Brain Surgeon",
    specialties: [
      "Neurosurgery",
      "Spine Surgery",
      "Brain Tumor",
      "Vascular Neurosurgery",
    ],
    credentials: "MCh Neurosurgery (AIIMS Delhi)",
    experience: "Trained at AIIMS, India's premier medical institution",
    quote: "Precision surgery to restore quality of life",
    imageUrl: "/assets/dr-jain.jpg",
    education: "MCh Neurosurgery — AIIMS, New Delhi",
    nextSlot: "Tomorrow, 11:30 AM",
    slotsAvailable: 3,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "gold",
  },
  {
    id: 2,
    name: "Dr. Ashutosh Shah",
    title: "Consultant Cosmetic & Plastic Surgeon",
    specialties: [
      "Cosmetic Surgery",
      "Reconstructive Procedures",
      "Burns & Wounds",
      "Facial Surgery",
    ],
    credentials: "MS, MCh Plastic Surgery",
    experience: "Expert in aesthetic and reconstructive procedures",
    quote: "Restoring confidence through skilled surgery",
    imageUrl: "/assets/dr-ashutosh.jpg",
    education: "MS, MCh Plastic Surgery — Gujarat University",
    nextSlot: "Tomorrow, 2:00 PM",
    slotsAvailable: 5,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "teal",
  },
];

// ─── Doctor Card ───────────────────────────────────────────────────────────────
function DoctorCard({
  doctor,
  index,
}: {
  doctor: (typeof DOCTORS_DETAIL)[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isGold = doctor.accentColor === "gold";

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
      style={{ perspective: "1000px" }}
    >
      {/* Ambient glow behind card */}
      <div
        className="absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-700"
        style={{
          background: isGold
            ? "radial-gradient(ellipse, rgba(245,158,11,0.4) 0%, transparent 70%)"
            : "radial-gradient(ellipse, rgba(45,212,191,0.4) 0%, transparent 70%)",
        }}
      />

      <motion.div
        animate={{
          rotateY: isHovered ? 2 : 0,
          rotateX: isHovered ? -2 : 0,
          y: isHovered ? -8 : 0,
        }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        className="relative glass-card overflow-hidden"
        style={{
          boxShadow: isHovered
            ? isGold
              ? "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(245,158,11,0.2)"
              : "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(45,212,191,0.2)"
            : "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {/* Top accent bar */}
        <div
          className="h-1 w-full"
          style={{
            background: isGold
              ? "linear-gradient(90deg, #f59e0b, #fcd34d)"
              : "linear-gradient(90deg, #2dd4bf, #0d9488)",
          }}
        />

        <div className="p-8">
          {/* Photo + Badge row */}
          <div className="flex items-start gap-6 mb-6">
            <div className="relative flex-shrink-0">
              {/* Glow ring */}
              <div
                className="absolute inset-0 rounded-full blur-md opacity-60"
                style={{
                  background: isGold
                    ? "rgba(245,158,11,0.5)"
                    : "rgba(45,212,191,0.5)",
                  transform: "scale(1.1)",
                }}
              />
              <div
                className="relative w-24 h-24 rounded-full p-0.5"
                style={{
                  background: isGold
                    ? "linear-gradient(135deg, #f59e0b, #fcd34d)"
                    : "linear-gradient(135deg, #2dd4bf, #0d9488)",
                }}
              >
                <img
                  src={doctor.imageUrl}
                  alt={doctor.name}
                  className="w-full h-full rounded-full object-cover object-top"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </div>
              {/* Online indicator */}
              <div className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-background" />
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className="text-xl font-bold leading-tight mb-1"
                style={{
                  fontFamily: "var(--font-display), serif",
                  color: isGold ? "#f59e0b" : "#2dd4bf",
                }}
              >
                {doctor.name}
              </h3>
              <p className="text-muted-foreground text-sm leading-snug mb-3">
                {doctor.title}
              </p>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: isGold
                    ? "rgba(245,158,11,0.15)"
                    : "rgba(45,212,191,0.15)",
                  border: `1px solid ${isGold ? "rgba(245,158,11,0.3)" : "rgba(45,212,191,0.3)"}`,
                  color: isGold ? "#f59e0b" : "#2dd4bf",
                }}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                {doctor.credentials}
              </div>
            </div>
          </div>

          {/* Quote */}
          <blockquote className="relative mb-5 pl-4">
            <div
              className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
              style={{
                background: isGold
                  ? "linear-gradient(180deg, #f59e0b, transparent)"
                  : "linear-gradient(180deg, #2dd4bf, transparent)",
              }}
            />
            <p className="text-foreground/70 text-sm italic leading-relaxed">
              "{doctor.quote}"
            </p>
          </blockquote>

          {/* Specialties */}
          <div className="mb-5">
            <div className="flex items-center gap-1.5 mb-2.5">
              <Stethoscope className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
                Specialties
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {doctor.specialties.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.75)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="flex items-start gap-2 mb-5 text-sm">
            <GraduationCap className="w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" />
            <span className="text-muted-foreground">{doctor.education}</span>
          </div>

          {/* Availability */}
          <div
            className="flex items-center justify-between p-3 rounded-xl mb-5"
            style={{
              background: isGold
                ? "rgba(245,158,11,0.08)"
                : "rgba(45,212,191,0.08)",
              border: `1px solid ${isGold ? "rgba(245,158,11,0.15)" : "rgba(45,212,191,0.15)"}`,
            }}
          >
            <div className="flex items-center gap-2">
              <Clock
                className="w-4 h-4"
                style={{ color: isGold ? "#f59e0b" : "#2dd4bf" }}
              />
              <div>
                <div className="text-xs text-muted-foreground">
                  Next available
                </div>
                <div
                  className="text-sm font-semibold"
                  style={{ color: isGold ? "#f59e0b" : "#2dd4bf" }}
                >
                  {doctor.nextSlot}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-muted-foreground">Slots</div>
              <div className="text-sm font-bold text-foreground">
                {doctor.slotsAvailable} open
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Link
            to="/book"
            search={{ doctorId: String(doctor.id) } as Record<string, string>}
            data-ocid={`book-doctor-${doctor.id}`}
          >
            <button
              type="button"
              className="w-full py-3 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-500 group/btn"
              style={{
                background: isGold
                  ? "linear-gradient(135deg, #f59e0b, #d97706)"
                  : "linear-gradient(135deg, #2dd4bf, #0d9488)",
                color: "#0d0f0e",
                boxShadow: isGold
                  ? "0 4px 20px rgba(245,158,11,0.35)"
                  : "0 4px 20px rgba(45,212,191,0.35)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = isGold
                  ? "0 8px 35px rgba(245,158,11,0.55)"
                  : "0 8px 35px rgba(45,212,191,0.55)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = isGold
                  ? "0 4px 20px rgba(245,158,11,0.35)"
                  : "0 4px 20px rgba(45,212,191,0.35)";
                (e.currentTarget as HTMLButtonElement).style.transform =
                  "translateY(0)";
              }}
            >
              <Calendar className="w-4 h-4" />
              Book Appointment
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
          </Link>

          {/* Contact */}
          <a
            href="tel:+912612999999"
            className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
            data-ocid={`call-doctor-${doctor.id}`}
          >
            <Phone className="w-3.5 h-3.5" />
            {doctor.contactInfo}
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Availability Quick Check ──────────────────────────────────────────────────
function AvailabilitySection() {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);

  return (
    <section className="section-pad">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-10 text-center"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold uppercase tracking-widest"
            style={{
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.2)",
              color: "#2dd4bf",
            }}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Real-time Availability
          </div>

          <h2 className="heading-lg text-foreground mb-2">
            Check Doctor Availability
          </h2>
          <p className="text-muted-foreground mb-8">
            Select a specialist and instantly view their next open consultation
            slot
          </p>

          {/* Doctor selection */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            {DOCTORS_DETAIL.map((doc) => (
              <button
                type="button"
                key={doc.id}
                onClick={() =>
                  setSelectedDoctor(selectedDoctor === doc.id ? null : doc.id)
                }
                data-ocid={`availability-select-${doc.id}`}
                className="p-4 rounded-2xl text-left transition-all duration-300 border"
                style={{
                  background:
                    selectedDoctor === doc.id
                      ? "rgba(45,212,191,0.12)"
                      : "rgba(255,255,255,0.03)",
                  borderColor:
                    selectedDoctor === doc.id
                      ? "rgba(45,212,191,0.4)"
                      : "rgba(255,255,255,0.07)",
                  boxShadow:
                    selectedDoctor === doc.id
                      ? "0 0 20px rgba(45,212,191,0.15)"
                      : "none",
                }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <img
                    src={doc.imageUrl}
                    alt={doc.name}
                    className="w-10 h-10 rounded-full object-cover object-top"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold truncate"
                      style={{
                        fontFamily: "var(--font-display), serif",
                        color:
                          selectedDoctor === doc.id ? "#2dd4bf" : "inherit",
                      }}
                    >
                      {doc.name
                        .replace("Dr. ", "Dr. ")
                        .split(" ")
                        .slice(0, 2)
                        .join(" ")}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {doc.specialties[0]}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Slot preview */}
          <AnimatePresence>
            {selectedDoctor !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mb-6"
              >
                <div
                  className="p-4 rounded-2xl flex items-center justify-between"
                  style={{
                    background: "rgba(45,212,191,0.08)",
                    border: "1px solid rgba(45,212,191,0.2)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <div className="text-left">
                      <div className="text-sm font-semibold text-foreground">
                        {DOCTORS_DETAIL[selectedDoctor]?.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Next slot:{" "}
                        <span style={{ color: "#2dd4bf" }}>
                          {DOCTORS_DETAIL[selectedDoctor]?.nextSlot}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">
                      Available
                    </div>
                    <div
                      className="text-sm font-bold"
                      style={{ color: "#2dd4bf" }}
                    >
                      {DOCTORS_DETAIL[selectedDoctor]?.slotsAvailable} slots
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <Link
            to="/book"
            search={
              selectedDoctor !== null
                ? ({ doctorId: String(selectedDoctor) } as Record<
                    string,
                    string
                  >)
                : {}
            }
            data-ocid="availability-book-now"
          >
            <button
              type="button"
              className="btn-glow px-8 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2 transition-all duration-500"
              style={{
                background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                color: "#0d0f0e",
              }}
            >
              <Calendar className="w-4 h-4" />
              Book Now
              <ChevronRight className="w-4 h-4" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Loading skeleton ──────────────────────────────────────────────────────────
function DoctorCardSkeleton() {
  return (
    <div className="glass-card p-8">
      <div className="h-1 w-full bg-muted/30 mb-8 rounded" />
      <div className="flex gap-6 mb-6">
        <Skeleton className="w-24 h-24 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <Skeleton className="h-5 w-3/4 mb-2" />
          <Skeleton className="h-4 w-full mb-3" />
          <Skeleton className="h-6 w-1/2 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-5/6 mb-5" />
      <div className="flex gap-2 mb-5">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-7 w-20 rounded-full" />
        ))}
      </div>
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────
export default function Doctors() {
  const { isLoading } = useDoctors();

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0d0f0e" }}>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(13,148,136,0.18) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
            style={{ background: "rgba(45,212,191,0.6)" }}
          />
          <div
            className="absolute bottom-0 right-1/3 w-72 h-72 rounded-full blur-3xl opacity-8"
            style={{ background: "rgba(245,158,11,0.4)" }}
          />
          {/* Grid lines */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                "linear-gradient(rgba(45,212,191,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-28 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest"
            style={{
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.25)",
              color: "#2dd4bf",
            }}
          >
            <Star className="w-3.5 h-3.5 fill-current" />
            Specialists at Apple Maitreya Hospital
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="heading-hero text-foreground mb-6"
          >
            Our Expert <span className="text-gradient-teal">Medical Team</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Trained at India's premier institutions, committed to your healing.
            World-class expertise delivered with compassion.
          </motion.p>

          {/* Stats bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="flex flex-wrap justify-center gap-8"
          >
            {[
              { label: "Specialist Doctors", value: "15+" },
              { label: "Years Combined Experience", value: "120+" },
              { label: "Patients Treated", value: "50,000+" },
              { label: "Success Rate", value: "98.5%" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl font-bold"
                  style={{
                    fontFamily: "var(--font-display), serif",
                    color: "#2dd4bf",
                  }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-24"
          style={{
            background: "linear-gradient(to bottom, transparent, #0d0f0e)",
          }}
        />
      </section>

      {/* ── Featured Doctors ── */}
      <section className="section-pad">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="heading-display text-foreground mb-3">
              Featured <span className="text-gradient-gold">Specialists</span>
            </h2>
            <div className="divider-teal w-32 mx-auto mt-4" />
          </motion.div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[0, 1, 2].map((i) => (
                <DoctorCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              data-ocid="doctors-grid"
            >
              {DOCTORS_DETAIL.map((doctor, i) => (
                <DoctorCard key={doctor.id} doctor={doctor} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Why Choose Our Doctors ── */}
      <section
        className="section-pad"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(45,212,191,0.03) 50%, transparent)",
        }}
      >
        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-display text-foreground mb-3">
              Why Trust Our <span className="text-gradient-teal">Team</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Excellence isn't just a standard — it's our commitment to every
              patient
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: GraduationCap,
                title: "AIIMS-Trained",
                desc: "Doctors trained at India's top institutions including AIIMS New Delhi",
              },
              {
                icon: Star,
                title: "4.3★ Rating",
                desc: "Consistently rated by 863+ verified patients on Google",
              },
              {
                icon: Clock,
                title: "24/7 Available",
                desc: "Round-the-clock emergency care and specialist consultations",
              },
              {
                icon: CheckCircle2,
                title: "10,000+ Surgeries",
                desc: "Collective surgical experience with outstanding outcomes",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card glass-card-hover p-6 text-center float-card"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: "rgba(45,212,191,0.12)",
                    border: "1px solid rgba(45,212,191,0.2)",
                  }}
                >
                  <item.icon className="w-5 h-5" style={{ color: "#2dd4bf" }} />
                </div>
                <h3
                  className="text-base font-bold mb-2"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Availability Quick Check ── */}
      <AvailabilitySection />

      {/* ── CTA ── */}
      <section className="section-pad-sm pb-28">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl p-12"
            style={{
              background:
                "linear-gradient(135deg, rgba(13,148,136,0.2), rgba(45,212,191,0.08))",
              border: "1px solid rgba(45,212,191,0.2)",
            }}
          >
            {/* Decorative blur */}
            <div
              className="absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20"
              style={{ background: "rgba(45,212,191,0.8)" }}
            />
            <div
              className="absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-15"
              style={{ background: "rgba(245,158,11,0.6)" }}
            />

            <div className="relative">
              <div
                className="text-sm font-semibold uppercase tracking-widest mb-3"
                style={{ color: "#2dd4bf" }}
              >
                Begin Your Healing Journey
              </div>
              <h2
                className="text-4xl font-bold text-foreground mb-4"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                Schedule Your{" "}
                <span className="text-gradient-gold">Consultation</span> Today
              </h2>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                Our specialists are ready to provide world-class care tailored
                to your needs. Book in under 2 minutes.
              </p>

              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/book" data-ocid="cta-book-consultation">
                  <button
                    type="button"
                    className="btn-glow px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 text-base transition-all duration-500"
                    style={{
                      background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                      color: "#0d0f0e",
                    }}
                  >
                    <Calendar className="w-5 h-5" />
                    Book Appointment
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </Link>
                <a
                  href="tel:+912612999999"
                  data-ocid="cta-call-now"
                  className="px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 text-base transition-all duration-300 hover:bg-white/10"
                  style={{
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "rgba(255,255,255,0.85)",
                  }}
                >
                  <Phone className="w-5 h-5" />
                  Call Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
