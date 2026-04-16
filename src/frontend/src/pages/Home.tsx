import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  Baby,
  Brain,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Phone,
  Scissors,
  Shield,
  Siren,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FaInstagram } from "react-icons/fa";

// ─── Static Data ──────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Patients Served",
    value: 10000,
    suffix: "+",
    icon: Users,
    static: false,
  },
  {
    label: "Patient Reviews",
    value: 863,
    suffix: "+",
    icon: Star,
    static: false,
  },
  {
    label: "Specialist Doctors",
    value: 50,
    suffix: "+",
    icon: Shield,
    static: false,
  },
  {
    label: "Emergency Care",
    value: 0,
    suffix: "24/7",
    icon: Zap,
    static: true,
  },
];

const SERVICES = [
  {
    icon: Activity,
    title: "ICU & Critical Care",
    desc: "Advanced multi-parameter monitoring, ventilator support & round-the-clock critical care specialists.",
  },
  {
    icon: Scissors,
    title: "Surgery & Trauma",
    desc: "State-of-the-art modular operation theatres for emergency and elective surgical procedures.",
  },
  {
    icon: Brain,
    title: "Neurosurgery",
    desc: "Expert neurosurgeons for brain, spine, and peripheral nerve surgeries with precision imaging.",
  },
  {
    icon: Baby,
    title: "Pediatrics & NICU",
    desc: "Dedicated neonatal intensive care unit with expert pediatric team for newborn emergencies.",
  },
  {
    icon: Scissors,
    title: "Plastic Surgery",
    desc: "Reconstructive and cosmetic surgery by skilled plastic surgeons using latest techniques.",
  },
  {
    icon: Heart,
    title: "Nephrology & Dialysis",
    desc: "Comprehensive kidney care with state-of-the-art dialysis facility available 7 days a week.",
  },
  {
    icon: Shield,
    title: "Oncology & Chemo",
    desc: "Multidisciplinary cancer care including chemotherapy, targeted therapy, and supportive oncology.",
  },
  {
    icon: Siren,
    title: "Emergency Care",
    desc: "24/7 emergency department with rapid response trauma team and advanced life support.",
  },
];

const WHY_CHOOSE = [
  {
    icon: Siren,
    title: "24/7 Emergency Care",
    desc: "Our emergency department never closes. Rapid response trauma team available around the clock for any medical crisis.",
    accent: "#EF4444",
  },
  {
    icon: Users,
    title: "Expert Specialists",
    desc: "50+ highly experienced specialists across 15+ departments, ensuring you receive the best-in-class treatment.",
    accent: "#2DD4BF",
  },
  {
    icon: Activity,
    title: "State-of-the-Art ICU",
    desc: "Fully equipped multi-specialty ICU with advanced ventilators, monitors, and dedicated critical care physicians.",
    accent: "#F59E0B",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Outstanding care! The doctors and nursing staff at Apple Maitreya Hospital were incredibly attentive. My mother's surgery went perfectly and the ICU team was exceptional. Highly recommend this hospital.",
    location: "Surat, Gujarat",
  },
  {
    name: "Rajesh Patel",
    rating: 5,
    text: "Best hospital in Surat! From admission to discharge, everything was smooth. The neurosurgery team saved my father's life. Clean facilities, modern equipment, and compassionate staff.",
    location: "Surat, Gujarat",
  },
  {
    name: "Meera Desai",
    rating: 4,
    text: "Brought my son to the NICU and the pediatric team was amazing. They explained everything clearly and provided 24/7 care. The hospital truly lives up to its motto of 'Partners in Hope, Health and Happiness'.",
    location: "Navsari, Gujarat",
  },
  {
    name: "Ankit Mehta",
    rating: 5,
    text: "Had an emergency at midnight and the response was immediate. The emergency department team was swift, professional, and caring. The dialysis unit is well-equipped. Very satisfied with the overall experience.",
    location: "Surat, Gujarat",
  },
  {
    name: "Kavitha Joshi",
    rating: 4,
    text: "Great hospital with highly skilled doctors. The oncology department team is compassionate and knowledgeable. The facilities are world-class and the staff makes you feel at home during difficult times.",
    location: "Bharuch, Gujarat",
  },
];

