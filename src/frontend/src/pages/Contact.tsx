import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertTriangle,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { type Variants, motion } from "motion/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

// ─── Types ────────────────────────────────────────────────────────────────────
interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  message: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const PHONES = [
  {
    label: "Primary",
    number: "+91-261-6696000",
    href: "tel:+912616696000",
    emergency: false,
  },
  {
    label: "Direct Line",
    number: "+91-261-6696096",
    href: "tel:+912616696096",
    emergency: false,
  },
  {
    label: "Direct Line",
    number: "+91-261-6696097",
    href: "tel:+912616696097",
    emergency: false,
  },
  {
    label: "Emergency",
    number: "+91 9727 700 600",
    href: "tel:+919727700600",
    emergency: true,
  },
];

const DEPARTMENTS = [
  "General Medicine",
  "Cardiology",
  "Orthopaedics",
  "Neurology",
  "Gynaecology & Obstetrics",
  "Paediatrics",
  "Emergency & Trauma",
  "Oncology",
];

const FADE_UP: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

/** Return per-item animation props with a manual delay based on index */
function fadeUpItem(i: number) {
  return {
    variants: FADE_UP,
    initial: "hidden" as const,
    whileInView: "show" as const,
    viewport: { once: true },
    transition: { delay: i * 0.1 },
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function PhoneCard({
  label,
  number,
  href,
  emergency,
  index,
}: {
  label: string;
  number: string;
  href: string;
  emergency: boolean;
  index: number;
}) {
  return (
    <motion.div
      {...fadeUpItem(index)}
      className={`flex items-center justify-between gap-4 rounded-2xl px-4 py-3 glass-card glass-card-hover float-card ${
        emergency
          ? "border border-amber-500/40 bg-gradient-to-r from-red-900/20 to-amber-900/20"
          : ""
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
            emergency
              ? "bg-amber-500/20 text-amber-400"
              : "bg-teal-500/10 text-teal-400"
          }`}
        >
          <Phone size={16} />
        </div>
        <div className="min-w-0">
          <p
            className={`text-xs font-semibold uppercase tracking-widest mb-0.5 ${
              emergency ? "text-amber-400" : "text-teal-400"
            }`}
          >
            {label}
          </p>
          <p className="text-foreground font-body font-semibold text-sm truncate">
            {number}
          </p>
        </div>
      </div>
      <a
        href={href}
        data-ocid={`phone-call-${index}`}
        className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-smooth ${
          emergency
            ? "bg-amber-500 text-black hover:bg-amber-400 glow-gold"
            : "bg-teal-500/15 text-teal-300 border border-teal-500/30 hover:bg-teal-500/25 hover:border-teal-400/50"
        }`}
      >
        <Phone size={12} />
        Call
      </a>
    </motion.div>
  );
}

function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>();

  async function onSubmit(_data: ContactFormValues) {
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Message sent successfully!", {
      description: "Our team will reach out within 24 hours.",
    });
    reset();
  }

  return (
    <motion.form
      {...fadeUpItem(2)}
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card p-8 flex flex-col gap-5"
      data-ocid="contact-form"
    >
      <div>
        <h2 className="heading-lg text-foreground mb-1">Send a Message</h2>
        <p className="text-muted-foreground text-sm">
          We'll get back to you within 24 hours.
        </p>
      </div>

      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="fullName"
          className="text-foreground/80 text-sm font-semibold"
        >
          Full Name <span className="text-amber-400">*</span>
        </Label>
        <Input
          id="fullName"
          placeholder="Dr. John Doe"
          data-ocid="input-fullname"
          className={`bg-white/5 border-white/10 focus:border-teal-500/60 text-foreground placeholder:text-muted-foreground/50 rounded-xl ${
            errors.fullName ? "border-red-400/60" : ""
          }`}
          {...register("fullName", { required: "Full name is required" })}
        />
        {errors.fullName && (
          <p className="text-red-400 text-xs">{errors.fullName.message}</p>
        )}
      </div>

      {/* Email + Phone row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="email"
            className="text-foreground/80 text-sm font-semibold"
          >
            Email <span className="text-amber-400">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            data-ocid="input-email"
            className={`bg-white/5 border-white/10 focus:border-teal-500/60 text-foreground placeholder:text-muted-foreground/50 rounded-xl ${
              errors.email ? "border-red-400/60" : ""
            }`}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
          />
          {errors.email && (
            <p className="text-red-400 text-xs">{errors.email.message}</p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label
            htmlFor="phone"
            className="text-foreground/80 text-sm font-semibold"
          >
            Phone <span className="text-amber-400">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            data-ocid="input-phone"
            className={`bg-white/5 border-white/10 focus:border-teal-500/60 text-foreground placeholder:text-muted-foreground/50 rounded-xl ${
              errors.phone ? "border-red-400/60" : ""
            }`}
            {...register("phone", {
              required: "Phone is required",
              pattern: { value: /^[+\d\s-]{7,15}$/, message: "Invalid phone" },
            })}
          />
          {errors.phone && (
            <p className="text-red-400 text-xs">{errors.phone.message}</p>
          )}
        </div>
      </div>

      {/* Department */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="department"
          className="text-foreground/80 text-sm font-semibold"
        >
          Department <span className="text-amber-400">*</span>
        </Label>
        <div className="relative">
          <select
            id="department"
            data-ocid="select-department"
            className={`w-full appearance-none bg-white/5 border border-white/10 focus:border-teal-500/60 text-foreground rounded-xl px-3 py-2.5 pr-10 text-sm outline-none transition-smooth cursor-pointer ${
              errors.department ? "border-red-400/60" : ""
            }`}
            {...register("department", {
              required: "Please select a department",
            })}
            defaultValue=""
          >
            <option
              value=""
              disabled
              className="bg-[#1a1c1b] text-muted-foreground"
            >
              Select a department
            </option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d} className="bg-[#1a1c1b]">
                {d}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
        </div>
        {errors.department && (
          <p className="text-red-400 text-xs">{errors.department.message}</p>
        )}
      </div>

      {/* Message */}
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="message"
          className="text-foreground/80 text-sm font-semibold"
        >
          Message <span className="text-amber-400">*</span>
        </Label>
        <Textarea
          id="message"
          rows={4}
          placeholder="Describe your concern or query..."
          data-ocid="input-message"
          className={`bg-white/5 border-white/10 focus:border-teal-500/60 text-foreground placeholder:text-muted-foreground/50 rounded-xl resize-none ${
            errors.message ? "border-red-400/60" : ""
          }`}
          {...register("message", { required: "Please enter your message" })}
        />
        {errors.message && (
          <p className="text-red-400 text-xs">{errors.message.message}</p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        data-ocid="btn-send-message"
        className="w-full btn-glow bg-teal-500 hover:bg-teal-400 text-black font-bold py-3 rounded-xl text-base transition-smooth"
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            Sending…
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Send size={16} />
            Send Message
          </span>
        )}
      </Button>
    </motion.form>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Contact() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#0d0f0e]">
      {/* ── 1. HERO ─────────────────────────────────────────────────────── */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        {!imgError ? (
          <img
            src="/assets/hospital-exterior-2.jpg"
            alt="Apple Maitreya Hospital"
            className="absolute inset-0 w-full h-full object-cover object-center"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/40 to-slate-900" />
        )}
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f0e] via-[#0d0f0e]/70 to-transparent" />
        {/* Decorative grain */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto w-full px-6 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-2">
              Apple Maitreya Hospital
            </p>
            <h1 className="heading-hero text-foreground">
              Contact <span className="text-gradient-teal">Us</span>
            </h1>
            <p className="text-muted-foreground mt-2 text-lg font-body">
              We're here{" "}
              <span className="text-teal-400 font-semibold">24/7</span> for your
              health needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── 2. CONTACT GRID ─────────────────────────────────────────────── */}
      <section className="section-pad max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT — Contact Info */}
          <div className="flex flex-col gap-6">
            {/* Hospital identity card */}
            <motion.div
              {...fadeUpItem(0)}
              className="glass-card p-6 flex items-start gap-5"
            >
              <img
                src="/assets/hospital-logo.jpg"
                alt="Apple Maitreya Hospital Logo"
                className="w-16 h-16 rounded-full object-cover border-2 border-teal-500/40 shrink-0"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    "/assets/generated/hospital-logo.png";
                }}
              />
              <div>
                <h2 className="heading-md text-foreground leading-snug">
                  Apple Maitreya Hospital
                </h2>
                <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mt-1">
                  Private Hospital · Open 24 Hours
                </p>
                <div className="flex items-center gap-1 mt-2">
                  {["s1", "s2", "s3", "s4", "s5"].map((key, i) => (
                    <span
                      key={key}
                      className={`text-sm ${i < 4 ? "text-amber-400" : "text-muted-foreground"}`}
                    >
                      ★
                    </span>
                  ))}
                  <span className="text-muted-foreground text-xs ml-1">
                    4.3 · 863 reviews
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Address */}
            <motion.div
              {...fadeUpItem(1)}
              className="glass-card glass-card-hover float-card p-5 flex items-start gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center shrink-0 mt-0.5">
                <MapPin size={18} className="text-teal-400" />
              </div>
              <div>
                <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-1">
                  Address
                </p>
                <p className="text-foreground font-body text-sm leading-relaxed">
                  5RMJ+6PQ Udhna Darwaja, Ring Rd,
                  <br />
                  beside Passport Office, Udhana Darwaja,
                  <br />
                  Aman Nagar, Surat, Gujarat 395002
                </p>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div
              {...fadeUpItem(1)}
              className="glass-card glass-card-hover float-card p-5 flex items-center gap-4"
            >
              <div className="w-10 h-10 rounded-full bg-teal-500/10 flex items-center justify-center shrink-0">
                <Clock size={18} className="text-teal-400" />
              </div>
              <div>
                <p className="text-teal-400 text-xs font-semibold uppercase tracking-widest mb-1">
                  Working Hours
                </p>
                <p className="text-foreground font-semibold text-sm">
                  Open 24 Hours,{" "}
                  <span className="text-teal-300">7 Days a Week</span>
                </p>
              </div>
            </motion.div>

            {/* Phone cards */}
            <div className="flex flex-col gap-3">
              <p className="text-muted-foreground text-xs font-semibold uppercase tracking-widest px-1">
                Phone Numbers
              </p>
              {PHONES.map((p, i) => (
                <PhoneCard key={p.href} {...p} index={i + 2} />
              ))}
            </div>

            {/* Social */}
            <motion.div {...fadeUpItem(6)} className="glass-card p-5">
              <p className="text-muted-foreground text-xs font-semibold uppercase tracking-widest mb-4">
                Follow Us
              </p>
              <div className="flex flex-col gap-3">
                {[
                  {
                    handle: "@applehospital5",
                    url: "https://instagram.com/applehospital5",
                  },
                  {
                    handle: "@applemaitreyahospital",
                    url: "https://instagram.com/applemaitreyahospital",
                  },
                ].map((ig) => (
                  <a
                    key={ig.handle}
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ocid={`instagram-${ig.handle.replace("@", "")}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-500/20 group-hover:border-pink-400/40 transition-smooth">
                      <Instagram size={16} className="text-pink-400" />
                    </div>
                    <span className="text-foreground/80 text-sm group-hover:text-pink-300 transition-smooth font-body">
                      {ig.handle}
                    </span>
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT — Form */}
          <ContactForm />
        </div>
      </section>

      {/* ── 3. MAP ──────────────────────────────────────────────────────── */}
      <section className="section-pad-sm max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="glass-card overflow-hidden"
        >
          <div className="p-5 flex items-center justify-between border-b border-white/10">
            <div>
              <h2 className="heading-md text-foreground">Find Us on Map</h2>
              <p className="text-muted-foreground text-sm font-body mt-0.5">
                Udhna Darwaja, Ring Road, Surat, Gujarat 395002
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Apple+Maitreya+Hospital+Surat"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="btn-get-directions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-black font-bold text-sm transition-smooth btn-glow shrink-0"
            >
              <Navigation size={14} />
              Get Directions
            </a>
          </div>
          <div className="relative h-[450px]">
            <iframe
              title="Apple Maitreya Hospital Location"
              src="https://maps.google.com/maps?q=Apple+Maitreya+Hospital+Surat+Gujarat+395002&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-ocid="google-map-embed"
            />
          </div>
        </motion.div>
      </section>

      {/* ── 4. EMERGENCY STRIP ──────────────────────────────────────────── */}
      <section className="section-pad-sm px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto relative overflow-hidden rounded-3xl"
          style={{
            background:
              "linear-gradient(135deg, #7f1d1d 0%, #92400e 50%, #1c1917 100%)",
          }}
        >
          {/* Decorative glow blobs */}
          <div
            className="absolute -left-16 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #f59e0b, transparent 70%)",
            }}
          />
          <div
            className="absolute -right-16 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-20 blur-3xl"
            style={{
              background: "radial-gradient(circle, #ef4444, transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
            }}
          />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-8 py-10">
            <div className="flex items-center gap-4 text-center md:text-left">
              <div className="w-14 h-14 rounded-full bg-red-500/20 border border-red-400/30 flex items-center justify-center shrink-0 animate-pulse">
                <AlertTriangle size={24} className="text-red-400" />
              </div>
              <div>
                <h3 className="heading-lg text-white leading-tight">
                  Medical Emergency?{" "}
                  <span className="text-amber-400">Call Now</span>
                </h3>
                <p className="text-white/60 font-body text-sm mt-1">
                  Available 24/7 — Immediate Response
                </p>
              </div>
            </div>

            <a
              href="tel:+919727700600"
              data-ocid="btn-emergency-call"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-xl transition-premium shrink-0"
              style={{
                background: "linear-gradient(135deg, #f59e0b, #ef4444)",
                boxShadow:
                  "0 0 30px rgba(245, 158, 11, 0.45), 0 0 60px rgba(239, 68, 68, 0.25)",
                color: "#000",
              }}
            >
              <Phone size={22} />
              +91 9727 700 600
            </a>
          </div>
        </motion.div>
      </section>

      {/* Bottom padding */}
      <div className="pb-8" />
    </div>
  );
}
