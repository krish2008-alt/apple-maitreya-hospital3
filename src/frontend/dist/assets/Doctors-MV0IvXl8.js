var _a;
import { j as jsxRuntimeExports, L as Link, C as Calendar, P as Phone, r as reactExports } from "./index-DVJMOf0A.js";
import { S as Skeleton } from "./skeleton-JIdaONeg.js";
import { u as useDoctors } from "./useHospital-DCe6gC9T.js";
import { D as DOCTOR_ENRICHMENTS } from "./hospital-LxwPqW03.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { S as Star } from "./star-Damzyg3H.js";
import { G as GraduationCap, A as ArrowRight } from "./graduation-cap-CFcBSHci.js";
import { C as Clock } from "./clock-D2j5j2sh.js";
import { C as CircleCheck } from "./circle-check-D6mDCU1l.js";
import { S as Stethoscope } from "./stethoscope-C0IRrNFa.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
import { C as ChevronRight } from "./chevron-right-DKcl1qXx.js";
const DOCTORS_DETAIL = [
  {
    id: 0,
    name: "Dr. Aroon Narendra Trivedi",
    title: "Consultant Pediatric & Neonatal Urologist / Surgeon",
    specialties: [
      "Pediatric Urology",
      "Neonatal Surgery",
      "Pediatric Oncosurgery"
    ],
    credentials: "MS, MCh Pediatric Surgery",
    experience: "Expert in complex pediatric and neonatal cases",
    quote: "Every child deserves the best start in life",
    imageUrl: "/assets/dr-trivedi.jpg",
    education: ((_a = DOCTOR_ENRICHMENTS[0]) == null ? void 0 : _a.education) ?? "MS, MCh Pediatric Surgery",
    nextSlot: "Tomorrow, 10:00 AM",
    slotsAvailable: 4,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "teal"
  },
  {
    id: 1,
    name: "Dr. K.C. Jain",
    title: "Consultant Spine & Brain Surgeon",
    specialties: [
      "Neurosurgery",
      "Spine Surgery",
      "Brain Tumor",
      "Vascular Neurosurgery"
    ],
    credentials: "MCh Neurosurgery (AIIMS Delhi)",
    experience: "Trained at AIIMS, India's premier medical institution",
    quote: "Precision surgery to restore quality of life",
    imageUrl: "/assets/dr-jain.jpg",
    education: "MCh Neurosurgery — AIIMS, New Delhi",
    nextSlot: "Tomorrow, 11:30 AM",
    slotsAvailable: 3,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "gold"
  },
  {
    id: 2,
    name: "Dr. Ashutosh Shah",
    title: "Consultant Cosmetic & Plastic Surgeon",
    specialties: [
      "Cosmetic Surgery",
      "Reconstructive Procedures",
      "Burns & Wounds",
      "Facial Surgery"
    ],
    credentials: "MS, MCh Plastic Surgery",
    experience: "Expert in aesthetic and reconstructive procedures",
    quote: "Restoring confidence through skilled surgery",
    imageUrl: "/assets/dr-ashutosh.jpg",
    education: "MS, MCh Plastic Surgery — Gujarat University",
    nextSlot: "Tomorrow, 2:00 PM",
    slotsAvailable: 5,
    contactInfo: "+91 261 XXX XXXX",
    accentColor: "teal"
  }
];
function DoctorCard({
  doctor,
  index
}) {
  const [isHovered, setIsHovered] = reactExports.useState(false);
  const isGold = doctor.accentColor === "gold";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 60 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.7, delay: index * 0.15, ease: "easeOut" },
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      className: "group relative",
      style: { perspective: "1000px" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-700",
            style: {
              background: isGold ? "radial-gradient(ellipse, rgba(245,158,11,0.4) 0%, transparent 70%)" : "radial-gradient(ellipse, rgba(45,212,191,0.4) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            animate: {
              rotateY: isHovered ? 2 : 0,
              rotateX: isHovered ? -2 : 0,
              y: isHovered ? -8 : 0
            },
            transition: { duration: 0.5, ease: [0.34, 1.56, 0.64, 1] },
            className: "relative glass-card overflow-hidden",
            style: {
              boxShadow: isHovered ? isGold ? "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(245,158,11,0.2)" : "0 30px 80px rgba(0,0,0,0.5), 0 0 40px rgba(45,212,191,0.2)" : "0 8px 32px rgba(0,0,0,0.3)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-1 w-full",
                  style: {
                    background: isGold ? "linear-gradient(90deg, #f59e0b, #fcd34d)" : "linear-gradient(90deg, #2dd4bf, #0d9488)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-8", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-6 mb-6", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0 rounded-full blur-md opacity-60",
                        style: {
                          background: isGold ? "rgba(245,158,11,0.5)" : "rgba(45,212,191,0.5)",
                          transform: "scale(1.1)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "relative w-24 h-24 rounded-full p-0.5",
                        style: {
                          background: isGold ? "linear-gradient(135deg, #f59e0b, #fcd34d)" : "linear-gradient(135deg, #2dd4bf, #0d9488)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: doctor.imageUrl,
                            alt: doctor.name,
                            className: "w-full h-full rounded-full object-cover object-top",
                            onError: (e) => {
                              e.currentTarget.src = "/assets/images/placeholder.svg";
                            }
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-background" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "text-xl font-bold leading-tight mb-1",
                        style: {
                          fontFamily: "var(--font-display), serif",
                          color: isGold ? "#f59e0b" : "#2dd4bf"
                        },
                        children: doctor.name
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-snug mb-3", children: doctor.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold",
                        style: {
                          background: isGold ? "rgba(245,158,11,0.15)" : "rgba(45,212,191,0.15)",
                          border: `1px solid ${isGold ? "rgba(245,158,11,0.3)" : "rgba(45,212,191,0.3)"}`,
                          color: isGold ? "#f59e0b" : "#2dd4bf"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-3.5 h-3.5" }),
                          doctor.credentials
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("blockquote", { className: "relative mb-5 pl-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "absolute left-0 top-0 bottom-0 w-0.5 rounded-full",
                      style: {
                        background: isGold ? "linear-gradient(180deg, #f59e0b, transparent)" : "linear-gradient(180deg, #2dd4bf, transparent)"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground/70 text-sm italic leading-relaxed", children: [
                    '"',
                    doctor.quote,
                    '"'
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mb-2.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3.5 h-3.5 text-muted-foreground" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-semibold uppercase tracking-wider", children: "Specialties" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: doctor.specialties.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "px-2.5 py-1 rounded-full text-xs font-medium",
                      style: {
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        color: "rgba(255,255,255,0.75)"
                      },
                      children: s
                    },
                    s
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2 mb-5 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { className: "w-4 h-4 mt-0.5 flex-shrink-0 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: doctor.education })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-center justify-between p-3 rounded-xl mb-5",
                    style: {
                      background: isGold ? "rgba(245,158,11,0.08)" : "rgba(45,212,191,0.08)",
                      border: `1px solid ${isGold ? "rgba(245,158,11,0.15)" : "rgba(45,212,191,0.15)"}`
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Clock,
                          {
                            className: "w-4 h-4",
                            style: { color: isGold ? "#f59e0b" : "#2dd4bf" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Next available" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "text-sm font-semibold",
                              style: { color: isGold ? "#f59e0b" : "#2dd4bf" },
                              children: doctor.nextSlot
                            }
                          )
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Slots" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-sm font-bold text-foreground", children: [
                          doctor.slotsAvailable,
                          " open"
                        ] })
                      ] })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/book",
                    search: { doctorId: String(doctor.id) },
                    "data-ocid": `book-doctor-${doctor.id}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "w-full py-3 px-6 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-500 group/btn",
                        style: {
                          background: isGold ? "linear-gradient(135deg, #f59e0b, #d97706)" : "linear-gradient(135deg, #2dd4bf, #0d9488)",
                          color: "#0d0f0e",
                          boxShadow: isGold ? "0 4px 20px rgba(245,158,11,0.35)" : "0 4px 20px rgba(45,212,191,0.35)"
                        },
                        onMouseEnter: (e) => {
                          e.currentTarget.style.boxShadow = isGold ? "0 8px 35px rgba(245,158,11,0.55)" : "0 8px 35px rgba(45,212,191,0.55)";
                          e.currentTarget.style.transform = "translateY(-1px)";
                        },
                        onMouseLeave: (e) => {
                          e.currentTarget.style.boxShadow = isGold ? "0 4px 20px rgba(245,158,11,0.35)" : "0 4px 20px rgba(45,212,191,0.35)";
                          e.currentTarget.style.transform = "translateY(0)";
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
                          "Book Appointment",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" })
                        ]
                      }
                    )
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: "tel:+912612999999",
                    className: "flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200",
                    "data-ocid": `call-doctor-${doctor.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5" }),
                      doctor.contactInfo
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
function AvailabilitySection() {
  var _a2, _b, _c;
  const [selectedDoctor, setSelectedDoctor] = reactExports.useState(null);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 },
      className: "glass-card p-10 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-semibold uppercase tracking-widest",
            style: {
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.2)",
              color: "#2dd4bf"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
              "Real-time Availability"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg text-foreground mb-2", children: "Check Doctor Availability" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Select a specialist and instantly view their next open consultation slot" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6", children: DOCTORS_DETAIL.map((doc) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setSelectedDoctor(selectedDoctor === doc.id ? null : doc.id),
            "data-ocid": `availability-select-${doc.id}`,
            className: "p-4 rounded-2xl text-left transition-all duration-300 border",
            style: {
              background: selectedDoctor === doc.id ? "rgba(45,212,191,0.12)" : "rgba(255,255,255,0.03)",
              borderColor: selectedDoctor === doc.id ? "rgba(45,212,191,0.4)" : "rgba(255,255,255,0.07)",
              boxShadow: selectedDoctor === doc.id ? "0 0 20px rgba(45,212,191,0.15)" : "none"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: doc.imageUrl,
                  alt: doc.name,
                  className: "w-10 h-10 rounded-full object-cover object-top",
                  onError: (e) => {
                    e.currentTarget.src = "/assets/images/placeholder.svg";
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "text-sm font-semibold truncate",
                    style: {
                      fontFamily: "var(--font-display), serif",
                      color: selectedDoctor === doc.id ? "#2dd4bf" : "inherit"
                    },
                    children: doc.name.replace("Dr. ", "Dr. ").split(" ").slice(0, 2).join(" ")
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate", children: doc.specialties[0] })
              ] })
            ] })
          },
          doc.id
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: selectedDoctor !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, height: 0 },
            animate: { opacity: 1, height: "auto" },
            exit: { opacity: 0, height: 0 },
            transition: { duration: 0.3 },
            className: "overflow-hidden mb-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "p-4 rounded-2xl flex items-center justify-between",
                style: {
                  background: "rgba(45,212,191,0.08)",
                  border: "1px solid rgba(45,212,191,0.2)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2 h-2 rounded-full bg-green-400 animate-pulse" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-semibold text-foreground", children: (_a2 = DOCTORS_DETAIL[selectedDoctor]) == null ? void 0 : _a2.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground", children: [
                        "Next slot:",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#2dd4bf" }, children: (_b = DOCTORS_DETAIL[selectedDoctor]) == null ? void 0 : _b.nextSlot })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Available" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "text-sm font-bold",
                        style: { color: "#2dd4bf" },
                        children: [
                          (_c = DOCTORS_DETAIL[selectedDoctor]) == null ? void 0 : _c.slotsAvailable,
                          " slots"
                        ]
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Link,
          {
            to: "/book",
            search: selectedDoctor !== null ? { doctorId: String(selectedDoctor) } : {},
            "data-ocid": "availability-book-now",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "btn-glow px-8 py-3 rounded-full font-semibold text-sm inline-flex items-center gap-2 transition-all duration-500",
                style: {
                  background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                  color: "#0d0f0e"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
                  "Book Now",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
                ]
              }
            )
          }
        )
      ]
    }
  ) }) });
}
function DoctorCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card p-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 w-full bg-muted/30 mb-8 rounded" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-24 h-24 rounded-full flex-shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4 mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-1/2 rounded-full" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full mb-1" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6 mb-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-5", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-20 rounded-full" }, i)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-xl" })
  ] });
}
function Doctors() {
  const { isLoading } = useDoctors();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", style: { backgroundColor: "#0d0f0e" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0",
            style: {
              background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(13,148,136,0.18) 0%, transparent 70%)"
            }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10",
            style: { background: "rgba(45,212,191,0.6)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 right-1/3 w-72 h-72 rounded-full blur-3xl opacity-8",
            style: { background: "rgba(245,158,11,0.4)" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute inset-0 opacity-5",
            style: {
              backgroundImage: "linear-gradient(rgba(45,212,191,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(45,212,191,0.3) 1px, transparent 1px)",
              backgroundSize: "60px 60px"
            }
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-6xl mx-auto px-4 py-28 text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-semibold uppercase tracking-widest",
            style: {
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.25)",
              color: "#2dd4bf"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 fill-current" }),
              "Specialists at Apple Maitreya Hospital"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.7, delay: 0.1 },
            className: "heading-hero text-foreground mb-6",
            children: [
              "Our Expert ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Medical Team" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.7, delay: 0.2 },
            className: "text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed",
            children: "Trained at India's premier institutions, committed to your healing. World-class expertise delivered with compassion."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.35 },
            className: "flex flex-wrap justify-center gap-8",
            children: [
              { label: "Specialist Doctors", value: "15+" },
              { label: "Years Combined Experience", value: "120+" },
              { label: "Patients Treated", value: "50,000+" },
              { label: "Success Rate", value: "98.5%" }
            ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "text-2xl font-bold",
                  style: {
                    fontFamily: "var(--font-display), serif",
                    color: "#2dd4bf"
                  },
                  children: stat.value
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: stat.label })
            ] }, stat.label))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute bottom-0 left-0 right-0 h-24",
          style: {
            background: "linear-gradient(to bottom, transparent, #0d0f0e)"
          }
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          className: "text-center mb-14",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-foreground mb-3", children: [
              "Featured ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Specialists" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal w-32 mx-auto mt-4" })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorCardSkeleton, {}, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8",
          "data-ocid": "doctors-grid",
          children: DOCTORS_DETAIL.map((doctor, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorCard, { doctor, index: i }, doctor.id))
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad",
        style: {
          background: "linear-gradient(180deg, transparent, rgba(45,212,191,0.03) 50%, transparent)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-12",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-foreground mb-3", children: [
                  "Why Trust Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Team" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Excellence isn't just a standard — it's our commitment to every patient" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: [
            {
              icon: GraduationCap,
              title: "AIIMS-Trained",
              desc: "Doctors trained at India's top institutions including AIIMS New Delhi"
            },
            {
              icon: Star,
              title: "4.3★ Rating",
              desc: "Consistently rated by 863+ verified patients on Google"
            },
            {
              icon: Clock,
              title: "24/7 Available",
              desc: "Round-the-clock emergency care and specialist consultations"
            },
            {
              icon: CircleCheck,
              title: "10,000+ Surgeries",
              desc: "Collective surgical experience with outstanding outcomes"
            }
          ].map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1, duration: 0.5 },
              className: "glass-card glass-card-hover p-6 text-center float-card",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4",
                    style: {
                      background: "rgba(45,212,191,0.12)",
                      border: "1px solid rgba(45,212,191,0.2)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(item.icon, { className: "w-5 h-5", style: { color: "#2dd4bf" } })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "text-base font-bold mb-2",
                    style: { fontFamily: "var(--font-display), serif" },
                    children: item.title
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: item.desc })
              ]
            },
            item.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilitySection, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad-sm pb-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        transition: { duration: 0.6 },
        className: "relative overflow-hidden rounded-3xl p-12",
        style: {
          background: "linear-gradient(135deg, rgba(13,148,136,0.2), rgba(45,212,191,0.08))",
          border: "1px solid rgba(45,212,191,0.2)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-0 right-0 w-64 h-64 rounded-full blur-3xl opacity-20",
              style: { background: "rgba(45,212,191,0.8)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-0 w-48 h-48 rounded-full blur-3xl opacity-15",
              style: { background: "rgba(245,158,11,0.6)" }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-sm font-semibold uppercase tracking-widest mb-3",
                style: { color: "#2dd4bf" },
                children: "Begin Your Healing Journey"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "text-4xl font-bold text-foreground mb-4",
                style: { fontFamily: "var(--font-display), serif" },
                children: [
                  "Schedule Your",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Consultation" }),
                  " Today"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8 max-w-lg mx-auto", children: "Our specialists are ready to provide world-class care tailored to your needs. Book in under 2 minutes." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", "data-ocid": "cta-book-consultation", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  className: "btn-glow px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 text-base transition-all duration-500",
                  style: {
                    background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                    color: "#0d0f0e"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-5 h-5" }),
                    "Book Appointment",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-5 h-5" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "a",
                {
                  href: "tel:+912612999999",
                  "data-ocid": "cta-call-now",
                  className: "px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 text-base transition-all duration-300 hover:bg-white/10",
                  style: {
                    border: "1px solid rgba(255,255,255,0.2)",
                    color: "rgba(255,255,255,0.85)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-5 h-5" }),
                    "Call Now"
                  ]
                }
              )
            ] })
          ] })
        ]
      }
    ) }) })
  ] });
}
export {
  Doctors as default
};
