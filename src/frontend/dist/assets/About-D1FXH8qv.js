import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, M as MapPin, P as Phone, L as Link, B as Button } from "./index-DVJMOf0A.js";
import { r as resolveElements, m as motion } from "./proxy-DPEd0mO_.js";
import { S as Star } from "./star-Damzyg3H.js";
import { C as Clock } from "./clock-D2j5j2sh.js";
import { H as Heart } from "./heart-BYC-U-WQ.js";
import { I as Image } from "./image-Bfz9rcdZ.js";
import { C as ChevronRight } from "./chevron-right-DKcl1qXx.js";
import { U as Users } from "./users-e_7-PpJg.js";
import { A as Award } from "./award-DdJgg2di.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
const facilityImages = [
  {
    src: "/assets/reception.jpg",
    label: "Reception",
    alt: "Hospital reception area"
  },
  {
    src: "/assets/icu-ward.jpg",
    label: "ICU Ward",
    alt: "Intensive care unit"
  },
  {
    src: "/assets/patient-ward-1.jpg",
    label: "Patient Ward",
    alt: "Patient ward room"
  },
  {
    src: "/assets/patient-ward-2.jpg",
    label: "Recovery Suite",
    alt: "Patient recovery suite"
  },
  {
    src: "/assets/general-ward-1.jpg",
    label: "General Ward",
    alt: "General ward"
  },
  {
    src: "/assets/general-ward-2.jpg",
    label: "Medical Facility",
    alt: "Medical facility area"
  }
];
const roomRates = [
  {
    type: "General Ward",
    rate: "₹750/day",
    deposit: "₹10,000",
    category: "general"
  },
  {
    type: "AC General Ward",
    rate: "₹1,000/day",
    deposit: "₹12,000",
    category: "general"
  },
  {
    type: "Semi Special Room",
    rate: "₹1,400/day",
    deposit: "₹20,000",
    category: "special"
  },
  {
    type: "Special Room",
    rate: "₹2,000/day",
    deposit: "₹20,000",
    category: "special"
  },
  {
    type: "Deluxe Room",
    rate: "₹3,000/day",
    deposit: "₹25,000",
    category: "special"
  },
  {
    type: "Suite Room",
    rate: "₹4,000/day",
    deposit: "₹30,000",
    category: "special"
  },
  { type: "SICU", rate: "₹5,000/day", deposit: "₹35,000", category: "icu" },
  { type: "MICU", rate: "₹3,000/day", deposit: "₹25,000", category: "icu" },
  {
    type: "PICU / NICU",
    rate: "₹2,000/day",
    deposit: "₹20,000",
    category: "icu"
  },
  {
    type: "Isolation Room",
    rate: "₹3,000/day",
    deposit: "₹30,000",
    category: "icu"
  },
  {
    type: "Chemo Room",
    rate: "₹1,500/day",
    deposit: "₹10,000",
    category: "general"
  }
];
const stats = [
  {
    value: "10,000+",
    label: "Patients Treated",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-6 h-6" })
  },
  { value: "863", label: "Google Reviews", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-6 h-6" }) },
  {
    value: "50+",
    label: "Specialist Doctors",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-6 h-6" })
  },
  {
    value: "15+",
    label: "Years Serving Surat",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-6 h-6" })
  }
];
function AnimatedCounter({
  target,
  suffix = ""
}) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const inView2 = useInView(ref, { once: true });
  reactExports.useEffect(() => {
    if (!inView2) return;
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
  }, [inView2, target]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    count.toLocaleString(),
    suffix
  ] });
}
function RevealSection({
  children,
  className = "",
  delay = 0
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 32 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, margin: "-80px" },
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], delay },
      className,
      children
    }
  );
}
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grain-overlay", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-[60vh] flex items-end overflow-hidden",
        style: { minHeight: "60vh" },
        "data-ocid": "about-hero",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 bg-cover bg-center",
              style: { backgroundImage: "url('/assets/entrance.jpg')" },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(to top, rgba(13,15,14,0.97) 0%, rgba(13,15,14,0.7) 40%, rgba(13,15,14,0.35) 100%)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute bottom-0 left-0 right-0 h-px",
              style: {
                background: "linear-gradient(90deg, transparent, rgba(45,212,191,0.5), transparent)"
              },
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 w-full max-w-6xl mx-auto px-6 pb-16 pt-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 40 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm font-body tracking-[0.2em] uppercase mb-4",
                    style: { color: "#2DD4BF" },
                    children: "Surat's Premier Multi-Speciality Hospital"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h1",
                  {
                    className: "heading-hero mb-4 text-foreground",
                    style: { maxWidth: "720px", lineHeight: "1.1" },
                    children: [
                      "About Apple Maitreya",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Hospital" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "body-lg text-muted-foreground italic",
                    style: { maxWidth: "500px" },
                    children: '"Partners in Hope, Health and Happiness"'
                  }
                )
              ]
            }
          ) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad max-w-6xl mx-auto",
        "data-ocid": "about-story",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-2 gap-12 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-body tracking-[0.18em] uppercase mb-3",
                style: { color: "#2DD4BF" },
                children: "Our Story"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg text-foreground mb-6", children: [
              "Compassionate Care,",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "World-Class Standards" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 text-muted-foreground body-md leading-relaxed", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Apple Maitreya Hospital is a premier multi-speciality hospital in Surat, Gujarat, providing comprehensive healthcare with compassion. Established with the vision of making world-class medical care accessible to all, we serve thousands of families across the region." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
                "We operate",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "24 hours a day, 7 days a week" }),
                ", ensuring care is never delayed. Our team of",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: "50+ specialist doctors" }),
                " ",
                "brings expertise across cardiology, neurology, oncology, orthopaedics, and over 20 other disciplines."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Every patient who walks through our doors receives personalised attention, evidence-based treatment, and the dignity they deserve. Healing is not just our profession — it is our purpose." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex items-center gap-4 flex-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card px-5 py-3 flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex", children: [
                [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4 fill-current",
                    style: { color: "#F59E0B" }
                  },
                  i
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Star,
                  {
                    className: "w-4 h-4",
                    style: { color: "#F59E0B", opacity: 0.4 }
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "4.3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm ml-1", children: "(863 reviews on Google)" })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex items-start gap-3 text-muted-foreground body-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                MapPin,
                {
                  className: "w-4 h-4 mt-0.5 shrink-0",
                  style: { color: "#2DD4BF" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("address", { className: "not-italic leading-snug", children: [
                "5RMJ+6PQ Udhna Darwaja, Ring Rd, beside Passport Office,",
                /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                "Udhana Darwaja, Aman Nagar, Surat, Gujarat 395002"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 text-muted-foreground body-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Clock,
                {
                  className: "w-4 h-4 shrink-0",
                  style: { color: "#2DD4BF" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Open 24 hours · Private Hospital" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-3 text-muted-foreground body-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Phone,
                {
                  className: "w-4 h-4 shrink-0",
                  style: { color: "#2DD4BF" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "tel:+912614567890",
                  className: "hover:text-foreground transition-smooth",
                  "data-ocid": "about-phone-link",
                  children: "+91 261 456 7890"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: 0.15, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-2xl group", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/reception.jpg",
                alt: "Apple Maitreya Hospital Reception",
                className: "w-full h-[420px] object-cover transition-smooth group-hover:scale-105",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 rounded-2xl pointer-events-none",
                style: {
                  border: "1px solid rgba(45,212,191,0.2)",
                  boxShadow: "inset 0 0 40px rgba(45,212,191,0.05)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute bottom-0 left-0 right-0 h-24",
                style: {
                  background: "linear-gradient(to top, rgba(13,15,14,0.8) 0%, transparent 100%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute bottom-4 left-4 text-sm font-body text-muted-foreground", children: "Our modern reception — your first step to healing" })
          ] }) })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal mx-auto max-w-4xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "section-pad max-w-6xl mx-auto",
        "data-ocid": "about-mission-vision",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-body tracking-[0.18em] uppercase mb-3",
                style: { color: "#2DD4BF" },
                children: "Our Purpose"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg text-foreground", children: [
              "Guided by",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Mission & Vision" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 gap-8", children: [
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-7 h-7", style: { color: "#2DD4BF" } }),
              label: "Our Mission",
              title: "Healing with Compassion",
              text: "To deliver compassionate, high-quality healthcare that transforms lives and builds trust in our community. Every patient deserves dignity, expertise, and a pathway to recovery.",
              accent: "#2DD4BF",
              delay: 0
            },
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "w-7 h-7", style: { color: "#F59E0B" } }),
              label: "Our Vision",
              title: "Surat's Most Trusted Hospital",
              text: "To be Surat's most trusted multi-speciality hospital, setting new standards in patient care, medical innovation, and healing. We aim to be the first choice for every family.",
              accent: "#F59E0B",
              delay: 0.12
            }
          ].map((card) => /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: card.delay, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card glass-card-hover float-card p-8 h-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-14 h-14 rounded-2xl flex items-center justify-center mb-6",
                style: {
                  background: `rgba(${card.accent === "#2DD4BF" ? "45,212,191" : "245,158,11"},0.12)`
                },
                children: card.icon
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-xs tracking-[0.15em] uppercase font-semibold mb-2",
                style: { color: card.accent },
                children: card.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "heading-md text-foreground mb-4", children: card.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-md leading-relaxed", children: card.text })
          ] }) }, card.label)) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad",
        style: { background: "rgba(255,255,255,0.015)" },
        "data-ocid": "about-facility",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-6xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-body tracking-[0.18em] uppercase mb-3",
                style: { color: "#2DD4BF" },
                children: "Our Facilities"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg text-foreground", children: [
              "State-of-the-Art",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Infrastructure" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-md mt-3 max-w-xl mx-auto", children: "Every department is designed for patient comfort, clinical efficiency, and healing." })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 gap-4", children: facilityImages.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: i * 0.08, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-xl overflow-hidden group cursor-pointer aspect-[4/3]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: img.src,
                alt: img.alt,
                className: "w-full h-full object-cover transition-smooth group-hover:scale-105",
                loading: "lazy"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 flex items-end opacity-0 group-hover:opacity-100 transition-smooth",
                style: {
                  background: "linear-gradient(to top, rgba(13,45,42,0.9) 0%, rgba(13,15,14,0.3) 60%, transparent 100%)"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full px-4 pb-4 flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-sm font-semibold tracking-wide",
                    style: { color: "#2DD4BF" },
                    children: img.label
                  }
                ) })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-smooth",
                style: { border: "1.5px solid rgba(45,212,191,0.4)" }
              }
            )
          ] }) }, img.label)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: 0.3, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", "data-ocid": "about-gallery-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              className: "btn-glow glow-teal-hover rounded-full px-8 py-5 text-base font-semibold transition-premium",
              style: {
                background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                color: "#0D0F0E"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-4 h-4 mr-2" }),
                "View Full Gallery",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          ) }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "section-pad max-w-6xl mx-auto",
        "data-ocid": "about-tariff",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-body tracking-[0.18em] uppercase mb-3",
                style: { color: "#F59E0B" },
                children: "Transparent Pricing"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg text-foreground", children: [
              "Room Tariff &",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Deposit Structure" })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid md:grid-cols-[1fr_300px] gap-10 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(RevealSection, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card overflow-hidden", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "grid grid-cols-3 px-6 py-4",
                    style: {
                      background: "linear-gradient(135deg, rgba(45,212,191,0.15), rgba(13,148,136,0.1))",
                      borderBottom: "1px solid rgba(45,212,191,0.2)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs tracking-[0.12em] uppercase font-semibold",
                          style: { color: "#2DD4BF" },
                          children: "Room Type"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs tracking-[0.12em] uppercase font-semibold text-center",
                          style: { color: "#2DD4BF" },
                          children: "Daily Rate"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs tracking-[0.12em] uppercase font-semibold text-right",
                          style: { color: "#2DD4BF" },
                          children: "Deposit"
                        }
                      )
                    ]
                  }
                ),
                roomRates.map((row, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, x: -16 },
                    whileInView: { opacity: 1, x: 0 },
                    viewport: { once: true },
                    transition: { duration: 0.4, delay: i * 0.04 },
                    className: "grid grid-cols-3 px-6 py-3.5 items-center transition-smooth hover:bg-white/5",
                    style: {
                      borderBottom: i < roomRates.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                      background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)"
                    },
                    "data-ocid": `tariff-row-${i}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                        row.category === "icu" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full shrink-0",
                            style: { background: "#F59E0B" }
                          }
                        ),
                        row.category === "special" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full shrink-0",
                            style: { background: "#2DD4BF" }
                          }
                        ),
                        row.category === "general" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full shrink-0",
                            style: { background: "rgba(255,255,255,0.3)" }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-sm font-medium", children: row.type })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-center text-sm font-semibold",
                          style: { color: "#2DD4BF" },
                          children: row.rate
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-right text-sm text-muted-foreground", children: row.deposit })
                    ]
                  },
                  row.type
                )),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "px-6 py-3 flex items-center gap-5 text-xs text-muted-foreground flex-wrap",
                    style: {
                      borderTop: "1px solid rgba(255,255,255,0.05)",
                      background: "rgba(255,255,255,0.02)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full",
                            style: { background: "rgba(255,255,255,0.3)" }
                          }
                        ),
                        "General"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full",
                            style: { background: "#2DD4BF" }
                          }
                        ),
                        "Special"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "w-1.5 h-1.5 rounded-full",
                            style: { background: "#F59E0B" }
                          }
                        ),
                        "ICU / Critical Care"
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mt-4 text-xs text-muted-foreground flex items-start gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#F59E0B" }, children: "*" }),
                "All charges are subject to change. Deposit is adjustable against the final bill. Prices shown are inclusive of room facilities only; medical charges are billed separately."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: 0.2, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative rounded-2xl overflow-hidden shadow-2xl", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: "/assets/billing-notice.jpg",
                  alt: "Apple Maitreya Hospital billing information",
                  className: "w-full object-cover",
                  style: { maxHeight: "480px" },
                  loading: "lazy"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0",
                  style: {
                    background: "linear-gradient(to bottom, transparent 50%, rgba(13,15,14,0.85) 100%)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-4 left-4 right-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-snug", children: "Transparent billing is central to the trust we build with every patient and family." }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 rounded-2xl pointer-events-none",
                  style: { border: "1px solid rgba(245,158,11,0.2)" }
                }
              )
            ] }) })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4",
        style: {
          background: "linear-gradient(135deg, rgba(45,212,191,0.06) 0%, rgba(13,148,136,0.04) 50%, rgba(245,158,11,0.04) 100%)",
          borderTop: "1px solid rgba(45,212,191,0.1)",
          borderBottom: "1px solid rgba(45,212,191,0.1)"
        },
        "data-ocid": "about-stats",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8", children: stats.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(RevealSection, { delay: i * 0.1, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center group", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-smooth group-hover:scale-110",
              style: {
                background: "rgba(45,212,191,0.1)",
                color: "#2DD4BF"
              },
              children: stat.icon
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-3xl md:text-4xl font-bold mb-1",
              style: {
                fontFamily: "var(--font-display), serif",
                color: "#2DD4BF"
              },
              children: stat.label === "Google Reviews" ? /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: 863 }) : stat.label === "Specialist Doctors" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: 50 }),
                "+"
              ] }) : stat.label === "Years Serving Surat" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: 15 }),
                "+"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: 1e4 }),
                "+"
              ] })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: stat.label })
        ] }) }, stat.label)) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "section-pad-sm max-w-4xl mx-auto text-center px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(RevealSection, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "heading-md text-foreground mb-4", children: [
        "Ready to experience",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "world-class care?" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-md mb-8 max-w-xl mx-auto", children: "Book an appointment today and let our specialists guide your journey to better health." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4 justify-center flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", "data-ocid": "about-book-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            className: "btn-glow glow-teal-hover rounded-full px-8 py-5 text-base font-semibold transition-premium",
            style: {
              background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
              color: "#0D0F0E"
            },
            children: [
              "Book an Appointment",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", "data-ocid": "about-contact-cta", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "rounded-full px-8 py-5 text-base font-semibold transition-smooth",
            style: {
              borderColor: "rgba(45,212,191,0.3)",
              color: "#2DD4BF"
            },
            children: [
              "Get Directions",
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 ml-1" })
            ]
          }
        ) })
      ] })
    ] }) })
  ] });
}
export {
  About as default
};
