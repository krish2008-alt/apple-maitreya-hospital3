import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, E as ExternalLink } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { S as Skeleton } from "./skeleton-JIdaONeg.js";
import { u as ue } from "./index-BQZHULlf.js";
import { d as useMyBookings, e as useRecordPayment, f as useConfirmPayment, g as useFailPayment } from "./useHospital-DCe6gC9T.js";
import { B as BookingStatus, L as LayoutDashboard } from "./backend.d-Ck6MU03E.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { C as CreditCard } from "./credit-card-J4ps3s9I.js";
import { C as CircleCheck } from "./circle-check-D6mDCU1l.js";
import { V as Video, C as Copy } from "./video-Bkx2ywWt.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
import { Z as Zap } from "./zap-AtctJbSX.js";
import { S as Shield } from "./shield-CJI0PP4a.js";
import { C as Check } from "./check-CUya1c4X.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
  ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
  ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
  ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
  ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }]
];
const Share2 = createLucideIcon("share-2", __iconNode);
function formatDateDisplay(dateStr) {
  if (!dateStr) return "";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function formatTimeSlot(slot) {
  const h = Number(slot.hour);
  const m = Number(slot.minute);
  const ampm = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
}
function usePageMode(bookings) {
  const params = new URLSearchParams(window.location.search);
  const paymentStatus = params.get("payment");
  const bookingId = params.get("bookingId");
  const paymentId = params.get("paymentId");
  if (!bookings)
    return { mode: "loading", booking: null, bookingId, paymentId };
  if (paymentStatus === "success" && bookingId) {
    const booking = bookings.find((b) => b.id.toString() === bookingId) ?? bookings.find((b) => b.status === BookingStatus.confirmed) ?? null;
    return {
      mode: "payment-success",
      booking,
      bookingId,
      paymentId
    };
  }
  if (paymentStatus === "failed") {
    const booking = bookings.find((b) => b.id.toString() === bookingId) ?? null;
    return {
      mode: "payment-failed",
      booking,
      bookingId,
      paymentId
    };
  }
  const pending = bookings.find((b) => b.status === BookingStatus.pending);
  if (pending)
    return {
      mode: "pending-payment",
      booking: pending,
      bookingId: pending.id.toString(),
      paymentId
    };
  const confirmed = bookings.find(
    (b) => b.status === BookingStatus.confirmed && b.meetingLink
  );
  if (confirmed)
    return {
      mode: "payment-success",
      booking: confirmed,
      bookingId: confirmed.id.toString(),
      paymentId
    };
  return {
    mode: "no-booking",
    booking: null,
    bookingId,
    paymentId
  };
}
const fadeSlideUp = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" }
  }
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };
function AutomationStep({
  step,
  icon,
  title,
  desc,
  active,
  done,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      variants: fadeSlideUp,
      transition: { delay },
      className: "flex flex-col items-center text-center gap-3 relative",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `
          w-16 h-16 rounded-2xl flex items-center justify-center text-2xl transition-smooth
          ${done ? "bg-teal-400/20 border border-teal-400/40 glow-teal" : active ? "bg-teal-400/10 border border-teal-400/25 glow-teal" : "glass-card"}
        `,
            style: done || active ? { boxShadow: "0 0 20px rgba(45,212,191,0.25)" } : void 0,
            children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-7 h-7 text-teal-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: active ? "text-teal-400" : "text-muted-foreground", children: icon })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs uppercase tracking-widest text-muted-foreground mb-1", children: [
            "Step ",
            step
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `heading-sm ${done || active ? "text-teal-400" : "text-foreground"}`,
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground mt-1 max-w-[160px]", children: desc })
        ] })
      ]
    }
  );
}
function Connector({ done }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:flex items-center flex-1 mx-2 mt-[-40px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-px flex-1 transition-smooth ${done ? "bg-teal-400/50" : "bg-border"}`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-2 h-2 rounded-full transition-smooth ${done ? "bg-teal-400" : "bg-border"}`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `h-px flex-1 transition-smooth ${done ? "bg-teal-400/50" : "bg-border"}`
      }
    )
  ] });
}
function BookingSummaryCard({ booking }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 flex flex-col gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "heading-sm text-foreground", children: "Appointment Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "outline",
          className: "text-yellow-400 border-yellow-400/30 bg-yellow-400/10",
          children: "Awaiting Payment"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Doctor ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body-md font-semibold", children: [
          "Dr. #",
          booking.doctorId.toString()
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Booking Ref" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body-md font-semibold font-mono", children: [
          "#",
          booking.id.toString().padStart(6, "0")
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md font-semibold", children: formatDateDisplay(booking.date) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Time" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md font-semibold", children: formatTimeSlot(booking.timeSlot) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Consultation Fee" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-teal-400 font-display", children: "₹999" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "body-sm", children: "Secure checkout" })
      ] })
    ] })
  ] });
}
function MeetingLinkCard({ booking }) {
  const [copied, setCopied] = reactExports.useState(false);
  const link = booking.meetingLink ?? "";
  function handleCopy() {
    if (!link) return;
    navigator.clipboard.writeText(link).then(() => {
      setCopied(true);
      ue.success("Meeting link copied!");
      setTimeout(() => setCopied(false), 2e3);
    });
  }
  function handleShare() {
    if (navigator.share) {
      navigator.share({
        title: "Apple Maitreya Hospital — Consultation",
        url: link
      });
    } else {
      handleCopy();
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-6 flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center glow-teal", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-6 h-6 text-teal-400" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "heading-sm", children: "Your Consultation Link is Ready" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Share with your doctor — same link for both." })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-background/60 rounded-xl border border-border p-3 flex items-center gap-3 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-teal-400 truncate flex-1 font-mono min-w-0", children: link || "Generating link…" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: handleCopy,
          "aria-label": "Copy meeting link",
          className: "flex-shrink-0 p-2 rounded-lg hover:bg-muted transition-smooth",
          children: copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 text-teal-400" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { className: "w-4 h-4 text-muted-foreground" })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          asChild: true,
          className: "flex-1 btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold transition-premium",
          "data-ocid": "join-consultation-btn",
          disabled: !link,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("a", { href: link, target: "_blank", rel: "noopener noreferrer", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-4 h-4 mr-2" }),
            "Join Consultation",
            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4 ml-2 opacity-70" })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          onClick: handleShare,
          className: "border-teal-400/30 text-teal-400 hover:bg-teal-400/10 transition-smooth",
          "data-ocid": "share-meeting-link-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { className: "w-4 h-4 mr-2" }),
            "Share"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        onClick: () => {
          window.location.href = "/dashboard";
        },
        className: "text-muted-foreground hover:text-foreground",
        "data-ocid": "view-dashboard-btn",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutDashboard, { className: "w-4 h-4 mr-2" }),
          "View in Dashboard"
        ]
      }
    )
  ] });
}
function SimulatePaymentModal({
  booking,
  onConfirm,
  onCancel,
  isPending
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      className: "fixed inset-0 z-50 flex items-center justify-center p-4",
      style: { background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" },
      onClick: (e) => {
        if (e.target === e.currentTarget) onCancel();
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { scale: 0.9, opacity: 0, y: 20 },
          animate: { scale: 1, opacity: 1, y: 0 },
          exit: { scale: 0.9, opacity: 0, y: 20 },
          transition: { type: "spring", stiffness: 300, damping: 24 },
          className: "glass-card p-8 max-w-md w-full",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-teal-400/15 border border-teal-400/30 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-6 h-6 text-teal-400" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "heading-sm", children: "Demo Payment Checkout" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Stripe integration (simulation mode)" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card p-4 mb-6",
                style: { background: "rgba(45,212,191,0.04)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between body-sm mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Consultation Fee" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "₹999.00" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between body-sm mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Booking Ref" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                      "#",
                      booking.id.toString().padStart(6, "0")
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal my-3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between heading-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-teal-400", children: "₹999.00" })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  onClick: onCancel,
                  className: "flex-1",
                  disabled: isPending,
                  "data-ocid": "payment-cancel-btn",
                  children: "Cancel"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: onConfirm,
                  disabled: isPending,
                  className: "flex-1 btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold transition-premium",
                  "data-ocid": "payment-confirm-btn",
                  children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" }),
                    "Processing…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                    "Pay ₹999"
                  ] })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground text-center mt-4", children: "🔒 This is a demo simulation. In production, Stripe handles payment securely." })
          ]
        }
      )
    }
  );
}
function SuccessCheck() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { scale: 0, rotate: -180 },
      animate: { scale: 1, rotate: 0 },
      transition: { type: "spring", stiffness: 200, damping: 15, delay: 0.2 },
      className: "mx-auto w-20 h-20 rounded-full flex items-center justify-center mb-6",
      style: {
        background: "radial-gradient(circle, rgba(45,212,191,0.2) 0%, rgba(45,212,191,0.05) 100%)",
        boxShadow: "0 0 40px rgba(45,212,191,0.3), 0 0 80px rgba(45,212,191,0.1)",
        border: "1px solid rgba(45,212,191,0.4)"
      },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-teal-400" })
    }
  );
}
function Consultation() {
  const { data: bookings, isLoading } = useMyBookings();
  const recordPayment = useRecordPayment();
  const confirmPayment = useConfirmPayment();
  const failPayment = useFailPayment();
  const [showSimulator, setShowSimulator] = reactExports.useState(false);
  const [activePayment, setActivePayment] = reactExports.useState(
    null
  );
  const confirmedRef = reactExports.useRef(false);
  const confirmMutateRef = reactExports.useRef(confirmPayment.mutate);
  confirmMutateRef.current = confirmPayment.mutate;
  const { mode, booking, paymentId } = usePageMode(
    isLoading ? void 0 : bookings
  );
  reactExports.useEffect(() => {
    if (mode === "payment-success" && paymentId && !confirmedRef.current) {
      confirmedRef.current = true;
      confirmMutateRef.current(BigInt(paymentId), {
        onSuccess: () => {
          ue.success("Payment confirmed! Your consultation link is ready.");
          window.history.replaceState({}, "", window.location.pathname);
        },
        onError: (err) => {
          ue.error(`Confirmation error: ${err.message}`);
        }
      });
    }
  }, [mode, paymentId]);
  async function handleSimulatePayment() {
    if (!booking) return;
    try {
      const payment = await recordPayment.mutateAsync({
        bookingId: booking.id,
        amount: BigInt(99900)
      });
      setActivePayment(payment);
      setShowSimulator(true);
    } catch (err) {
      ue.error(
        `Failed to initiate payment: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    }
  }
  async function handleConfirmSimulated() {
    if (!activePayment) return;
    try {
      await confirmPayment.mutateAsync(activePayment.id);
      setShowSimulator(false);
      setActivePayment(null);
      ue.success("🎉 Payment successful! Consultation link generated.");
    } catch (err) {
      ue.error(
        `Payment confirmation failed: ${err instanceof Error ? err.message : "Unknown error"}`
      );
    }
  }
  async function handleCancelSimulated() {
    if (activePayment) {
      try {
        await failPayment.mutateAsync(activePayment.id);
      } catch {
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background grain-overlay", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden border-b border-border/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-20",
          style: {
            background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(45,212,191,0.15), transparent)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-14 relative z-10 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: stagger, initial: "hidden", animate: "show", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            variants: fadeSlideUp,
            className: "text-sm uppercase tracking-[0.2em] text-teal-400 mb-3",
            children: "Apple Maitreya Hospital"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.h1, { variants: fadeSlideUp, className: "heading-display mb-4", children: [
          "Online ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Consultation" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            variants: fadeSlideUp,
            className: "body-lg text-muted-foreground max-w-xl mx-auto",
            children: "Pay securely and connect with your doctor instantly. The entire process is fully automated."
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-12 space-y-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.section,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                variants: fadeSlideUp,
                className: "text-center text-sm uppercase tracking-widest text-muted-foreground mb-8",
                children: "How It Works"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-0 md:gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AutomationStep,
                {
                  step: 1,
                  delay: 0,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-7 h-7" }),
                  title: "Pay Online",
                  desc: "Secure one-click payment via card, UPI, or net banking",
                  active: isModePending,
                  done: isModeSuccess
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Connector, { done: isModeSuccess }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AutomationStep,
                {
                  step: 2,
                  delay: 0.1,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-7 h-7" }),
                  title: "Booking Confirmed",
                  desc: "Instant booking confirmation after payment clears",
                  active: false,
                  done: isModeSuccess
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Connector, { done: isModeSuccess }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                AutomationStep,
                {
                  step: 3,
                  delay: 0.2,
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-7 h-7" }),
                  title: "Join Consultation",
                  desc: "Auto-generated meeting link, shared with your doctor",
                  active: isModeSuccess,
                  done: isModeSuccess && !!(booking == null ? void 0 : booking.meetingLink)
                }
              )
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(AnimatePresence, { mode: "wait", children: [
        isModeLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "space-y-4",
            "data-ocid": "consultation-loading",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full rounded-2xl" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-2/3 rounded-xl" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-xl" })
            ]
          },
          "loading"
        ),
        isModeNoBooking && !isModeLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: stagger,
            initial: "hidden",
            animate: "show",
            className: "flex flex-col items-center text-center gap-6 py-12",
            "data-ocid": "no-booking-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "w-24 h-24 rounded-3xl glass-card flex items-center justify-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-12 h-12 text-muted-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeSlideUp, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg mb-2", children: "No Appointment Booked Yet" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md text-muted-foreground max-w-md", children: "Book an appointment with one of our doctors first, then come back here to pay and get your consultation link." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeSlideUp, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  onClick: () => {
                    window.location.href = "/book";
                  },
                  className: "btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold px-8 py-3 rounded-xl transition-premium",
                  "data-ocid": "book-appointment-cta",
                  children: "Book Appointment"
                }
              ) })
            ]
          },
          "no-booking"
        ),
        isModePending && booking && !isModeLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: stagger,
            initial: "hidden",
            animate: "show",
            className: "space-y-6",
            "data-ocid": "pending-payment-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeSlideUp, children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingSummaryCard, { booking }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "flex flex-col gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        onClick: handleSimulatePayment,
                        disabled: recordPayment.isPending,
                        className: "btn-glow w-full py-4 text-lg bg-teal-500 hover:bg-teal-400 text-background font-bold rounded-xl transition-premium",
                        "data-ocid": "proceed-payment-btn",
                        children: recordPayment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" }),
                          "Preparing checkout…"
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 mr-2" }),
                          "Proceed to Payment — ₹999"
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center body-sm text-muted-foreground flex items-center justify-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5" }),
                      "Secured by Stripe • UPI / Card / Net Banking accepted"
                    ] })
                  ]
                }
              )
            ]
          },
          "pending-payment"
        ),
        isModeSuccess && !isModeLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: stagger,
            initial: "hidden",
            animate: "show",
            className: "space-y-6",
            "data-ocid": "payment-success-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeSlideUp, className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SuccessCheck, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg mb-2", children: [
                  "Payment ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Successful" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md text-muted-foreground", children: "Your consultation has been confirmed and your meeting link is ready." })
              ] }),
              booking && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "glass-card p-4 grid grid-cols-3 gap-4 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Date" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md font-semibold truncate", children: booking.date })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Time" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md font-semibold", children: formatTimeSlot(booking.timeSlot) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: "Ref" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body-md font-semibold font-mono", children: [
                        "#",
                        booking.id.toString().padStart(6, "0")
                      ] })
                    ] })
                  ]
                }
              ),
              confirmPayment.isPending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "glass-card p-6 flex flex-col items-center gap-3 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-10 h-10 border-2 border-teal-400/30 border-t-teal-400 rounded-full animate-spin" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md text-muted-foreground", children: "Generating your meeting link…" })
                  ]
                }
              ),
              !confirmPayment.isPending && booking && /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeSlideUp, children: /* @__PURE__ */ jsxRuntimeExports.jsx(MeetingLinkCard, { booking }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "glass-card p-4 border border-teal-400/20 text-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "body-sm text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-teal-400 font-semibold", children: "Share this link with your doctor." }),
                    " ",
                    "They have the same link — no separate setup needed."
                  ] })
                }
              )
            ]
          },
          "payment-success"
        ),
        isModeFailure && !isModeLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            variants: stagger,
            initial: "hidden",
            animate: "show",
            className: "flex flex-col items-center text-center gap-6 py-12",
            "data-ocid": "payment-failed-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  variants: fadeSlideUp,
                  className: "w-20 h-20 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "✕" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(motion.div, { variants: fadeSlideUp, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg mb-2 text-red-400", children: "Payment Failed" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md text-muted-foreground", children: "Your payment could not be processed. Your booking is still reserved — please try again." })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(motion.div, { variants: fadeSlideUp, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleSimulatePayment,
                  disabled: recordPayment.isPending,
                  className: "btn-glow bg-teal-500 hover:bg-teal-400 text-background font-semibold px-8 py-3 rounded-xl transition-premium",
                  "data-ocid": "retry-payment-btn",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4 mr-2" }),
                    "Retry Payment"
                  ]
                }
              ) })
            ]
          },
          "payment-failed"
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.section,
        {
          variants: stagger,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: true },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-teal-400" }),
              title: "Instant Confirmation",
              desc: "Booking confirmed the moment payment clears."
            },
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-teal-400" }),
              title: "Secure Payments",
              desc: "Stripe-grade encryption on every transaction."
            },
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Video, { className: "w-5 h-5 text-teal-400" }),
              title: "Auto Meeting Link",
              desc: "No manual setup — link generated automatically."
            }
          ].map(({ icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              variants: fadeSlideUp,
              transition: { delay: i * 0.08 },
              className: "glass-card glass-card-hover float-card p-5 flex gap-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-0.5 flex-shrink-0", children: icon }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md font-semibold mb-1", children: title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground", children: desc })
                ] })
              ]
            },
            title
          )) })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showSimulator && booking && /* @__PURE__ */ jsxRuntimeExports.jsx(
      SimulatePaymentModal,
      {
        booking: activePayment ? { ...booking } : booking,
        onConfirm: handleConfirmSimulated,
        onCancel: handleCancelSimulated,
        isPending: confirmPayment.isPending
      }
    ) })
  ] });
}
export {
  Consultation as default
};
