import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Baby,
  Brain,
  ChevronRight,
  Clock,
  Droplets,
  HeartPulse,
  Phone,
  Ribbon,
  Scissors,
  Stethoscope,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

// ─── Department Data ──────────────────────────────────────────────────────────
interface Department {
  id: string;
  icon: React.ElementType;
  name: string;
  description: string;
  specialties: string[];
  image: string;
  accentColor: string;
}

const DEPARTMENTS: Department[] = [
  {
    id: "icu",
    icon: Activity,
    name: "ICU & Critical Care",
    description:
      "Round-the-clock intensive monitoring and life-support with state-of-the-art equipment",
    specialties: [
      "SICU (Surgical ICU)",
      "MICU (Medical ICU)",
      "PICU (Pediatric ICU)",
      "NICU (Neonatal ICU)",
    ],
    image: "/assets/icu-ward.jpg",
    accentColor: "rgba(45,212,191,0.6)",
  },
  {
    id: "surgery",
    icon: Scissors,
    name: "Surgery & Trauma",
    description:
      "Advanced surgical facilities with experienced surgeons for elective and emergency procedures",
    specialties: [
      "General Surgery",
      "Laparoscopic Surgery",
      "Emergency Trauma",
      "Orthopedic Surgery",
    ],
    image: "/assets/general-ward-1.jpg",
    accentColor: "rgba(245,158,11,0.6)",
  },
  {
    id: "neuro",
    icon: Brain,
    name: "Neurosurgery & Brain",
    description:
      "Led by Dr. K.C. Jain (MCh Neurosurgery, AIIMS) for complex brain and spine conditions",
    specialties: [
      "Brain Surgery",
      "Spine Surgery",
      "Neurovascular",
      "Epilepsy Surgery",
    ],
    image: "/assets/patient-ward-1.jpg",
    accentColor: "rgba(139,92,246,0.6)",
  },
  {
    id: "pediatrics",
    icon: Baby,
    name: "Pediatrics & NICU",
    description:
      "Specialized care for children from birth through adolescence by Dr. Aroon Trivedi",
    specialties: [
      "Newborn Care",
      "Child Health",
      "Pediatric Surgery",
      "Neonatal Urology",
    ],
    image: "/assets/patient-ward-2.jpg",
    accentColor: "rgba(251,113,133,0.6)",
  },
  {
    id: "plastic",
    icon: Stethoscope,
    name: "Plastic & Cosmetic Surgery",
    description:
      "Expert cosmetic and reconstructive procedures by Dr. Ashutosh Shah",
    specialties: [
      "Reconstructive Surgery",
      "Cosmetic Procedures",
      "Burns & Wound Care",
      "Facial Surgery",
    ],
    image: "/assets/reception.jpg",
    accentColor: "rgba(45,212,191,0.6)",
  },
  {
    id: "nephrology",
    icon: Droplets,
    name: "Nephrology & Dialysis",
    description:
      "Advanced dialysis facilities with trained nephrologists for chronic kidney patients",
    specialties: [
      "Hemodialysis",
      "Peritoneal Dialysis",
      "Kidney Transplant Support",
      "Renal Care",
    ],
    image: "/assets/patient-ward-2.jpg",
    accentColor: "rgba(56,189,248,0.6)",
  },
  {
    id: "oncology",
    icon: Ribbon,
    name: "Oncology & Chemotherapy",
    description:
      "Comprehensive cancer treatment in a supportive, healing environment",
    specialties: [
      "Medical Oncology",
      "Chemotherapy",
      "Cancer Screening",
      "Palliative Care",
    ],
    image: "/assets/general-ward-2.jpg",
    accentColor: "rgba(245,158,11,0.6)",
  },
  {
    id: "emergency",
    icon: AlertTriangle,
    name: "Emergency & Trauma",
    description:
      "Always-open emergency department staffed round the clock — call +91 9727 700 600",
    specialties: [
      "24/7 Emergency",
      "Trauma Surgery",
      "Resuscitation",
      "Critical First Aid",
    ],
    image: "/assets/entrance.jpg",
    accentColor: "rgba(239,68,68,0.6)",
  },
];