const GALLERY_IMAGES = [
  { src: "/assets/real-hospital-1.jpg", alt: "Apple Maitreya Hospital" },
  { src: "/assets/real-hospital-2.jpg", alt: "Hospital Ward" },
  { src: "/assets/real-hospital-3.jpg", alt: "Hospital Corridor" },
  { src: "/assets/real-hospital-5.jpg", alt: "Hospital Facility" },
  { src: "/assets/real-hospital-6.jpg", alt: "Reception Area" },
  { src: "/assets/real-hospital-7.jpg", alt: "Patient Care" },
  { src: "/assets/hospital-exterior-1.jpg", alt: "Hospital Exterior" },
  { src: "/assets/reception.jpg", alt: "Reception" },
];

const INSTAGRAM_ACCOUNTS = [
  {
    handle: "@applehospital5",
    url: "https://instagram.com/applehospital5",
    desc: "Updates, events & health tips from Apple Maitreya Hospital.",
    ocid: "instagram-follow-1",
  },
  {
    handle: "@applemaitreyahospital",
    url: "https://instagram.com/applemaitreyahospital",
    desc: "Official page of Apple Maitreya Hospital, Surat.",
    ocid: "instagram-follow-2",
  },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [active, target, duration]);
  return count;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  active,
  static: isStatic,
}: {
  label: string;
  value: number;
  suffix: string;
  icon: React.ElementType;
  active: boolean;
  static: boolean;
}) {
  const count = useCountUp(value, active && !isStatic);
  return (
    <div className="glass-card glass-card-hover float-card p-6 text-center flex flex-col items-center gap-3">
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(45,212,191,0.12)",
          border: "1px solid rgba(45,212,191,0.25)",
        }}
      >
        <Icon className="w-5 h-5" style={{ color: "#2DD4BF" }} />
      </div>
      <div
        className="font-display text-4xl font-bold"
        style={{ color: "#F59E0B", fontFamily: "var(--font-display), serif" }}
      >
        {isStatic ? suffix : `${count.toLocaleString()}${suffix}`}
      </div>
      <div className="font-body text-sm text-muted-foreground tracking-wide">
        {label}
      </div>
    </div>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
  inView,
}: {
  icon: React.ElementType;
  title: string;
  desc: string;
  index: number;
  inView: boolean;
}) {
  return (
    <div
      className="glass-card glass-card-hover float-card p-6 flex flex-col gap-4 group cursor-pointer"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease-out ${index * 80}ms, transform 0.6s ease-out ${index * 80}ms`,
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110"
        style={{
          background: "rgba(45,212,191,0.1)",
          border: "1px solid rgba(45,212,191,0.2)",
        }}
      >
        <Icon className="w-5 h-5" style={{ color: "#2DD4BF" }} />
      </div>
      <div>
        <h3
          className="font-display font-semibold text-foreground mb-2 text-lg group-hover:text-teal-DEFAULT transition-colors duration-300"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          {title}
        </h3>
        <p className="font-body text-sm text-muted-foreground leading-relaxed">
          {desc}
        </p>
      </div>
    </div>
  );
}

function TestimonialCarousel() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const go = useCallback(
    (idx: number) =>
      setActive(
        ((idx % TESTIMONIALS.length) + TESTIMONIALS.length) %
          TESTIMONIALS.length,
      ),
    [],
  );

  useEffect(() => {
    timerRef.current = setInterval(
      () => setActive((a) => (a + 1) % TESTIMONIALS.length),
      4000,
    );
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const t = TESTIMONIALS[active];
  return (
    <div
      className="relative max-w-3xl mx-auto"
      data-ocid="testimonials-carousel"
    >
      {/* Main card */}
      <div
        className="glass-card p-8 md:p-10 text-center"
        key={active}
        style={{ animation: "fadeInUp 0.5s ease-out" }}
      >
        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star
              key={`ts-star-${i}`}
              className="w-5 h-5"
              style={{
                color: i < t.rating ? "#F59E0B" : "rgba(255,255,255,0.2)",
                fill: i < t.rating ? "#F59E0B" : "none",
              }}
            />
          ))}
        </div>
        {/* Quote */}
        <blockquote
          className="font-body text-lg text-foreground/90 leading-relaxed mb-6 italic"
          style={{ fontSize: "1.1rem" }}
        >
          "{t.text}"
        </blockquote>
        {/* Author */}
        <div className="flex flex-col items-center gap-1">
          <span className="font-display font-semibold text-foreground">
            {t.name}
          </span>
          <span className="font-body text-sm text-muted-foreground">
            {t.location}
          </span>
        </div>
      </div>

      {/* Nav */}
      <div className="flex items-center justify-center gap-4 mt-6">
        <button
          type="button"
          onClick={() => go(active - 1)}
          onKeyDown={(e) => e.key === "Enter" && go(active - 1)}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:border-teal-DEFAULT/40"
          aria-label="Previous testimonial"
          data-ocid="testimonial-prev"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <div className="flex gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={`dot-${TESTIMONIALS[i].name}`}
              type="button"
              onClick={() => go(i)}
              onKeyDown={(e) => e.key === "Enter" && go(i)}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === active ? "24px" : "8px",
                height: "8px",
                background: i === active ? "#2DD4BF" : "rgba(255,255,255,0.2)",
              }}
              aria-label={`Testimonial ${i + 1}`}
              data-ocid={`testimonial-dot-${i}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(active + 1)}
          onKeyDown={(e) => e.key === "Enter" && go(active + 1)}
          className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:border-teal-DEFAULT/40"
          aria-label="Next testimonial"
          data-ocid="testimonial-next"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Home() {
  // Parallax
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { ref: statsRef, inView: statsInView } = useInView(0.3);
  const { ref: servicesRef, inView: servicesInView } = useInView(0.15);
  const { ref: whyRef, inView: whyInView } = useInView(0.2);
  const { ref: testimonialsRef, inView: testimonialsInView } = useInView(0.2);
  const { ref: instagramRef, inView: instagramInView } = useInView(0.2);
  const { ref: galleryRef, inView: galleryInView } = useInView(0.15);

  const scrollToStats = useCallback(() => {
    document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div style={{ backgroundColor: "#0D0F0E" }}>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ paddingTop: "80px" }}
        data-ocid="hero-section"
      >
        {/* Parallax background */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{
            backgroundImage: "url('/assets/hospital-exterior-1.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: `translateY(${scrollY * 0.35}px) scale(1.15)`,
            filter: "brightness(0.35)",
          }}
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,15,14,0.5) 0%, rgba(13,15,14,0.2) 40%, rgba(13,15,14,0.75) 80%, rgba(13,15,14,1) 100%)",
          }}
        />
        {/* Teal ambient glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(45,212,191,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 gap-6 max-w-5xl mx-auto">
          {/* Logo glow */}
          <div
            className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-teal-DEFAULT/50"
            style={{
              boxShadow:
                "0 0 40px rgba(45,212,191,0.35), 0 0 80px rgba(45,212,191,0.12)",
              animation: "logoPulse 3s ease-in-out infinite",
            }}
          >
            <img
              src="/assets/hospital-logo.jpg"
              alt="Apple Maitreya Hospital Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Rating Badge */}
          <div
            className="glass-card flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body"
            style={{ border: "1px solid rgba(245,158,11,0.3)" }}
          >
            <Star
              className="w-4 h-4"
              style={{ color: "#F59E0B", fill: "#F59E0B" }}
            />
            <span className="font-semibold" style={{ color: "#F59E0B" }}>
              4.3
            </span>
            <span className="text-muted-foreground">· 863 Reviews</span>
            <span className="text-muted-foreground">·</span>
            <span style={{ color: "#2DD4BF" }}>Multi Super Speciality</span>
          </div>

          {/* Main heading */}
          <h1
            className="font-display font-bold leading-none"
            style={{
              fontFamily: "var(--font-display), serif",
              fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
              textShadow: "0 2px 40px rgba(0,0,0,0.6)",
            }}
          >
            <span className="text-gradient-gold">Apple Maitreya</span>{" "}
            <span className="text-gradient-gold">Hospital</span>
          </h1>

          {/* Subheading */}
          <p
            className="font-body text-xl md:text-2xl font-medium"
            style={{ color: "#2DD4BF", letterSpacing: "0.05em" }}
          >
            Partners in Hope, Health and Happiness
          </p>

          {/* Tagline */}
          <p className="font-body text-muted-foreground text-base md:text-lg tracking-widest uppercase">
            Multi Super Speciality Hospital{" "}
            <span style={{ color: "rgba(245,158,11,0.7)" }}>·</span> Open 24/7
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 mt-2"
            data-ocid="hero-ctas"
          >
            <Link to="/book">
              <button
                type="button"
                className="relative px-8 py-4 rounded-full font-body font-semibold text-base overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E",
                  boxShadow:
                    "0 0 25px rgba(45,212,191,0.5), 0 4px 20px rgba(0,0,0,0.4)",
                  transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 45px rgba(45,212,191,0.7), 0 8px 30px rgba(0,0,0,0.5)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 25px rgba(45,212,191,0.5), 0 4px 20px rgba(0,0,0,0.4)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
                data-ocid="hero-book-btn"
              >
                Book Appointment
              </button>
            </Link>
            <Link to="/consultation">
              <button
                type="button"
                className="px-8 py-4 rounded-full font-body font-semibold text-base"
                style={{
                  background: "rgba(245,158,11,0.12)",
                  border: "1.5px solid rgba(245,158,11,0.5)",
                  color: "#F59E0B",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 0 20px rgba(245,158,11,0.2)",
                  transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 35px rgba(245,158,11,0.4)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.background = "rgba(245,158,11,0.18)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0 20px rgba(245,158,11,0.2)";
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.background = "rgba(245,158,11,0.12)";
                }}
                data-ocid="hero-consult-btn"
              >
                Online Consultation
              </button>
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          type="button"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-0 outline-none"
          onClick={scrollToStats}
          onKeyDown={(e) => e.key === "Enter" && scrollToStats()}
          style={{ animation: "bounceDown 2s ease-in-out infinite" }}
          data-ocid="hero-scroll-indicator"
          aria-label="Scroll to content"
        >
          <span className="font-body text-xs text-muted-foreground tracking-widest uppercase">
            Explore
          </span>
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </button>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────── */}
      <section
        id="stats"
        ref={statsRef}
        className="section-pad"
        style={{ background: "rgba(13,15,14,0.98)" }}
        data-ocid="stats-section"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge
              className="font-body text-xs tracking-widest uppercase mb-4"
              style={{
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.25)",
                color: "#2DD4BF",
              }}
            >
              By the Numbers
            </Badge>
            <h2
              className="font-display font-bold text-foreground"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "2.5rem",
              }}
            >
              Trusted by <span className="text-gradient-teal">Thousands</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {STATS.map((s) => (
              <StatCard key={s.label} {...s} active={statsInView} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      <section
        ref={servicesRef}
        className="section-pad"
        style={{
          background:
            "linear-gradient(180deg, rgba(13,15,14,0.98) 0%, rgba(13,20,18,0.99) 100%)",
        }}
        data-ocid="services-section"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-14">
            <Badge
              className="font-body text-xs tracking-widest uppercase mb-4"
              style={{
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.25)",
                color: "#2DD4BF",
              }}
            >
              Our Specialities
            </Badge>
            <h2
              className="font-display font-bold text-foreground mb-4"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "2.5rem",
              }}
            >
              World-Class{" "}
              <span className="text-gradient-teal">Medical Services</span>
            </h2>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">
              Comprehensive healthcare across 15+ specialities with advanced
              technology and compassionate doctors.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICES.map((s, i) => (
              <ServiceCard
                key={s.title}
                {...s}
                index={i}
                inView={servicesInView}
              />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button
                className="font-body font-semibold rounded-full px-8 py-5 transition-all duration-500"
                style={{
                  background: "rgba(45,212,191,0.1)",
                  border: "1.5px solid rgba(45,212,191,0.4)",
                  color: "#2DD4BF",
                  boxShadow: "0 0 20px rgba(45,212,191,0.12)",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "rgba(45,212,191,0.18)";
                  el.style.boxShadow = "0 0 30px rgba(45,212,191,0.3)";
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.background = "rgba(45,212,191,0.1)";
                  el.style.boxShadow = "0 0 20px rgba(45,212,191,0.12)";
                  el.style.transform = "translateY(0)";
                }}
                data-ocid="view-all-services-btn"
              >
                View All Services →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────── */}
      <section
        ref={whyRef}
        className="section-pad"
        style={{ background: "rgba(10,13,12,1)" }}
        data-ocid="why-section"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                opacity: whyInView ? 1 : 0,
                transform: whyInView ? "translateX(0)" : "translateX(-40px)",
                transition: "opacity 0.8s ease-out, transform 0.8s ease-out",
              }}
            >
              <img
                src="/assets/real-hospital-10.jpg"
                alt="Apple Maitreya Hospital Facility"
                className="w-full object-cover"
                style={{ height: "420px" }}
                onError={(e) => {
                  e.currentTarget.src = "/assets/reception.jpg";
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(45,212,191,0.15) 0%, transparent 60%)",
                }}
              />
              {/* Floating badge */}
              <div
                className="absolute bottom-6 left-6 glass-card px-5 py-3 flex items-center gap-3"
                style={{ border: "1px solid rgba(245,158,11,0.3)" }}
              >
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={`why-star-${i}`}
                      className="w-4 h-4"
                      style={{ color: "#F59E0B", fill: "#F59E0B" }}
                    />
                  ))}
                </div>
                <div>
                  <p className="font-display font-bold text-foreground text-sm">
                    4.3 Rating
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    863+ Verified Reviews
                  </p>
                </div>
              </div>
            </div>

            {/* Text */}
            <div
              style={{
                opacity: whyInView ? 1 : 0,
                transform: whyInView ? "translateX(0)" : "translateX(40px)",
                transition:
                  "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s",
              }}
            >
              <Badge
                className="font-body text-xs tracking-widest uppercase mb-4"
                style={{
                  background: "rgba(245,158,11,0.1)",
                  border: "1px solid rgba(245,158,11,0.3)",
                  color: "#F59E0B",
                }}
              >
                Why Choose Us
              </Badge>
              <h2
                className="font-display font-bold text-foreground mb-4"
                style={{
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.25rem",
                }}
              >
                Excellence in{" "}
                <span className="text-gradient-gold">Every Detail</span>
              </h2>
              <p className="font-body text-muted-foreground mb-8 leading-relaxed">
                Apple Maitreya Hospital is committed to delivering the highest
                standard of medical care with compassion, precision, and
                cutting-edge technology.
              </p>
              <div className="flex flex-col gap-5">
                {WHY_CHOOSE.map((item, i) => (
                  <div
                    key={item.title}
                    className="flex gap-4 group"
                    style={{
                      opacity: whyInView ? 1 : 0,
                      transform: whyInView
                        ? "translateY(0)"
                        : "translateY(20px)",
                      transition: `opacity 0.6s ease-out ${0.3 + i * 0.12}s, transform 0.6s ease-out ${0.3 + i * 0.12}s`,
                    }}
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `${item.accent}18`,
                        border: `1px solid ${item.accent}35`,
                      }}
                    >
                      <item.icon
                        className="w-5 h-5"
                        style={{ color: item.accent }}
                      />
                    </div>
                    <div>
                      <h3
                        className="font-display font-semibold text-foreground mb-1"
                        style={{ fontFamily: "var(--font-display), serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="font-body text-sm text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ──────────────────────────────────────────────── */}
      <section
        ref={galleryRef}
        className="section-pad"
        style={{ background: "rgba(13,15,14,0.98)" }}
        data-ocid="gallery-section"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <Badge
              className="font-body text-xs tracking-widest uppercase mb-4"
              style={{
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.25)",
                color: "#2DD4BF",
              }}
            >
              Photo Gallery
            </Badge>
            <h2
              className="font-display font-bold text-foreground"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "2.5rem",
              }}
            >
              Inside Our{" "}
              <span className="text-gradient-teal">World-Class Facility</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {GALLERY_IMAGES.map((img, i) => (
              <button
                key={img.src}
                type="button"
                className="relative rounded-2xl overflow-hidden group cursor-pointer p-0 border-0 bg-transparent"
                style={{
                  aspectRatio: "1",
                  opacity: galleryInView ? 1 : 0,
                  transform: galleryInView ? "scale(1)" : "scale(0.95)",
                  transition: `opacity 0.6s ease-out ${i * 60}ms, transform 0.6s ease-out ${i * 60}ms`,
                }}
                onClick={() => window.open(img.src, "_blank")}
                aria-label={`View ${img.alt}`}
                data-ocid={`gallery-img-${i}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.src = "/assets/hospital-exterior-1.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-body">
                    View
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery">
              <Button
                variant="ghost"
                className="font-body text-muted-foreground hover:text-foreground"
                data-ocid="view-gallery-btn"
              >
                View Full Gallery →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────────────────── */}
      <section
        ref={testimonialsRef}
        className="section-pad"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,13,12,1) 0%, rgba(13,20,18,1) 100%)",
        }}
        data-ocid="testimonials-section"
      >
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <Badge
              className="font-body text-xs tracking-widest uppercase mb-4"
              style={{
                background: "rgba(245,158,11,0.1)",
                border: "1px solid rgba(245,158,11,0.3)",
                color: "#F59E0B",
              }}
            >
              Patient Stories
            </Badge>
            <h2
              className="font-display font-bold text-foreground mb-3"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "2.5rem",
              }}
            >
              What Our <span className="text-gradient-gold">Patients Say</span>
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={`avg-star-${i}`}
                    className="w-5 h-5"
                    style={{
                      color: i < 4 ? "#F59E0B" : "rgba(245,158,11,0.4)",
                      fill: i < 4 ? "#F59E0B" : "none",
                    }}
                  />
                ))}
              </div>
              <span
                className="font-display font-bold text-2xl"
                style={{
                  color: "#F59E0B",
                  fontFamily: "var(--font-display), serif",
                }}
              >
                4.3
              </span>
              <span className="font-body text-muted-foreground">
                average rating · 863 reviews
              </span>
            </div>
          </div>
          <div
            style={{
              opacity: testimonialsInView ? 1 : 0,
              transform: testimonialsInView
                ? "translateY(0)"
                : "translateY(30px)",
              transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
            }}
          >
            <TestimonialCarousel />
          </div>
          <div className="text-center mt-8">
            <Link to="/reviews">
              <Button
                variant="ghost"
                className="font-body text-muted-foreground hover:text-foreground"
                data-ocid="view-reviews-btn"
              >
                Read All Reviews →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM ──────────────────────────────────────────────────── */}
      <section
        ref={instagramRef}
        className="section-pad"
        style={{ background: "rgba(13,15,14,0.98)" }}
        data-ocid="instagram-section"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge
              className="font-body text-xs tracking-widest uppercase mb-4"
              style={{
                background: "rgba(168,85,247,0.12)",
                border: "1px solid rgba(168,85,247,0.3)",
                color: "#a855f7",
              }}
            >
              Social Media
            </Badge>
            <h2
              className="font-display font-bold text-foreground"
              style={{
                fontFamily: "var(--font-display), serif",
                fontSize: "2.5rem",
              }}
            >
              Follow Us on{" "}
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #f9a8d4 0%, #a855f7 50%, #fb923c 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Instagram
              </span>
            </h2>
            <p className="font-body text-muted-foreground mt-3">
              Stay updated with our latest news, health tips, and hospital
              updates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSTAGRAM_ACCOUNTS.map((acc, i) => (
              <div
                key={acc.handle}
                className="glass-card float-card p-6 flex flex-col gap-4"
                style={{
                  border: "1px solid rgba(168,85,247,0.2)",
                  opacity: instagramInView ? 1 : 0,
                  transform: instagramInView
                    ? "translateY(0)"
                    : "translateY(30px)",
                  transition: `opacity 0.6s ease-out ${i * 0.15}s, transform 0.6s ease-out ${i * 0.15}s`,
                }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #f9a8d4, #a855f7, #fb923c)",
                    }}
                  >
                    <FaInstagram className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p
                      className="font-display font-semibold text-lg text-foreground"
                      style={{ fontFamily: "var(--font-display), serif" }}
                    >
                      {acc.handle}
                    </p>
                    <p className="font-body text-xs text-muted-foreground">
                      Apple Maitreya Hospital
                    </p>
                  </div>
                </div>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {acc.desc}
                </p>
                <a
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 rounded-full font-body font-semibold text-sm transition-all duration-500"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(249,168,212,0.15), rgba(168,85,247,0.15), rgba(251,146,60,0.15))",
                    border: "1.5px solid rgba(168,85,247,0.35)",
                    color: "#c084fc",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(135deg, rgba(249,168,212,0.25), rgba(168,85,247,0.25), rgba(251,146,60,0.25))";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background =
                      "linear-gradient(135deg, rgba(249,168,212,0.15), rgba(168,85,247,0.15), rgba(251,146,60,0.15))";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                  data-ocid={acc.ocid}
                >
                  <FaInstagram className="w-4 h-4" />
                  Follow {acc.handle}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT STRIP ──────────────────────────────────────────────── */}
      <section
        className="section-pad-sm"
        style={{
          background:
            "linear-gradient(135deg, rgba(13,20,18,1) 0%, rgba(10,15,13,1) 100%)",
          borderTop: "1px solid rgba(45,212,191,0.12)",
          borderBottom: "1px solid rgba(45,212,191,0.12)",
        }}
        data-ocid="contact-strip"
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Address */}
            <div className="flex gap-3 items-start">
              <MapPin
                className="w-5 h-5 mt-0.5 shrink-0"
                style={{ color: "#2DD4BF" }}
              />
              <div>
                <p
                  className="font-display font-semibold text-foreground text-sm mb-1"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  Our Location
                </p>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  5RMJ+6PQ, Udhna Darwaja, Ring Rd, beside Passport Office, Aman
                  Nagar, Surat, Gujarat 395002
                </p>
                <a
                  href="https://maps.google.com/?q=Apple+Maitreya+Hospital+Udhna+Darwaja+Surat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-body text-xs mt-2 transition-colors duration-300"
                  style={{ color: "#2DD4BF" }}
                  data-ocid="get-directions-btn"
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Emergency number */}
            <div className="flex flex-col items-center text-center">
              <div
                className="glass-card px-6 py-4 rounded-2xl flex flex-col items-center gap-1"
                style={{
                  border: "1px solid rgba(239,68,68,0.35)",
                  boxShadow: "0 0 25px rgba(239,68,68,0.12)",
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <AlertCircle
                    className="w-4 h-4"
                    style={{ color: "#EF4444" }}
                  />
                  <span className="font-body text-xs text-muted-foreground uppercase tracking-widest">
                    Emergency
                  </span>
                </div>
                <a
                  href="tel:+919727700600"
                  className="font-display font-bold text-2xl hover:opacity-80 transition-opacity duration-300"
                  style={{
                    color: "#EF4444",
                    fontFamily: "var(--font-display), serif",
                    textShadow: "0 0 20px rgba(239,68,68,0.3)",
                  }}
                  data-ocid="emergency-phone-btn"
                >
                  +91 9727 700 600
                </a>
                <span className="font-body text-xs text-muted-foreground">
                  Available 24/7
                </span>
              </div>
            </div>

            {/* Phone numbers */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 shrink-0"
                  style={{ color: "#2DD4BF" }}
                />
                <a
                  href="tel:+919727700600"
                  className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  data-ocid="phone-main-btn"
                >
                  +91 9727 700 600
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone
                  className="w-4 h-4 shrink-0"
                  style={{ color: "#2DD4BF" }}
                />
                <a
                  href="tel:+912612521000"
                  className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                  data-ocid="phone-secondary-btn"
                >
                  +91 261 252 1000
                </a>
              </div>
              <Link to="/contact" className="mt-1">
                <Button
                  className="font-body text-sm rounded-full px-5 font-semibold"
                  style={{
                    background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                    color: "#0D0F0E",
                  }}
                  data-ocid="contact-us-btn"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Keyframe animations ─────────────────────────────────────────── */}
      <style>{`
        @keyframes logoPulse {
          0%, 100% { box-shadow: 0 0 40px rgba(45,212,191,0.35), 0 0 80px rgba(45,212,191,0.12); }
          50% { box-shadow: 0 0 60px rgba(45,212,191,0.55), 0 0 100px rgba(45,212,191,0.2); }
        }
        @keyframes bounceDown {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(8px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
