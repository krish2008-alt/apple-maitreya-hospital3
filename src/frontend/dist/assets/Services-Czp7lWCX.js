import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, P as Phone } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { A as Activity } from "./activity-DHswpW6c.js";
import { S as Scissors, B as Brain, a as Baby } from "./scissors-DfXMXWPh.js";
import { S as Stethoscope } from "./stethoscope-C0IRrNFa.js";
import { T as TriangleAlert } from "./triangle-alert-Dz01Bl-G.js";
import { C as ChevronRight } from "./chevron-right-DKcl1qXx.js";
import { Z as Zap } from "./zap-AtctJbSX.js";
import { C as Clock } from "./clock-D2j5j2sh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ],
  ["path", { d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27", key: "1uw2ng" }]
];
const HeartPulse = createLucideIcon("heart-pulse", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22", key: "1rnhq3" }
  ],
  ["path", { d: "m12 18 2.57-3.5", key: "116vt7" }],
  ["path", { d: "M6.243 9.016a7 7 0 0 1 11.507-.009", key: "10dq0b" }],
  ["path", { d: "M9.35 14.53 12 11.22", key: "tdsyp2" }],
  [
    "path",
    {
      d: "M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z",
      key: "nmifey"
    }
  ]
];
const Ribbon = createLucideIcon("ribbon", __iconNode);
const DEPARTMENTS = [
  {
    id: "icu",
    icon: Activity,
    name: "ICU & Critical Care",
    description: "Round-the-clock intensive monitoring and life-support with state-of-the-art equipment",
    specialties: [
      "SICU (Surgical ICU)",
      "MICU (Medical ICU)",
      "PICU (Pediatric ICU)",
      "NICU (Neonatal ICU)"
    ],
    image: "/assets/icu-ward.jpg",
    accentColor: "rgba(45,212,191,0.6)"
  },
  {
    id: "surgery",
    icon: Scissors,
    name: "Surgery & Trauma",
    description: "Advanced surgical facilities with experienced surgeons for elective and emergency procedures",
    specialties: [
      "General Surgery",
      "Laparoscopic Surgery",
      "Emergency Trauma",
      "Orthopedic Surgery"
    ],
    image: "/assets/general-ward-1.jpg",
    accentColor: "rgba(245,158,11,0.6)"
  },
  {
    id: "neuro",
    icon: Brain,
    name: "Neurosurgery & Brain",
    description: "Led by Dr. K.C. Jain (MCh Neurosurgery, AIIMS) for complex brain and spine conditions",
    specialties: [
      "Brain Surgery",
      "Spine Surgery",
      "Neurovascular",
      "Epilepsy Surgery"
    ],
    image: "/assets/patient-ward-1.jpg",
    accentColor: "rgba(139,92,246,0.6)"
  },
  {
    id: "pediatrics",
    icon: Baby,
    name: "Pediatrics & NICU",
    description: "Specialized care for children from birth through adolescence by Dr. Aroon Trivedi",
    specialties: [
      "Newborn Care",
      "Child Health",
      "Pediatric Surgery",
      "Neonatal Urology"
    ],
    image: "/assets/patient-ward-2.jpg",
    accentColor: "rgba(251,113,133,0.6)"
  },
  {
    id: "plastic",
    icon: Stethoscope,
    name: "Plastic & Cosmetic Surgery",
    description: "Expert cosmetic and reconstructive procedures by Dr. Ashutosh Shah",
    specialties: [
      "Reconstructive Surgery",
      "Cosmetic Procedures",
      "Burns & Wound Care",
      "Facial Surgery"
    ],
    image: "/assets/reception.jpg",
    accentColor: "rgba(45,212,191,0.6)"
  },
  {
    id: "nephrology",
    icon: Droplets,
    name: "Nephrology & Dialysis",
    description: "Advanced dialysis facilities with trained nephrologists for chronic kidney patients",
    specialties: [
      "Hemodialysis",
      "Peritoneal Dialysis",
      "Kidney Transplant Support",
      "Renal Care"
    ],
    image: "/assets/patient-ward-2.jpg",
    accentColor: "rgba(56,189,248,0.6)"
  },
  {
    id: "oncology",
    icon: Ribbon,
    name: "Oncology & Chemotherapy",
    description: "Comprehensive cancer treatment in a supportive, healing environment",
    specialties: [
      "Medical Oncology",
      "Chemotherapy",
      "Cancer Screening",
      "Palliative Care"
    ],
    image: "/assets/general-ward-2.jpg",
    accentColor: "rgba(245,158,11,0.6)"
  },
  {
    id: "emergency",
    icon: TriangleAlert,
    name: "Emergency & Trauma",
    description: "Always-open emergency department staffed round the clock — call +91 9727 700 600",
    specialties: [
      "24/7 Emergency",
      "Trauma Surgery",
      "Resuscitation",
      "Critical First Aid"
    ],
    image: "/assets/entrance.jpg",
    accentColor: "rgba(239,68,68,0.6)"
  }
];
const ROOM_TYPES = [
  {
    icon: Zap,
    name: "Emergency Room",
    features: ["Immediate triage", "24/7 staffed", "Advanced resuscitation"],
    badge: "24/7 Open"
  },
  {
    icon: HeartPulse,
    name: "ICU Suite",
    features: [
      "1:1 nurse-patient ratio",
      "Full life support",
      "Real-time monitoring"
    ],
    badge: "Critical Care"
  },
  {
    icon: Clock,
    name: "Private Rooms",
    features: ["En-suite facilities", "Attendant bed", "Catered meals"],
    badge: "Comfort"
  }
];
function DepartmentCard({ dept, index }) {
  const Icon = dept.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6, delay: index * 0.08 },
      className: "group float-card glass-card glass-card-hover overflow-hidden flex flex-col",
      "data-ocid": `dept-card-${dept.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: dept.image,
              alt: dept.name,
              className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-[#0d0f0e] via-[#0d0f0e]/60 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-3 left-4 w-11 h-11 rounded-2xl flex items-center justify-center",
              style: {
                background: "rgba(13,15,14,0.8)",
                border: `1.5px solid ${dept.accentColor}`,
                boxShadow: `0 0 16px ${dept.accentColor}`
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, className: "text-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-5 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "heading-sm",
              style: { fontFamily: "var(--font-display), serif" },
              children: dept.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground leading-relaxed", children: dept.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-1.5 mt-auto pt-3 border-t border-white/10", children: dept.specialties.map((spec) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 body-sm text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ChevronRight,
                  {
                    size: 12,
                    style: { color: dept.accentColor },
                    className: "flex-shrink-0"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "min-w-0 truncate", children: spec })
              ]
            },
            spec
          )) })
        ] })
      ]
    }
  );
}
function RoomCard({ room, index }) {
  const Icon = room.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 30 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay: index * 0.12 },
      className: "glass-card glass-card-hover p-6 flex flex-col gap-4 float-card",
      "data-ocid": `room-card-${room.name.toLowerCase().replace(/\s+/g, "-")}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-2xl flex items-center justify-center",
              style: {
                background: "rgba(45,212,191,0.1)",
                border: "1.5px solid rgba(45,212,191,0.3)"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 22, className: "text-primary" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 text-xs", children: room.badge })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "heading-sm", children: room.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "flex flex-col gap-2", children: room.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "li",
          {
            className: "flex items-center gap-2 body-sm text-muted-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" }),
              f
            ]
          },
          f
        )) })
      ]
    }
  );
}
function Services() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "grain-overlay min-h-screen",
      style: { background: "#0d0f0e" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative h-[480px] flex items-center justify-center overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/icu-ward.jpg",
              alt: "ICU Ward",
              className: "absolute inset-0 w-full h-full object-cover"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: "/assets/generated/services-hero.dim_1400x600.jpg",
              alt: "",
              "aria-hidden": "true",
              className: "absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-[#0d0f0e]/60 via-[#0d0f0e]/50 to-[#0d0f0e]" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/3 left-1/4 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none",
              style: {
                background: "radial-gradient(circle, #2dd4bf, transparent)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-1/4 right-1/4 w-56 h-56 rounded-full opacity-10 blur-3xl pointer-events-none",
              style: {
                background: "radial-gradient(circle, #f59e0b, transparent)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.8, ease: "easeOut" },
              className: "relative z-10 text-center px-4 max-w-3xl mx-auto",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-widest", children: "Apple Maitreya Hospital" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground/40", children: "›" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary uppercase tracking-widest", children: "Departments" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "heading-hero text-foreground mb-4", children: [
                  "Medical ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Departments" }),
                  " ",
                  "& Services"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-lg text-muted-foreground max-w-xl mx-auto", children: "World-class speciality care under one roof — 8 departments, expert surgeons, 24/7 availability" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-6 mt-8 flex-wrap", children: [
                  { label: "Departments", value: "8+" },
                  { label: "Specialist Doctors", value: "25+" },
                  { label: "ICU Beds", value: "30+" },
                  { label: "Surgeries / Year", value: "2000+" }
                ].map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "heading-md text-gradient-teal", children: stat.value }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-0.5", children: stat.label })
                ] }, stat.label)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "section-pad max-w-7xl mx-auto",
            "data-ocid": "departments-section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5 },
                  className: "text-center mb-14",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 mb-4 px-4 py-1.5 text-xs uppercase tracking-widest", children: "Our Specialities" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-foreground", children: [
                      "Expert Care Across",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Every Speciality" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-md text-muted-foreground mt-3 max-w-lg mx-auto", children: "State-of-the-art facilities staffed by experienced doctors for all medical and surgical needs" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal w-24 mx-auto mt-6" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6", children: DEPARTMENTS.map((dept, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(DepartmentCard, { dept, index: i }, dept.id)) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "section",
          {
            className: "section-pad-sm",
            style: {
              background: "rgba(255,255,255,0.02)",
              borderTop: "1px solid rgba(255,255,255,0.06)",
              borderBottom: "1px solid rgba(255,255,255,0.06)"
            },
            "data-ocid": "room-types-section",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 20 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.5 },
                  className: "flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-lg text-foreground", children: "Room & Ward Types" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-sm text-muted-foreground mt-1", children: "Choose the care setting that suits you best" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Link,
                      {
                        to: "/about",
                        hash: "room-charges",
                        className: "flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-smooth underline underline-offset-4",
                        "data-ocid": "view-tariff-link",
                        children: [
                          "View Full Tariff",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-5", children: ROOM_TYPES.map((room, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room, index: i }, room.name)) })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "section",
          {
            className: "relative py-24 px-4 overflow-hidden",
            "data-ocid": "cta-section",
            style: {
              background: "linear-gradient(135deg, rgba(13,148,136,0.25) 0%, rgba(13,15,14,0.95) 50%, rgba(13,15,14,1) 100%)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full opacity-20 blur-3xl pointer-events-none",
                  style: {
                    background: "radial-gradient(ellipse, #2dd4bf 0%, transparent 70%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 pointer-events-none",
                  style: {
                    background: "linear-gradient(90deg, transparent 0%, rgba(245,158,11,0.04) 100%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true },
                  transition: { duration: 0.7 },
                  className: "relative z-10 text-center max-w-2xl mx-auto",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-primary/10 text-primary border-primary/20 mb-6 px-4 py-1.5 text-xs uppercase tracking-widest", children: "Get Started Today" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-display text-foreground mb-4", children: [
                      "Need Expert",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Medical Care?" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-lg text-muted-foreground mb-10 max-w-md mx-auto", children: "Book your appointment with our specialist doctors today. Our team is available 24/7 to assist you." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-center justify-center gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", "data-ocid": "book-cta-btn", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          size: "lg",
                          className: "btn-glow transition-premium font-semibold text-base px-10 py-6 rounded-full",
                          style: {
                            background: "linear-gradient(135deg, #2dd4bf, #0d9488)",
                            color: "#0d0f0e",
                            fontFamily: "var(--font-body)"
                          },
                          children: "Book Appointment"
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: "tel:+919727700600",
                          className: "flex items-center gap-2.5 transition-smooth group",
                          "data-ocid": "call-cta-btn",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center group-hover:border-primary/80 group-hover:bg-primary/10 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 16, className: "text-primary" }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-left", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Or Call Us" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-foreground font-semibold text-base group-hover:text-primary transition-smooth", children: "+91 9727 700 600" })
                            ] })
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-8 mt-12 flex-wrap", children: [
                      { icon: Clock, text: "Open 24 Hours" },
                      { icon: HeartPulse, text: "4.3★ Rated Hospital" },
                      { icon: Activity, text: "Emergency Ready" }
                    ].map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex items-center gap-2 text-sm text-muted-foreground",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: "text-primary flex-shrink-0" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text })
                        ]
                      },
                      text
                    )) })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
export {
  Services as default
};