// ─── Room Types Data ─────────────────────────────────────────────────────────
interface RoomType {
  icon: React.ElementType;
  name: string;
  features: string[];
  badge: string;
}

const ROOM_TYPES: RoomType[] = [
  {
    icon: Zap,
    name: "Emergency Room",
    features: ["Immediate triage", "24/7 staffed", "Advanced resuscitation"],
    badge: "24/7 Open",
  },
  {
    icon: HeartPulse,
    name: "ICU Suite",
    features: [
      "1:1 nurse-patient ratio",
      "Full life support",
      "Real-time monitoring",
    ],
    badge: "Critical Care",
  },
  {
    icon: Clock,
    name: "Private Rooms",
    features: ["En-suite facilities", "Attendant bed", "Catered meals"],
    badge: "Comfort",
  },
];

// ─── Department Card ──────────────────────────────────────────────────────────
function DepartmentCard({ dept, index }: { dept: Department; index: number }) {
  const Icon = dept.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="group float-card glass-card glass-card-hover overflow-hidden flex flex-col"
      data-ocid={`dept-card-${dept.id}`}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={dept.image}
          alt={dept.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f0e] via-[#0d0f0e]/60 to-transparent" />
        {/* Icon badge */}
        <div
          className="absolute bottom-3 left-4 w-11 h-11 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(13,15,14,0.8)",
            border: `1.5px solid ${dept.accentColor}`,
            boxShadow: `0 0 16px ${dept.accentColor}`,
          }}
        >
          <Icon size={20} className="text-foreground" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3
          className="heading-sm"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {dept.name}
        </h3>
        <p className="body-sm text-muted-foreground leading-relaxed">
          {dept.description}
        </p>

        {/* Sub-specialties */}
        <ul className="flex flex-col gap-1.5 mt-auto pt-3 border-t border-white/10">
          {dept.specialties.map((spec) => (
            <li
              key={spec}
              className="flex items-center gap-2 body-sm text-muted-foreground"
            >
              <ChevronRight
                size={12}
                style={{ color: dept.accentColor }}
                className="flex-shrink-0"
              />
              <span className="min-w-0 truncate">{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// ─── Room Type Card ───────────────────────────────────────────────────────────
function RoomCard({ room, index }: { room: RoomType; index: number }) {
  const Icon = room.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="glass-card glass-card-hover p-6 flex flex-col gap-4 float-card"
      data-ocid={`room-card-${room.name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      <div className="flex items-center justify-between">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{
            background: "rgba(45,212,191,0.1)",
            border: "1.5px solid rgba(45,212,191,0.3)",
          }}
        >
          <Icon size={22} className="text-primary" />
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
          {room.badge}
        </Badge>
      </div>
      <h3 className="heading-sm">{room.name}</h3>
      <ul className="flex flex-col gap-2">
        {room.features.map((f) => (
          <li
            key={f}
            className="flex items-center gap-2 body-sm text-muted-foreground"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
            {f}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Services() {
  return (
    <div
      className="grain-overlay min-h-screen"
      style={{ background: "#0d0f0e" }}
    >
      {/* ── PAGE HERO ── */}
      <section className="relative h-[480px] flex items-center justify-center overflow-hidden">
        {/* Background: icu-ward image */}
        <img
          src="/assets/icu-ward.jpg"
          alt="ICU Ward"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Generated hero overlay */}
        <img
          src="/assets/generated/services-hero.dim_1400x600.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0f0e]/60 via-[#0d0f0e]/50 to-[#0d0f0e]" />

        {/* Teal glow orbs */}
        <div
          className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, #2dd4bf, transparent)",
          }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(circle, #f59e0b, transparent)",
          }}
        />

        {/* Hero copy */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center px-4 max-w-3xl mx-auto"
        >
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="text-xs text-muted-foreground uppercase tracking-widest">
              Apple Maitreya Hospital
            </span>
            <span className="text-muted-foreground/40">›</span>
            <span className="text-xs text-primary uppercase tracking-widest">
              Departments
            </span>
          </div>

          <h1 className="heading-hero text-foreground mb-4">
            Medical <span className="text-gradient-teal">Departments</span>{" "}
            &amp; Services
          </h1>
          <p className="body-lg text-muted-foreground max-w-xl mx-auto">
            World-class speciality care under one roof — 8 departments, expert
            surgeons, 24/7 availability
          </p>

          {/* Stats row */}
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            {[
              { label: "Departments", value: "8+" },
              { label: "Specialist Doctors", value: "25+" },
              { label: "ICU Beds", value: "30+" },
              { label: "Surgeries / Year", value: "2000+" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="heading-md text-gradient-teal">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ── DEPARTMENTS GRID ── */}
      <section
        className="section-pad max-w-7xl mx-auto"
        data-ocid="departments-section"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-4 px-4 py-1.5 text-xs uppercase tracking-widest">
            Our Specialities
          </Badge>
          <h2 className="heading-display text-foreground">
            Expert Care Across{" "}
            <span className="text-gradient-teal">Every Speciality</span>
          </h2>
          <p className="body-md text-muted-foreground mt-3 max-w-lg mx-auto">
            State-of-the-art facilities staffed by experienced doctors for all
            medical and surgical needs
          </p>
          <div className="divider-teal w-24 mx-auto mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {DEPARTMENTS.map((dept, i) => (
            <DepartmentCard key={dept.id} dept={dept} index={i} />
          ))}
        </div>
      </section>

      {/* ── ROOM TYPES STRIP ── */}
      <section
        className="section-pad-sm"
        style={{
          background: "rgba(255,255,255,0.02)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}
        data-ocid="room-types-section"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10"
          >
            <div>
              <h2 className="heading-lg text-foreground">
                Room &amp; Ward Types
              </h2>
              <p className="body-sm text-muted-foreground mt-1">
                Choose the care setting that suits you best
              </p>
            </div>
            <Link
              to="/about"
              hash="room-charges"
              className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-smooth underline underline-offset-4"
              data-ocid="view-tariff-link"
            >
              View Full Tariff
              <ChevronRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {ROOM_TYPES.map((room, i) => (
              <RoomCard key={room.name} room={room} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── BOOK APPOINTMENT CTA ── */}
      <section
        className="relative py-24 px-4 overflow-hidden"
        data-ocid="cta-section"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,148,136,0.25) 0%, rgba(13,15,14,0.95) 50%, rgba(13,15,14,1) 100%)",
        }}
      >
        {/* Glow orb */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, #2dd4bf 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(245,158,11,0.04) 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-center max-w-2xl mx-auto"
        >
          <Badge className="bg-primary/10 text-primary border-primary/20 mb-6 px-4 py-1.5 text-xs uppercase tracking-widest">
            Get Started Today
          </Badge>

          <h2 className="heading-display text-foreground mb-4">
            Need Expert{" "}
            <span className="text-gradient-teal">Medical Care?</span>
          </h2>
          <p className="body-lg text-muted-foreground mb-10 max-w-md mx-auto">
            Book your appointment with our specialist doctors today. Our team is
            available 24/7 to assist you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/book" data-ocid="book-cta-btn">
              <Button
                size="lg"
                className="btn-glow transition-premium font-semibold text-base px-10 py-6 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                  color: "#0d0f0e",
                  fontFamily: "var(--font-body)",
                }}
              >
                Book Appointment
              </Button>
            </Link>

            <a
              href="tel:+919727700600"
              className="flex items-center gap-2.5 transition-smooth group"
              data-ocid="call-cta-btn"
            >
              <div className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center group-hover:border-primary/80 group-hover:bg-primary/10 transition-smooth">
                <Phone size={16} className="text-primary" />
              </div>
              <div className="text-left">
                <div className="text-xs text-muted-foreground uppercase tracking-wide">
                  Or Call Us
                </div>
                <div className="text-foreground font-semibold text-base group-hover:text-primary transition-smooth">
                  +91 9727 700 600
                </div>
              </div>
            </a>
          </div>

          {/* Trust signals */}
          <div className="flex items-center justify-center gap-8 mt-12 flex-wrap">
            {[
              { icon: Clock, text: "Open 24 Hours" },
              { icon: HeartPulse, text: "4.3★ Rated Hospital" },
              { icon: Activity, text: "Emergency Ready" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <Icon size={14} className="text-primary flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
