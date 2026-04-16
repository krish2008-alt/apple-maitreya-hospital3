import { r as reactExports, u as useInternetIdentity, j as jsxRuntimeExports, M as MapPin, B as Button, I as Instagram, E as ExternalLink } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { T as Textarea, S as Send } from "./textarea-Bz5QbI7b.js";
import { a as useSubmitReview } from "./useHospital-DCe6gC9T.js";
import { u as ue } from "./index-BQZHULlf.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { S as Star } from "./star-Damzyg3H.js";
import { M as MessageSquarePlus } from "./message-square-plus-C89eAqwz.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
const STATIC_REVIEWS = [
  {
    id: 1,
    author: "Priya S.",
    initials: "PS",
    rating: 5,
    text: "Excellent care for my newborn. Dr. Trivedi is exceptionally skilled and caring. The maternity ward staff were incredibly attentive throughout our stay.",
    date: "March 2026",
    tag: "Maternity Care"
  },
  {
    id: 2,
    author: "Rajesh M.",
    initials: "RM",
    rating: 5,
    text: "Dr. K.C. Jain performed my spine surgery. Outstanding results, professional team. I'm back to full mobility in record time. Highly recommend!",
    date: "February 2026",
    tag: "Spine Surgery"
  },
  {
    id: 3,
    author: "Amit P.",
    initials: "AP",
    rating: 4,
    text: "Very clean hospital. The ICU staff were attentive and responsive throughout. The facilities are world-class and the hygiene standards are immaculate.",
    date: "March 2026",
    tag: "ICU Care"
  },
  {
    id: 4,
    author: "Sneha K.",
    initials: "SK",
    rating: 5,
    text: "Emergency was handled promptly. Saved my father's life. The entire trauma team worked with remarkable precision and speed. Grateful forever.",
    date: "January 2026",
    tag: "Emergency"
  },
  {
    id: 5,
    author: "Meera T.",
    initials: "MT",
    rating: 4,
    text: "Good facilities, caring doctors. Dr. Ashutosh's cosmetic work was exceptional. Results exceeded my expectations and recovery was smooth.",
    date: "March 2026",
    tag: "Cosmetic Surgery"
  },
  {
    id: 6,
    author: "Vikram S.",
    initials: "VS",
    rating: 5,
    text: "Round the clock availability is a true lifesaver. The hospital feels premium yet accessible for everyone. Staff are always warm and professional.",
    date: "February 2026",
    tag: "General"
  },
  {
    id: 7,
    author: "Rekha N.",
    initials: "RN",
    rating: 4,
    text: "Dialysis unit is well-maintained. Regular patients are treated with dignity and respect. The team remembers every patient's unique needs.",
    date: "February 2026",
    tag: "Dialysis"
  },
  {
    id: 8,
    author: "Kiran B.",
    initials: "KB",
    rating: 5,
    text: "Best hospital in Surat for critical care. Would highly recommend to anyone seeking premium medical attention. The infrastructure is top-notch.",
    date: "March 2026",
    tag: "Critical Care"
  }
];
const RATING_BREAKDOWN = [
  { stars: 5, pct: 60, count: 519 },
  { stars: 4, pct: 25, count: 216 },
  { stars: 3, pct: 8, count: 69 },
  { stars: 2, pct: 4, count: 35 },
  { stars: 1, pct: 3, count: 24 }
];
function StarDisplay({ rating, size = 16 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size,
      className: s <= rating ? "fill-[#F59E0B] text-[#F59E0B]" : "fill-none text-white/20"
    },
    s
  )) });
}
function StarSelector({
  value,
  onChange
}) {
  const [hovered, setHovered] = reactExports.useState(0);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "fieldset",
    {
      className: "flex items-center gap-1 border-none p-0 m-0",
      "aria-label": "Select star rating",
      children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "aria-label": `${s} star${s > 1 ? "s" : ""}`,
          onClick: () => onChange(s),
          onMouseEnter: () => setHovered(s),
          onMouseLeave: () => setHovered(0),
          className: "transition-premium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2DD4BF] rounded",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Star,
            {
              size: 28,
              className: s <= (hovered || value) ? "fill-[#F59E0B] text-[#F59E0B] scale-110" : "fill-none text-white/30",
              style: { transition: "all 0.2s ease" }
            }
          )
        },
        s
      ))
    }
  );
}
function ReviewCard({
  review,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { delay: index * 0.08, duration: 0.5, ease: "easeOut" },
      className: "glass-card glass-card-hover float-card p-6 flex flex-col gap-4",
      "data-ocid": `review-card-${review.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold shrink-0",
                style: {
                  background: "linear-gradient(135deg, #2DD4BF22, #0D948844)",
                  border: "1px solid rgba(45,212,191,0.3)",
                  color: "#2DD4BF"
                },
                children: review.initials
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm truncate", children: review.author }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", style: { color: "rgba(255,255,255,0.4)" }, children: review.date })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: "text-xs shrink-0",
              style: {
                borderColor: "rgba(45,212,191,0.25)",
                color: "#2DD4BF",
                background: "rgba(45,212,191,0.07)"
              },
              children: review.tag
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { rating: review.rating, size: 14 }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-sm leading-relaxed",
            style: { color: "rgba(255,255,255,0.72)" },
            children: [
              '"',
              review.text,
              '"'
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-1.5 mt-auto pt-2",
            style: { borderTop: "1px solid rgba(255,255,255,0.07)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("svg", { width: "12", height: "12", viewBox: "0 0 24 24", "aria-hidden": "true", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
                    fill: "#4285F4"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                    fill: "#34A853"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                    fill: "#FBBC05"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "path",
                  {
                    d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                    fill: "#EA4335"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs", style: { color: "rgba(255,255,255,0.35)" }, children: "Google Review · Verified" })
            ]
          }
        )
      ]
    }
  );
}
function Reviews() {
  const [rating, setRating] = reactExports.useState(0);
  const [reviewText, setReviewText] = reactExports.useState("");
  const [submitted, setSubmitted] = reactExports.useState(false);
  const { loginStatus, login } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success";
  const submitReview = useSubmitReview();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      ue.info("Please sign in to share your experience.", {
        action: { label: "Sign In", onClick: login }
      });
      return;
    }
    if (rating === 0) {
      ue.error("Please select a star rating.");
      return;
    }
    if (reviewText.trim().length < 20) {
      ue.error("Review must be at least 20 characters.");
      return;
    }
    try {
      await submitReview.mutateAsync({
        rating: BigInt(rating),
        text: reviewText.trim()
      });
      setSubmitted(true);
      ue.success("Thank you! Your review has been submitted.");
    } catch {
      ue.error("Failed to submit review. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grain-overlay min-h-screen bg-[#0D0F0E]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative overflow-hidden py-24 px-4",
        style: {
          background: "linear-gradient(160deg, #0D0F0E 0%, #0a1f1e 50%, #0D0F0E 100%)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none",
              style: {
                background: "radial-gradient(circle, rgba(245,158,11,0.08) 0%, transparent 70%)",
                filter: "blur(60px)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-1/3 w-80 h-80 rounded-full pointer-events-none",
              style: {
                background: "radial-gradient(circle, rgba(45,212,191,0.06) 0%, transparent 70%)",
                filter: "blur(80px)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto text-center relative z-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: -20 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.6 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 text-sm font-medium",
                    style: {
                      background: "rgba(245,158,11,0.1)",
                      border: "1px solid rgba(245,158,11,0.2)",
                      color: "#F59E0B"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14, className: "fill-[#F59E0B]" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "4.3 · 863 Google Reviews" })
                    ]
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.h1,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.1, duration: 0.7 },
                className: "heading-hero mb-5",
                style: { fontFamily: "var(--font-display), serif" },
                children: [
                  "Patient ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Reviews" }),
                  " & Testimonials"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.p,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2, duration: 0.7 },
                className: "body-lg max-w-xl mx-auto",
                style: { color: "rgba(255,255,255,0.6)" },
                children: "Real experiences from our valued patients at Apple Maitreya Hospital, Surat"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { scaleX: 0 },
                animate: { scaleX: 1 },
                transition: { delay: 0.4, duration: 0.8 },
                className: "divider-teal w-24 mx-auto mt-8"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad-sm max-w-5xl mx-auto px-4",
        "data-ocid": "rating-summary",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 40 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.7 },
            className: "glass-card p-8 md:p-12",
            style: {
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(245,158,11,0.15)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-10 items-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center shrink-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "leading-none font-bold text-gradient-gold",
                    style: {
                      fontFamily: "var(--font-display), serif",
                      fontSize: "clamp(5rem,14vw,8rem)"
                    },
                    children: "4.3"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(StarDisplay, { rating: 4, size: 22 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 13, style: { color: "#2DD4BF" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm",
                      style: { color: "rgba(255,255,255,0.55)" },
                      children: "Based on 863 reviews"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "mt-4 flex items-center gap-2 px-4 py-2 rounded-full",
                    style: {
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          role: "img",
                          "aria-label": "Google logo",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z",
                                fill: "#4285F4"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",
                                fill: "#34A853"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",
                                fill: "#FBBC05"
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "path",
                              {
                                d: "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",
                                fill: "#EA4335"
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-sm font-medium",
                          style: { color: "rgba(255,255,255,0.7)" },
                          children: "Google Maps Rating"
                        }
                      )
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-full space-y-3", children: RATING_BREAKDOWN.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: 30 },
                  whileInView: { opacity: 1, x: 0 },
                  viewport: { once: true },
                  transition: { delay: i * 0.08, duration: 0.5 },
                  className: "flex items-center gap-3",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 w-10 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-sm font-medium",
                          style: { color: "rgba(255,255,255,0.7)" },
                          children: row.stars
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 12, className: "fill-[#F59E0B] text-[#F59E0B]" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "flex-1 h-2.5 rounded-full overflow-hidden",
                        style: { background: "rgba(255,255,255,0.08)" },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          motion.div,
                          {
                            initial: { width: 0 },
                            whileInView: { width: `${row.pct}%` },
                            viewport: { once: true },
                            transition: {
                              delay: i * 0.08 + 0.2,
                              duration: 0.8,
                              ease: "easeOut"
                            },
                            className: "h-full rounded-full",
                            style: {
                              background: row.stars >= 4 ? "linear-gradient(90deg,#F59E0B,#FCD34D)" : row.stars === 3 ? "#6B7280" : "#EF4444"
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-sm w-16 text-right shrink-0",
                        style: { color: "rgba(255,255,255,0.45)" },
                        children: row.count.toLocaleString()
                      }
                    )
                  ]
                },
                row.stars
              )) })
            ] })
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "section-pad max-w-7xl mx-auto px-4",
        "data-ocid": "reviews-grid",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              whileInView: { opacity: 1 },
              viewport: { once: true },
              transition: { duration: 0.5 },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg mb-3", children: [
                  "What Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Patients Say" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md", style: { color: "rgba(255,255,255,0.5)" }, children: "Authentic stories from people who trusted us with their health" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: STATIC_REVIEWS.map((review, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ReviewCard, { review, index: i }, review.id)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad-sm px-4",
        style: {
          background: "linear-gradient(180deg, transparent, rgba(45,212,191,0.03), transparent)"
        },
        "data-ocid": "write-review-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "glass-card p-8",
            style: { border: "1px solid rgba(45,212,191,0.15)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "p-2.5 rounded-xl",
                    style: { background: "rgba(45,212,191,0.1)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquarePlus, { size: 20, style: { color: "#2DD4BF" } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-md", children: "Share Your Experience" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm mt-0.5",
                      style: { color: "rgba(255,255,255,0.45)" },
                      children: "Your feedback helps others make informed decisions"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, scale: 0.95 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0 },
                  className: "text-center py-10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4",
                        style: {
                          background: "rgba(45,212,191,0.15)",
                          border: "1px solid rgba(45,212,191,0.3)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 28, className: "fill-[#2DD4BF] text-[#2DD4BF]" })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "heading-sm mb-2", style: { color: "#2DD4BF" }, children: "Thank You!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "body-sm",
                        style: { color: "rgba(255,255,255,0.55)" },
                        children: "Your review has been submitted successfully."
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        variant: "outline",
                        className: "mt-6",
                        onClick: () => {
                          setSubmitted(false);
                          setRating(0);
                          setReviewText("");
                        },
                        "data-ocid": "write-another-review",
                        children: "Write Another Review"
                      }
                    )
                  ]
                },
                "success"
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.form,
                {
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  onSubmit: handleSubmit,
                  className: "space-y-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "block text-sm font-medium mb-3",
                          style: { color: "rgba(255,255,255,0.7)" },
                          children: [
                            "Your Rating ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#EF4444" }, children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(StarSelector, { value: rating, onChange: setRating }),
                      rating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs mt-2",
                          style: { color: "rgba(255,255,255,0.4)" },
                          children: [
                            "",
                            "Poor",
                            "Fair",
                            "Good",
                            "Very Good",
                            "Excellent"
                          ][rating]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          htmlFor: "review-text",
                          className: "block text-sm font-medium mb-2",
                          style: { color: "rgba(255,255,255,0.7)" },
                          children: [
                            "Your Review ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#EF4444" }, children: "*" })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Textarea,
                        {
                          id: "review-text",
                          rows: 4,
                          placeholder: "Tell us about your experience with the doctors, staff, and facilities...",
                          value: reviewText,
                          onChange: (e) => setReviewText(e.target.value),
                          onBlur: () => {
                            if (reviewText.trim().length > 0 && reviewText.trim().length < 20) {
                              ue.warning("Please write at least 20 characters.");
                            }
                          },
                          className: "resize-none",
                          style: {
                            background: "rgba(255,255,255,0.05)",
                            borderColor: "rgba(255,255,255,0.1)"
                          },
                          "data-ocid": "review-text-input"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-xs mt-1.5 text-right",
                          style: {
                            color: reviewText.length < 20 && reviewText.length > 0 ? "#EF4444" : "rgba(255,255,255,0.3)"
                          },
                          children: [
                            reviewText.length,
                            " / 20 min characters"
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Button,
                      {
                        type: "submit",
                        disabled: submitReview.isPending,
                        className: "w-full btn-glow h-12 text-base font-semibold rounded-xl transition-premium",
                        style: {
                          background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                          color: "#0D0F0E",
                          border: "none"
                        },
                        "data-ocid": "submit-review-btn",
                        children: submitReview.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" }),
                          "Submitting..."
                        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 }),
                          isLoggedIn ? "Submit Review" : "Sign In to Submit"
                        ] })
                      }
                    ),
                    !isLoggedIn && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-center text-xs",
                        style: { color: "rgba(255,255,255,0.35)" },
                        children: "You'll be prompted to sign in with Internet Identity before submitting."
                      }
                    )
                  ]
                },
                "form"
              ) })
            ]
          }
        ) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad-sm px-4 pb-20",
        "data-ocid": "instagram-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            className: "glass-card p-8 text-center",
            style: {
              background: "linear-gradient(135deg, rgba(131,58,180,0.08), rgba(253,29,29,0.06), rgba(252,176,69,0.08))",
              border: "1px solid rgba(253,29,29,0.15)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5",
                  style: {
                    background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)",
                    padding: "2px"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-[#0D0F0E] rounded-2xl flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 24, style: { color: "#fcb045" } }) })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "heading-md mb-2", children: "Follow Us on Instagram" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "body-md mb-6",
                  style: { color: "rgba(255,255,255,0.55)" },
                  children: "Stay updated with daily health tips, patient stories, and hospital news"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://instagram.com/applehospital5",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "follow-instagram-1",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        className: "w-full sm:w-auto gap-2 h-11 px-6 rounded-xl transition-premium",
                        style: {
                          borderColor: "rgba(252,176,69,0.35)",
                          color: "#fcb045"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 16 }),
                          "@applehospital5",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 12 })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://instagram.com/applemaitreyahospital",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "data-ocid": "follow-instagram-2",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        className: "w-full sm:w-auto gap-2 h-11 px-6 rounded-xl transition-premium",
                        style: {
                          borderColor: "rgba(131,58,180,0.35)",
                          color: "#c084fc"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Instagram, { size: 16 }),
                          "@applemaitreyahospital",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 12 })
                        ]
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "text-xs mt-5",
                  style: { color: "rgba(255,255,255,0.3)" },
                  children: "Follow both accounts for daily updates from Apple Maitreya Hospital, Surat"
                }
              )
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  Reviews as default
};
