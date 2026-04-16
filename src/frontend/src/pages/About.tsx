import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Award,
  ChevronRight,
  Clock,
  Eye,
  Heart,
  Image as ImageIcon,
  MapPin,
  Phone,
  Star,
  Users,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface RoomRow {
  type: string;
  rate: string;
  deposit: string;
  category?: "icu" | "special" | "general";
}

interface FacilityImage {
  src: string;
  label: string;
  alt: string;
}

interface Stat {
  value: string;
  label: string;
  icon: React.ReactNode;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const facilityImages: FacilityImage[] = [
  {
    src: "/assets/reception.jpg",
    label: "Reception",
    alt: "Hospital reception area",
  },
  {
    src: "/assets/icu-ward.jpg",
    label: "ICU Ward",
    alt: "Intensive care unit",
  },
  {
    src: "/assets/patient-ward-1.jpg",
    label: "Patient Ward",
    alt: "Patient ward room",
  },
  {
    src: "/assets/patient-ward-2.jpg",
    label: "Recovery Suite",
    alt: "Patient recovery suite",
  },
  {
    src: "/assets/general-ward-1.jpg",
    label: "General Ward",
    alt: "General ward",
  },
  {
    src: "/assets/general-ward-2.jpg",
    label: "Medical Facility",
    alt: "Medical facility area",
  },
];

const roomRates: RoomRow[] = [
  {
    type: "General Ward",
    rate: "₹750/day",
    deposit: "₹10,000",
    category: "general",
  },
  {
    type: "AC General Ward",
    rate: "₹1,000/day",
    deposit: "₹12,000",
    category: "general",
  },
  {
    type: "Semi Special Room",
    rate: "₹1,400/day",
    deposit: "₹20,000",
    category: "special",
  },
  {
    type: "Special Room",
    rate: "₹2,000/day",
    deposit: "₹20,000",
    category: "special",
  },
  {
    type: "Deluxe Room",
    rate: "₹3,000/day",
    deposit: "₹25,000",
    category: "special",
  },
  {
    type: "Suite Room",
    rate: "₹4,000/day",
    deposit: "₹30,000",
    category: "special",
  },
  { type: "SICU", rate: "₹5,000/day", deposit: "₹35,000", category: "icu" },
  { type: "MICU", rate: "₹3,000/day", deposit: "₹25,000", category: "icu" },
  {
    type: "PICU / NICU",
    rate: "₹2,000/day",
    deposit: "₹20,000",
    category: "icu",
  },
  {
    type: "Isolation Room",
    rate: "₹3,000/day",
    deposit: "₹30,000",
    category: "icu",
  },
  {
    type: "Chemo Room",
    rate: "₹1,500/day",
    deposit: "₹10,000",
    category: "general",
  },
];

const stats: Stat[] = [
  {
    value: "10,000+",
    label: "Patients Treated",
    icon: <Users className="w-6 h-6" />,
  },
  { value: "863", label: "Google Reviews", icon: <Star className="w-6 h-6" /> },
  {
    value: "50+",
    label: "Specialist Doctors",
    icon: <Award className="w-6 h-6" />,
  },
  {
    value: "15+",
    label: "Years Serving Surat",
    icon: <Heart className="w-6 h-6" />,
  },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  suffix = "",
}: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

// ─── Section Wrapper ──────────────────────────────────────────────────────────

function RevealSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function About() {
  return (
    <div className="grain-overlay">
      {/* 1. PAGE HERO */}
      <section
        className="relative min-h-[60vh] flex items-end overflow-hidden"
        style={{ minHeight: "60vh" }}
        data-ocid="about-hero"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/assets/entrance.jpg')" }}
          aria-hidden="true"
        />
        {/* Deep gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(13,15,14,0.97) 0%, rgba(13,15,14,0.7) 40%, rgba(13,15,14,0.35) 100%)",
          }}
          aria-hidden="true"
        />
        {/* Teal accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(45,212,191,0.5), transparent)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 pt-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <p
              className="text-sm font-body tracking-[0.2em] uppercase mb-4"
              style={{ color: "#2DD4BF" }}
            >
              Surat's Premier Multi-Speciality Hospital
            </p>
            <h1
              className="heading-hero mb-4 text-foreground"
              style={{ maxWidth: "720px", lineHeight: "1.1" }}
            >
              About Apple Maitreya{" "}
              <span className="text-gradient-teal">Hospital</span>
            </h1>
            <p
              className="body-lg text-muted-foreground italic"
              style={{ maxWidth: "500px" }}
            >
              "Partners in Hope, Health and Happiness"
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. HOSPITAL STORY */}
      <section
        className="section-pad max-w-6xl mx-auto"
        data-ocid="about-story"
      >
        <RevealSection>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Column */}
            <div>
              <p
                className="text-sm font-body tracking-[0.18em] uppercase mb-3"
                style={{ color: "#2DD4BF" }}
              >
                Our Story
              </p>
              <h2 className="heading-lg text-foreground mb-6">
                Compassionate Care,{" "}
                <span className="text-gradient-gold">
                  World-Class Standards
                </span>
              </h2>
              <div className="space-y-4 text-muted-foreground body-md leading-relaxed">
                <p>
                  Apple Maitreya Hospital is a premier multi-speciality hospital
                  in Surat, Gujarat, providing comprehensive healthcare with
                  compassion. Established with the vision of making world-class
                  medical care accessible to all, we serve thousands of families
                  across the region.
                </p>
                <p>
                  We operate{" "}
                  <strong className="text-foreground">
                    24 hours a day, 7 days a week
                  </strong>
                  , ensuring care is never delayed. Our team of{" "}
                  <strong className="text-foreground">
                    50+ specialist doctors
                  </strong>{" "}
                  brings expertise across cardiology, neurology, oncology,
                  orthopaedics, and over 20 other disciplines.
                </p>
                <p>
                  Every patient who walks through our doors receives
                  personalised attention, evidence-based treatment, and the
                  dignity they deserve. Healing is not just our profession — it
                  is our purpose.
                </p>
              </div>

              {/* Rating badge */}
              <div className="mt-8 flex items-center gap-4 flex-wrap">
                <div className="glass-card px-5 py-3 flex items-center gap-3">
                  <div className="flex">
                    {[1, 2, 3, 4].map((i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-current"
                        style={{ color: "#F59E0B" }}
                      />
                    ))}
                    <Star
                      className="w-4 h-4"
                      style={{ color: "#F59E0B", opacity: 0.4 }}
                    />
                  </div>
                  <div>
                    <span className="font-semibold text-foreground">4.3</span>
                    <span className="text-muted-foreground text-sm ml-1">
                      (863 reviews on Google)
                    </span>
                  </div>
                </div>
              </div>

              {/* Address */}
              <div className="mt-6 flex items-start gap-3 text-muted-foreground body-sm">
                <MapPin
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: "#2DD4BF" }}
                />
                <address className="not-italic leading-snug">
                  5RMJ+6PQ Udhna Darwaja, Ring Rd, beside Passport Office,
                  <br />
                  Udhana Darwaja, Aman Nagar, Surat, Gujarat 395002
                </address>
              </div>
              <div className="mt-3 flex items-center gap-3 text-muted-foreground body-sm">
                <Clock
                  className="w-4 h-4 shrink-0"
                  style={{ color: "#2DD4BF" }}
                />
                <span>Open 24 hours · Private Hospital</span>
              </div>
              <div className="mt-3 flex items-center gap-3 text-muted-foreground body-sm">
                <Phone
                  className="w-4 h-4 shrink-0"
                  style={{ color: "#2DD4BF" }}
                />
                <a
                  href="tel:+912614567890"
                  className="hover:text-foreground transition-smooth"
                  data-ocid="about-phone-link"
                >
                  +91 261 456 7890
                </a>
              </div>
            </div>

            {/* Image Column */}
            <RevealSection delay={0.15}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
                <img
                  src="/assets/reception.jpg"
                  alt="Apple Maitreya Hospital Reception"
                  className="w-full h-[420px] object-cover transition-smooth group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 rounded-2xl pointer-events-none"
                  style={{
                    border: "1px solid rgba(45,212,191,0.2)",
                    boxShadow: "inset 0 0 40px rgba(45,212,191,0.05)",
                  }}
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-24"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(13,15,14,0.8) 0%, transparent 100%)",
                  }}
                />
                <p className="absolute bottom-4 left-4 text-sm font-body text-muted-foreground">
                  Our modern reception — your first step to healing
                </p>
              </div>
            </RevealSection>
          </div>
        </RevealSection>
      </section>

      {/* Divider */}
      <div className="divider-teal mx-auto max-w-4xl" />

      {/* 3. MISSION & VISION */}
      <section
        className="section-pad max-w-6xl mx-auto"
        data-ocid="about-mission-vision"
      >
        <RevealSection>
          <div className="text-center mb-12">
            <p
              className="text-sm font-body tracking-[0.18em] uppercase mb-3"
              style={{ color: "#2DD4BF" }}
            >
              Our Purpose
            </p>
            <h2 className="heading-lg text-foreground">
              Guided by{" "}
              <span className="text-gradient-teal">Mission &amp; Vision</span>
            </h2>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            {
              icon: <Heart className="w-7 h-7" style={{ color: "#2DD4BF" }} />,
              label: "Our Mission",
              title: "Healing with Compassion",
              text: "To deliver compassionate, high-quality healthcare that transforms lives and builds trust in our community. Every patient deserves dignity, expertise, and a pathway to recovery.",
              accent: "#2DD4BF",
              delay: 0,
            },
            {
              icon: <Eye className="w-7 h-7" style={{ color: "#F59E0B" }} />,
              label: "Our Vision",
              title: "Surat's Most Trusted Hospital",
              text: "To be Surat's most trusted multi-speciality hospital, setting new standards in patient care, medical innovation, and healing. We aim to be the first choice for every family.",
              accent: "#F59E0B",
              delay: 0.12,
            },
          ].map((card) => (
            <RevealSection key={card.label} delay={card.delay}>
              <div className="glass-card glass-card-hover float-card p-8 h-full">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{
                    background: `rgba(${card.accent === "#2DD4BF" ? "45,212,191" : "245,158,11"},0.12)`,
                  }}
                >
                  {card.icon}
                </div>
                <p
                  className="text-xs tracking-[0.15em] uppercase font-semibold mb-2"
                  style={{ color: card.accent }}
                >
                  {card.label}
                </p>
                <h3 className="heading-md text-foreground mb-4">
                  {card.title}
                </h3>
                <p className="text-muted-foreground body-md leading-relaxed">
                  {card.text}
                </p>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* 4. FACILITY SHOWCASE */}
      <section
        className="section-pad"
        style={{ background: "rgba(255,255,255,0.015)" }}
        data-ocid="about-facility"
      >
        <div className="max-w-6xl mx-auto">
          <RevealSection>
            <div className="text-center mb-12">
              <p
                className="text-sm font-body tracking-[0.18em] uppercase mb-3"
                style={{ color: "#2DD4BF" }}
              >
                Our Facilities
              </p>
              <h2 className="heading-lg text-foreground">
                State-of-the-Art{" "}
                <span className="text-gradient-teal">Infrastructure</span>
              </h2>
              <p className="text-muted-foreground body-md mt-3 max-w-xl mx-auto">
                Every department is designed for patient comfort, clinical
                efficiency, and healing.
              </p>
            </div>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {facilityImages.map((img, i) => (
              <RevealSection key={img.label} delay={i * 0.08}>
                <div className="relative rounded-xl overflow-hidden group cursor-pointer aspect-[4/3]">
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover transition-smooth group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-smooth"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(13,45,42,0.9) 0%, rgba(13,15,14,0.3) 60%, transparent 100%)",
                    }}
                  >
                    <div className="w-full px-4 pb-4 flex items-center gap-2">
                      <span
                        className="text-sm font-semibold tracking-wide"
                        style={{ color: "#2DD4BF" }}
                      >
                        {img.label}
                      </span>
                    </div>
                  </div>
                  {/* Teal border on hover */}
                  <div
                    className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-smooth"
                    style={{ border: "1.5px solid rgba(45,212,191,0.4)" }}
                  />
                </div>
              </RevealSection>
            ))}
          </div>

          {/* Gallery CTA */}
          <RevealSection delay={0.3}>
            <div className="flex justify-center mt-10">
              <Link to="/gallery" data-ocid="about-gallery-cta">
                <Button
                  className="btn-glow glow-teal-hover rounded-full px-8 py-5 text-base font-semibold transition-premium"
                  style={{
                    background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                    color: "#0D0F0E",
                  }}
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  View Full Gallery
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 5. ROOM CHARGES TABLE */}
      <section
        className="section-pad max-w-6xl mx-auto"
        data-ocid="about-tariff"
      >
        <RevealSection>
          <div className="text-center mb-12">
            <p
              className="text-sm font-body tracking-[0.18em] uppercase mb-3"
              style={{ color: "#F59E0B" }}
            >
              Transparent Pricing
            </p>
            <h2 className="heading-lg text-foreground">
              Room Tariff &amp;{" "}
              <span className="text-gradient-gold">Deposit Structure</span>
            </h2>
          </div>
        </RevealSection>

        <div className="grid md:grid-cols-[1fr_300px] gap-10 items-start">
          {/* Table */}
          <RevealSection>
            <div className="glass-card overflow-hidden">
              {/* Table Header */}
              <div
                className="grid grid-cols-3 px-6 py-4"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(45,212,191,0.15), rgba(13,148,136,0.1))",
                  borderBottom: "1px solid rgba(45,212,191,0.2)",
                }}
              >
                <span
                  className="text-xs tracking-[0.12em] uppercase font-semibold"
                  style={{ color: "#2DD4BF" }}
                >
                  Room Type
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase font-semibold text-center"
                  style={{ color: "#2DD4BF" }}
                >
                  Daily Rate
                </span>
                <span
                  className="text-xs tracking-[0.12em] uppercase font-semibold text-right"
                  style={{ color: "#2DD4BF" }}
                >
                  Deposit
                </span>
              </div>

              {/* Table Rows */}
              {roomRates.map((row, i) => (
                <motion.div
                  key={row.type}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="grid grid-cols-3 px-6 py-3.5 items-center transition-smooth hover:bg-white/5"
                  style={{
                    borderBottom:
                      i < roomRates.length - 1
                        ? "1px solid rgba(255,255,255,0.05)"
                        : "none",
                    background:
                      i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                  }}
                  data-ocid={`tariff-row-${i}`}
                >
                  <div className="flex items-center gap-2">
                    {row.category === "icu" && (
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "#F59E0B" }}
                      />
                    )}
                    {row.category === "special" && (
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "#2DD4BF" }}
                      />
                    )}
                    {row.category === "general" && (
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ background: "rgba(255,255,255,0.3)" }}
                      />
                    )}
                    <span className="text-foreground text-sm font-medium">
                      {row.type}
                    </span>
                  </div>
                  <span
                    className="text-center text-sm font-semibold"
                    style={{ color: "#2DD4BF" }}
                  >
                    {row.rate}
                  </span>
                  <span className="text-right text-sm text-muted-foreground">
                    {row.deposit}
                  </span>
                </motion.div>
              ))}

              {/* Legend */}
              <div
                className="px-6 py-3 flex items-center gap-5 text-xs text-muted-foreground flex-wrap"
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.05)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "rgba(255,255,255,0.3)" }}
                  />
                  General
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#2DD4BF" }}
                  />
                  Special
                </span>
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: "#F59E0B" }}
                  />
                  ICU / Critical Care
                </span>
              </div>
            </div>

            {/* Note */}
            <p className="mt-4 text-xs text-muted-foreground flex items-start gap-2">
              <span style={{ color: "#F59E0B" }}>*</span>
              All charges are subject to change. Deposit is adjustable against
              the final bill. Prices shown are inclusive of room facilities
              only; medical charges are billed separately.
            </p>
          </RevealSection>

          {/* Side image */}
          <RevealSection delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/billing-notice.jpg"
                alt="Apple Maitreya Hospital billing information"
                className="w-full object-cover"
                style={{ maxHeight: "480px" }}
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent 50%, rgba(13,15,14,0.85) 100%)",
                }}
              />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs text-muted-foreground leading-snug">
                  Transparent billing is central to the trust we build with
                  every patient and family.
                </p>
              </div>
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none"
                style={{ border: "1px solid rgba(245,158,11,0.2)" }}
              />
            </div>
          </RevealSection>
        </div>
      </section>

      {/* 6. ACHIEVEMENTS STRIP */}
      <section
        className="py-16 px-4"
        style={{
          background:
            "linear-gradient(135deg, rgba(45,212,191,0.06) 0%, rgba(13,148,136,0.04) 50%, rgba(245,158,11,0.04) 100%)",
          borderTop: "1px solid rgba(45,212,191,0.1)",
          borderBottom: "1px solid rgba(45,212,191,0.1)",
        }}
        data-ocid="about-stats"
      >
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <RevealSection key={stat.label} delay={i * 0.1}>
                <div className="text-center group">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-smooth group-hover:scale-110"
                    style={{
                      background: "rgba(45,212,191,0.1)",
                      color: "#2DD4BF",
                    }}
                  >
                    {stat.icon}
                  </div>
                  <div
                    className="text-3xl md:text-4xl font-bold mb-1"
                    style={{
                      fontFamily: "var(--font-display), serif",
                      color: "#2DD4BF",
                    }}
                  >
                    {stat.label === "Google Reviews" ? (
                      <AnimatedCounter target={863} />
                    ) : stat.label === "Specialist Doctors" ? (
                      <>
                        <AnimatedCounter target={50} />+
                      </>
                    ) : stat.label === "Years Serving Surat" ? (
                      <>
                        <AnimatedCounter target={15} />+
                      </>
                    ) : (
                      <>
                        <AnimatedCounter target={10000} />
                        {"+"}
                      </>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground font-body">
                    {stat.label}
                  </p>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer Strip */}
      <section className="section-pad-sm max-w-4xl mx-auto text-center px-6">
        <RevealSection>
          <h3 className="heading-md text-foreground mb-4">
            Ready to experience{" "}
            <span className="text-gradient-teal">world-class care?</span>
          </h3>
          <p className="text-muted-foreground body-md mb-8 max-w-xl mx-auto">
            Book an appointment today and let our specialists guide your journey
            to better health.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/book" data-ocid="about-book-cta">
              <Button
                className="btn-glow glow-teal-hover rounded-full px-8 py-5 text-base font-semibold transition-premium"
                style={{
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E",
                }}
              >
                Book an Appointment
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
            <Link to="/contact" data-ocid="about-contact-cta">
              <Button
                variant="outline"
                className="rounded-full px-8 py-5 text-base font-semibold transition-smooth"
                style={{
                  borderColor: "rgba(45,212,191,0.3)",
                  color: "#2DD4BF",
                }}
              >
                Get Directions
                <MapPin className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </RevealSection>
      </section>
    </div>
  );
}
