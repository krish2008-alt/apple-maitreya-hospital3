import { c as createLucideIcon, R as React, r as reactExports, j as jsxRuntimeExports, L as Link, B as Button, M as MapPin, P as Phone } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { S as Star } from "./star-Damzyg3H.js";
import { C as ChevronDown } from "./chevron-down-d4VLQ0bq.js";
import { U as Users } from "./users-e_7-PpJg.js";
import { S as Shield } from "./shield-CJI0PP4a.js";
import { Z as Zap } from "./zap-AtctJbSX.js";
import { A as Activity } from "./activity-DHswpW6c.js";
import { S as Scissors, B as Brain, a as Baby } from "./scissors-DfXMXWPh.js";
import { H as Heart } from "./heart-BYC-U-WQ.js";
import { C as CircleAlert } from "./circle-alert-DR-wlhhu.js";
import { C as ChevronLeft } from "./chevron-left-BuV01RG-.js";
import { C as ChevronRight } from "./chevron-right-DKcl1qXx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6", key: "pcx96s" }],
  [
    "path",
    { d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z", key: "1b4s83" }
  ],
  ["path", { d: "M21 12h1", key: "jtio3y" }],
  ["path", { d: "M18.5 4.5 18 5", key: "g5sp9y" }],
  ["path", { d: "M2 12h1", key: "1uaihz" }],
  ["path", { d: "M12 2v1", key: "11qlp1" }],
  ["path", { d: "m4.929 4.929.707.707", key: "1i51kw" }],
  ["path", { d: "M12 12v6", key: "3ahymv" }]
];
const Siren = createLucideIcon("siren", __iconNode);
var DefaultContext = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
var IconContext = React.createContext && /* @__PURE__ */ React.createContext(DefaultContext);
var _excluded = ["attr", "size", "title"];
function _objectWithoutProperties(e, t) {
  if (null == e) return {};
  var o, r, i = _objectWithoutPropertiesLoose(e, t);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    for (r = 0; r < n.length; r++) o = n[r], -1 === t.indexOf(o) && {}.propertyIsEnumerable.call(e, o) && (i[o] = e[o]);
  }
  return i;
}
function _objectWithoutPropertiesLoose(r, e) {
  if (null == r) return {};
  var t = {};
  for (var n in r) if ({}.hasOwnProperty.call(r, n)) {
    if (-1 !== e.indexOf(n)) continue;
    t[n] = r[n];
  }
  return t;
}
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function(n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function(r2) {
      return Object.getOwnPropertyDescriptor(e, r2).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), true).forEach(function(r2) {
      _defineProperty(e, r2, t[r2]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r2) {
      Object.defineProperty(e, r2, Object.getOwnPropertyDescriptor(t, r2));
    });
  }
  return e;
}
function _defineProperty(e, r, t) {
  return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: true, configurable: true, writable: true }) : e[r] = t, e;
}
function _toPropertyKey(t) {
  var i = _toPrimitive(t, "string");
  return "symbol" == typeof i ? i : i + "";
}
function _toPrimitive(t, r) {
  if ("object" != typeof t || !t) return t;
  var e = t[Symbol.toPrimitive];
  if (void 0 !== e) {
    var i = e.call(t, r);
    if ("object" != typeof i) return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return ("string" === r ? String : Number)(t);
}
function Tree2Element(tree) {
  return tree && tree.map((node, i) => /* @__PURE__ */ React.createElement(node.tag, _objectSpread({
    key: i
  }, node.attr), Tree2Element(node.child)));
}
function GenIcon(data) {
  return (props) => /* @__PURE__ */ React.createElement(IconBase, _extends({
    attr: _objectSpread({}, data.attr)
  }, props), Tree2Element(data.child));
}
function IconBase(props) {
  var elem = (conf) => {
    var {
      attr,
      size,
      title
    } = props, svgProps = _objectWithoutProperties(props, _excluded);
    var computedSize = size || conf.size || "1em";
    var className;
    if (conf.className) className = conf.className;
    if (props.className) className = (className ? className + " " : "") + props.className;
    return /* @__PURE__ */ React.createElement("svg", _extends({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, conf.attr, attr, svgProps, {
      className,
      style: _objectSpread(_objectSpread({
        color: props.color || conf.color
      }, conf.style), props.style),
      height: computedSize,
      width: computedSize,
      xmlns: "http://www.w3.org/2000/svg"
    }), title && /* @__PURE__ */ React.createElement("title", null, title), props.children);
  };
  return IconContext !== void 0 ? /* @__PURE__ */ React.createElement(IconContext.Consumer, null, (conf) => elem(conf)) : elem(DefaultContext);
}
function FaInstagram(props) {
  return GenIcon({ "attr": { "viewBox": "0 0 448 512" }, "child": [{ "tag": "path", "attr": { "d": "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" }, "child": [] }] })(props);
}
const STATS = [
  {
    label: "Patients Served",
    value: 1e4,
    suffix: "+",
    icon: Users,
    static: false
  },
  {
    label: "Patient Reviews",
    value: 863,
    suffix: "+",
    icon: Star,
    static: false
  },
  {
    label: "Specialist Doctors",
    value: 50,
    suffix: "+",
    icon: Shield,
    static: false
  },
  {
    label: "Emergency Care",
    value: 0,
    suffix: "24/7",
    icon: Zap,
    static: true
  }
];
const SERVICES = [
  {
    icon: Activity,
    title: "ICU & Critical Care",
    desc: "Advanced multi-parameter monitoring, ventilator support & round-the-clock critical care specialists."
  },
  {
    icon: Scissors,
    title: "Surgery & Trauma",
    desc: "State-of-the-art modular operation theatres for emergency and elective surgical procedures."
  },
  {
    icon: Brain,
    title: "Neurosurgery",
    desc: "Expert neurosurgeons for brain, spine, and peripheral nerve surgeries with precision imaging."
  },
  {
    icon: Baby,
    title: "Pediatrics & NICU",
    desc: "Dedicated neonatal intensive care unit with expert pediatric team for newborn emergencies."
  },
  {
    icon: Scissors,
    title: "Plastic Surgery",
    desc: "Reconstructive and cosmetic surgery by skilled plastic surgeons using latest techniques."
  },
  {
    icon: Heart,
    title: "Nephrology & Dialysis",
    desc: "Comprehensive kidney care with state-of-the-art dialysis facility available 7 days a week."
  },
  {
    icon: Shield,
    title: "Oncology & Chemo",
    desc: "Multidisciplinary cancer care including chemotherapy, targeted therapy, and supportive oncology."
  },
  {
    icon: Siren,
    title: "Emergency Care",
    desc: "24/7 emergency department with rapid response trauma team and advanced life support."
  }
];
const WHY_CHOOSE = [
  {
    icon: Siren,
    title: "24/7 Emergency Care",
    desc: "Our emergency department never closes. Rapid response trauma team available around the clock for any medical crisis.",
    accent: "#EF4444"
  },
  {
    icon: Users,
    title: "Expert Specialists",
    desc: "50+ highly experienced specialists across 15+ departments, ensuring you receive the best-in-class treatment.",
    accent: "#2DD4BF"
  },
  {
    icon: Activity,
    title: "State-of-the-Art ICU",
    desc: "Fully equipped multi-specialty ICU with advanced ventilators, monitors, and dedicated critical care physicians.",
    accent: "#F59E0B"
  }
];
const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    rating: 5,
    text: "Outstanding care! The doctors and nursing staff at Apple Maitreya Hospital were incredibly attentive. My mother's surgery went perfectly and the ICU team was exceptional. Highly recommend this hospital.",
    location: "Surat, Gujarat"
  },
  {
    name: "Rajesh Patel",
    rating: 5,
    text: "Best hospital in Surat! From admission to discharge, everything was smooth. The neurosurgery team saved my father's life. Clean facilities, modern equipment, and compassionate staff.",
    location: "Surat, Gujarat"
  },
  {
    name: "Meera Desai",
    rating: 4,
    text: "Brought my son to the NICU and the pediatric team was amazing. They explained everything clearly and provided 24/7 care. The hospital truly lives up to its motto of 'Partners in Hope, Health and Happiness'.",
    location: "Navsari, Gujarat"
  },
  {
    name: "Ankit Mehta",
    rating: 5,
    text: "Had an emergency at midnight and the response was immediate. The emergency department team was swift, professional, and caring. The dialysis unit is well-equipped. Very satisfied with the overall experience.",
    location: "Surat, Gujarat"
  },
  {
    name: "Kavitha Joshi",
    rating: 4,
    text: "Great hospital with highly skilled doctors. The oncology department team is compassionate and knowledgeable. The facilities are world-class and the staff makes you feel at home during difficult times.",
    location: "Bharuch, Gujarat"
  }
];
const GALLERY_IMAGES = [
  { src: "/assets/real-hospital-1.jpg", alt: "Apple Maitreya Hospital" },
  { src: "/assets/real-hospital-2.jpg", alt: "Hospital Ward" },
  { src: "/assets/real-hospital-3.jpg", alt: "Hospital Corridor" },
  { src: "/assets/real-hospital-5.jpg", alt: "Hospital Facility" },
  { src: "/assets/real-hospital-6.jpg", alt: "Reception Area" },
  { src: "/assets/real-hospital-7.jpg", alt: "Patient Care" },
  { src: "/assets/hospital-exterior-1.jpg", alt: "Hospital Exterior" },
  { src: "/assets/reception.jpg", alt: "Reception" }
];
const INSTAGRAM_ACCOUNTS = [
  {
    handle: "@applehospital5",
    url: "https://instagram.com/applehospital5",
    desc: "Updates, events & health tips from Apple Maitreya Hospital.",
    ocid: "instagram-follow-1"
  },
  {
    handle: "@applemaitreyahospital",
    url: "https://instagram.com/applemaitreyahospital",
    desc: "Official page of Apple Maitreya Hospital, Surat.",
    ocid: "instagram-follow-2"
  }
];
function useInView(threshold = 0.2) {
  const ref = reactExports.useRef(null);
  const [inView, setInView] = reactExports.useState(false);
  reactExports.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, inView };
}
function useCountUp(target, active, duration = 1800) {
  const [count, setCount] = reactExports.useState(0);
  reactExports.useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (timestamp) => {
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
function StatCard({
  label,
  value,
  suffix,
  icon: Icon,
  active,
  static: isStatic
}) {
  const count = useCountUp(value, active && !isStatic);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card glass-card-hover float-card p-6 text-center flex flex-col items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-12 h-12 rounded-2xl flex items-center justify-center",
        style: {
          background: "rgba(45,212,191,0.12)",
          border: "1px solid rgba(45,212,191,0.25)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", style: { color: "#2DD4BF" } })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "font-display text-4xl font-bold",
        style: { color: "#F59E0B", fontFamily: "var(--font-display), serif" },
        children: isStatic ? suffix : `${count.toLocaleString()}${suffix}`
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-body text-sm text-muted-foreground tracking-wide", children: label })
  ] });
}
function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
  inView
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "glass-card glass-card-hover float-card p-6 flex flex-col gap-4 group cursor-pointer",
      style: {
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.6s ease-out ${index * 80}ms, transform 0.6s ease-out ${index * 80}ms`,
        border: "1px solid rgba(255,255,255,0.08)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110",
            style: {
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.2)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5", style: { color: "#2DD4BF" } })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-display font-semibold text-foreground mb-2 text-lg group-hover:text-teal-DEFAULT transition-colors duration-300",
              style: { fontFamily: "var(--font-display), serif" },
              children: title
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: desc })
        ] })
      ]
    }
  );
}
function TestimonialCarousel() {
  const [active, setActive] = reactExports.useState(0);
  const timerRef = reactExports.useRef(null);
  const go = reactExports.useCallback(
    (idx) => setActive(
      (idx % TESTIMONIALS.length + TESTIMONIALS.length) % TESTIMONIALS.length
    ),
    []
  );
  reactExports.useEffect(() => {
    timerRef.current = setInterval(
      () => setActive((a) => (a + 1) % TESTIMONIALS.length),
      4e3
    );
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);
  const t = TESTIMONIALS[active];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative max-w-3xl mx-auto",
      "data-ocid": "testimonials-carousel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "glass-card p-8 md:p-10 text-center",
            style: { animation: "fadeInUp 0.5s ease-out" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-1 mb-5", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "w-5 h-5",
                  style: {
                    color: i < t.rating ? "#F59E0B" : "rgba(255,255,255,0.2)",
                    fill: i < t.rating ? "#F59E0B" : "none"
                  }
                },
                `ts-star-${i}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "blockquote",
                {
                  className: "font-body text-lg text-foreground/90 leading-relaxed mb-6 italic",
                  style: { fontSize: "1.1rem" },
                  children: [
                    '"',
                    t.text,
                    '"'
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: t.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-sm text-muted-foreground", children: t.location })
              ] })
            ]
          },
          active
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 mt-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => go(active - 1),
              onKeyDown: (e) => e.key === "Enter" && go(active - 1),
              className: "w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:border-teal-DEFAULT/40",
              "aria-label": "Previous testimonial",
              "data-ocid": "testimonial-prev",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: TESTIMONIALS.map((_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => go(i),
              onKeyDown: (e) => e.key === "Enter" && go(i),
              className: "rounded-full transition-all duration-300",
              style: {
                width: i === active ? "24px" : "8px",
                height: "8px",
                background: i === active ? "#2DD4BF" : "rgba(255,255,255,0.2)"
              },
              "aria-label": `Testimonial ${i + 1}`,
              "data-ocid": `testimonial-dot-${i}`
            },
            `dot-${TESTIMONIALS[i].name}`
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => go(active + 1),
              onKeyDown: (e) => e.key === "Enter" && go(active + 1),
              className: "w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:border-teal-DEFAULT/40",
              "aria-label": "Next testimonial",
              "data-ocid": "testimonial-next",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4" })
            }
          )
        ] })
      ]
    }
  );
}
function Home() {
  const [scrollY, setScrollY] = reactExports.useState(0);
  reactExports.useEffect(() => {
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
  const scrollToStats = reactExports.useCallback(() => {
    var _a;
    (_a = document.getElementById("stats")) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { style: { backgroundColor: "#0D0F0E" }, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        className: "relative min-h-screen flex flex-col items-center justify-center overflow-hidden",
        style: { paddingTop: "80px" },
        "data-ocid": "hero-section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 will-change-transform",
              style: {
                backgroundImage: "url('/assets/hospital-exterior-1.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                transform: `translateY(${scrollY * 0.35}px) scale(1.15)`,
                filter: "brightness(0.35)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "linear-gradient(180deg, rgba(13,15,14,0.5) 0%, rgba(13,15,14,0.2) 40%, rgba(13,15,14,0.75) 80%, rgba(13,15,14,1) 100%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none",
              style: {
                background: "radial-gradient(ellipse, rgba(45,212,191,0.08) 0%, transparent 70%)",
                filter: "blur(60px)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 flex flex-col items-center text-center px-4 gap-6 max-w-5xl mx-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "w-24 h-24 rounded-full overflow-hidden ring-2 ring-teal-DEFAULT/50",
                style: {
                  boxShadow: "0 0 40px rgba(45,212,191,0.35), 0 0 80px rgba(45,212,191,0.12)",
                  animation: "logoPulse 3s ease-in-out infinite"
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/hospital-logo.jpg",
                    alt: "Apple Maitreya Hospital Logo",
                    className: "w-full h-full object-cover"
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "glass-card flex items-center gap-2 px-4 py-2 rounded-full text-sm font-body",
                style: { border: "1px solid rgba(245,158,11,0.3)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Star,
                    {
                      className: "w-4 h-4",
                      style: { color: "#F59E0B", fill: "#F59E0B" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", style: { color: "#F59E0B" }, children: "4.3" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "· 863 Reviews" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "·" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#2DD4BF" }, children: "Multi Super Speciality" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h1",
              {
                className: "font-display font-bold leading-none",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                  textShadow: "0 2px 40px rgba(0,0,0,0.6)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Apple Maitreya" }),
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Hospital" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "font-body text-xl md:text-2xl font-medium",
                style: { color: "#2DD4BF", letterSpacing: "0.05em" },
                children: "Partners in Hope, Health and Happiness"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-body text-muted-foreground text-base md:text-lg tracking-widest uppercase", children: [
              "Multi Super Speciality Hospital",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "rgba(245,158,11,0.7)" }, children: "·" }),
              " Open 24/7"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col sm:flex-row gap-4 mt-2",
                "data-ocid": "hero-ctas",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/book", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "relative px-8 py-4 rounded-full font-body font-semibold text-base overflow-hidden",
                      style: {
                        background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                        color: "#0D0F0E",
                        boxShadow: "0 0 25px rgba(45,212,191,0.5), 0 4px 20px rgba(0,0,0,0.4)",
                        transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
                      },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.boxShadow = "0 0 45px rgba(45,212,191,0.7), 0 8px 30px rgba(0,0,0,0.5)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.boxShadow = "0 0 25px rgba(45,212,191,0.5), 0 4px 20px rgba(0,0,0,0.4)";
                        e.currentTarget.style.transform = "translateY(0)";
                      },
                      "data-ocid": "hero-book-btn",
                      children: "Book Appointment"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/consultation", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      className: "px-8 py-4 rounded-full font-body font-semibold text-base",
                      style: {
                        background: "rgba(245,158,11,0.12)",
                        border: "1.5px solid rgba(245,158,11,0.5)",
                        color: "#F59E0B",
                        backdropFilter: "blur(10px)",
                        boxShadow: "0 0 20px rgba(245,158,11,0.2)",
                        transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)"
                      },
                      onMouseEnter: (e) => {
                        e.currentTarget.style.boxShadow = "0 0 35px rgba(245,158,11,0.4)";
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.background = "rgba(245,158,11,0.18)";
                      },
                      onMouseLeave: (e) => {
                        e.currentTarget.style.boxShadow = "0 0 20px rgba(245,158,11,0.2)";
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.background = "rgba(245,158,11,0.12)";
                      },
                      "data-ocid": "hero-consult-btn",
                      children: "Online Consultation"
                    }
                  ) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer bg-transparent border-0 outline-none",
              onClick: scrollToStats,
              onKeyDown: (e) => e.key === "Enter" && scrollToStats(),
              style: { animation: "bounceDown 2s ease-in-out infinite" },
              "data-ocid": "hero-scroll-indicator",
              "aria-label": "Scroll to content",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-muted-foreground tracking-widest uppercase", children: "Explore" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "w-5 h-5 text-muted-foreground" })
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "stats",
        ref: statsRef,
        className: "section-pad",
        style: { background: "rgba(13,15,14,0.98)" },
        "data-ocid": "stats-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "font-body text-xs tracking-widest uppercase mb-4",
                style: {
                  background: "rgba(45,212,191,0.1)",
                  border: "1px solid rgba(45,212,191,0.25)",
                  color: "#2DD4BF"
                },
                children: "By the Numbers"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "font-display font-bold text-foreground",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem"
                },
                children: [
                  "Trusted by ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Thousands" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-5", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(StatCard, { ...s, active: statsInView }, s.label)) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: servicesRef,
        className: "section-pad",
        style: {
          background: "linear-gradient(180deg, rgba(13,15,14,0.98) 0%, rgba(13,20,18,0.99) 100%)"
        },
        "data-ocid": "services-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-14", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "font-body text-xs tracking-widest uppercase mb-4",
                style: {
                  background: "rgba(45,212,191,0.1)",
                  border: "1px solid rgba(45,212,191,0.25)",
                  color: "#2DD4BF"
                },
                children: "Our Specialities"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "font-display font-bold text-foreground mb-4",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem"
                },
                children: [
                  "World-Class",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Medical Services" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground max-w-xl mx-auto", children: "Comprehensive healthcare across 15+ specialities with advanced technology and compassionate doctors." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: SERVICES.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ServiceCard,
            {
              ...s,
              index: i,
              inView: servicesInView
            },
            s.title
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/services", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              className: "font-body font-semibold rounded-full px-8 py-5 transition-all duration-500",
              style: {
                background: "rgba(45,212,191,0.1)",
                border: "1.5px solid rgba(45,212,191,0.4)",
                color: "#2DD4BF",
                boxShadow: "0 0 20px rgba(45,212,191,0.12)"
              },
              onMouseEnter: (e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(45,212,191,0.18)";
                el.style.boxShadow = "0 0 30px rgba(45,212,191,0.3)";
                el.style.transform = "translateY(-2px)";
              },
              onMouseLeave: (e) => {
                const el = e.currentTarget;
                el.style.background = "rgba(45,212,191,0.1)";
                el.style.boxShadow = "0 0 20px rgba(45,212,191,0.12)";
                el.style.transform = "translateY(0)";
              },
              "data-ocid": "view-all-services-btn",
              children: "View All Services →"
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: whyRef,
        className: "section-pad",
        style: { background: "rgba(10,13,12,1)" },
        "data-ocid": "why-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-14 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "relative rounded-3xl overflow-hidden",
              style: {
                opacity: whyInView ? 1 : 0,
                transform: whyInView ? "translateX(0)" : "translateX(-40px)",
                transition: "opacity 0.8s ease-out, transform 0.8s ease-out"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/real-hospital-10.jpg",
                    alt: "Apple Maitreya Hospital Facility",
                    className: "w-full object-cover",
                    style: { height: "420px" },
                    onError: (e) => {
                      e.currentTarget.src = "/assets/reception.jpg";
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute inset-0",
                    style: {
                      background: "linear-gradient(135deg, rgba(45,212,191,0.15) 0%, transparent 60%)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "absolute bottom-6 left-6 glass-card px-5 py-3 flex items-center gap-3",
                    style: { border: "1px solid rgba(245,158,11,0.3)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Star,
                        {
                          className: "w-4 h-4",
                          style: { color: "#F59E0B", fill: "#F59E0B" }
                        },
                        `why-star-${i}`
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground text-sm", children: "4.3 Rating" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground", children: "863+ Verified Reviews" })
                      ] })
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              style: {
                opacity: whyInView ? 1 : 0,
                transform: whyInView ? "translateX(0)" : "translateX(40px)",
                transition: "opacity 0.8s ease-out 0.2s, transform 0.8s ease-out 0.2s"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    className: "font-body text-xs tracking-widest uppercase mb-4",
                    style: {
                      background: "rgba(245,158,11,0.1)",
                      border: "1px solid rgba(245,158,11,0.3)",
                      color: "#F59E0B"
                    },
                    children: "Why Choose Us"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "h2",
                  {
                    className: "font-display font-bold text-foreground mb-4",
                    style: {
                      fontFamily: "var(--font-display), serif",
                      fontSize: "2.25rem"
                    },
                    children: [
                      "Excellence in",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Every Detail" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground mb-8 leading-relaxed", children: "Apple Maitreya Hospital is committed to delivering the highest standard of medical care with compassion, precision, and cutting-edge technology." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-5", children: WHY_CHOOSE.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex gap-4 group",
                    style: {
                      opacity: whyInView ? 1 : 0,
                      transform: whyInView ? "translateY(0)" : "translateY(20px)",
                      transition: `opacity 0.6s ease-out ${0.3 + i * 0.12}s, transform 0.6s ease-out ${0.3 + i * 0.12}s`
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110",
                          style: {
                            background: `${item.accent}18`,
                            border: `1px solid ${item.accent}35`
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            item.icon,
                            {
                              className: "w-5 h-5",
                              style: { color: item.accent }
                            }
                          )
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h3",
                          {
                            className: "font-display font-semibold text-foreground mb-1",
                            style: { fontFamily: "var(--font-display), serif" },
                            children: item.title
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: item.desc })
                      ] })
                    ]
                  },
                  item.title
                )) })
              ]
            }
          )
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: galleryRef,
        className: "section-pad",
        style: { background: "rgba(13,15,14,0.98)" },
        "data-ocid": "gallery-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-6xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "font-body text-xs tracking-widest uppercase mb-4",
                style: {
                  background: "rgba(45,212,191,0.1)",
                  border: "1px solid rgba(45,212,191,0.25)",
                  color: "#2DD4BF"
                },
                children: "Photo Gallery"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "font-display font-bold text-foreground",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem"
                },
                children: [
                  "Inside Our",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "World-Class Facility" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-3", children: GALLERY_IMAGES.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "relative rounded-2xl overflow-hidden group cursor-pointer p-0 border-0 bg-transparent",
              style: {
                aspectRatio: "1",
                opacity: galleryInView ? 1 : 0,
                transform: galleryInView ? "scale(1)" : "scale(0.95)",
                transition: `opacity 0.6s ease-out ${i * 60}ms, transform 0.6s ease-out ${i * 60}ms`
              },
              onClick: () => window.open(img.src, "_blank"),
              "aria-label": `View ${img.alt}`,
              "data-ocid": `gallery-img-${i}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: img.src,
                    alt: img.alt,
                    className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                    onError: (e) => {
                      e.currentTarget.src = "/assets/hospital-exterior-1.jpg";
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-body", children: "View" }) })
              ]
            },
            img.src
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/gallery", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              className: "font-body text-muted-foreground hover:text-foreground",
              "data-ocid": "view-gallery-btn",
              children: "View Full Gallery →"
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: testimonialsRef,
        className: "section-pad",
        style: {
          background: "linear-gradient(180deg, rgba(10,13,12,1) 0%, rgba(13,20,18,1) 100%)"
        },
        "data-ocid": "testimonials-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-5xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "font-body text-xs tracking-widest uppercase mb-4",
                style: {
                  background: "rgba(245,158,11,0.1)",
                  border: "1px solid rgba(245,158,11,0.3)",
                  color: "#F59E0B"
                },
                children: "Patient Stories"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "font-display font-bold text-foreground mb-3",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem"
                },
                children: [
                  "What Our ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-gold", children: "Patients Say" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mt-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex", children: [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Star,
                {
                  className: "w-5 h-5",
                  style: {
                    color: i < 4 ? "#F59E0B" : "rgba(245,158,11,0.4)",
                    fill: i < 4 ? "#F59E0B" : "none"
                  }
                },
                `avg-star-${i}`
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: "font-display font-bold text-2xl",
                  style: {
                    color: "#F59E0B",
                    fontFamily: "var(--font-display), serif"
                  },
                  children: "4.3"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-muted-foreground", children: "average rating · 863 reviews" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              style: {
                opacity: testimonialsInView ? 1 : 0,
                transform: testimonialsInView ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.7s ease-out, transform 0.7s ease-out"
              },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(TestimonialCarousel, {})
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/reviews", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              className: "font-body text-muted-foreground hover:text-foreground",
              "data-ocid": "view-reviews-btn",
              children: "Read All Reviews →"
            }
          ) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        ref: instagramRef,
        className: "section-pad",
        style: { background: "rgba(13,15,14,0.98)" },
        "data-ocid": "instagram-section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto max-w-4xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-12", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                className: "font-body text-xs tracking-widest uppercase mb-4",
                style: {
                  background: "rgba(168,85,247,0.12)",
                  border: "1px solid rgba(168,85,247,0.3)",
                  color: "#a855f7"
                },
                children: "Social Media"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "h2",
              {
                className: "font-display font-bold text-foreground",
                style: {
                  fontFamily: "var(--font-display), serif",
                  fontSize: "2.5rem"
                },
                children: [
                  "Follow Us on",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      style: {
                        background: "linear-gradient(135deg, #f9a8d4 0%, #a855f7 50%, #fb923c 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text"
                      },
                      children: "Instagram"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-muted-foreground mt-3", children: "Stay updated with our latest news, health tips, and hospital updates." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: INSTAGRAM_ACCOUNTS.map((acc, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card float-card p-6 flex flex-col gap-4",
              style: {
                border: "1px solid rgba(168,85,247,0.2)",
                opacity: instagramInView ? 1 : 0,
                transform: instagramInView ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.6s ease-out ${i * 0.15}s, transform 0.6s ease-out ${i * 0.15}s`
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-14 h-14 rounded-2xl flex items-center justify-center",
                      style: {
                        background: "linear-gradient(135deg, #f9a8d4, #a855f7, #fb923c)"
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(FaInstagram, { className: "w-7 h-7 text-white" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-display font-semibold text-lg text-foreground",
                        style: { fontFamily: "var(--font-display), serif" },
                        children: acc.handle
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-xs text-muted-foreground", children: "Apple Maitreya Hospital" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: acc.desc }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "a",
                  {
                    href: acc.url,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-flex items-center justify-center gap-2 py-3 rounded-full font-body font-semibold text-sm transition-all duration-500",
                    style: {
                      background: "linear-gradient(135deg, rgba(249,168,212,0.15), rgba(168,85,247,0.15), rgba(251,146,60,0.15))",
                      border: "1.5px solid rgba(168,85,247,0.35)",
                      color: "#c084fc"
                    },
                    onMouseEnter: (e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, rgba(249,168,212,0.25), rgba(168,85,247,0.25), rgba(251,146,60,0.25))";
                      e.currentTarget.style.transform = "translateY(-2px)";
                    },
                    onMouseLeave: (e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, rgba(249,168,212,0.15), rgba(168,85,247,0.15), rgba(251,146,60,0.15))";
                      e.currentTarget.style.transform = "translateY(0)";
                    },
                    "data-ocid": acc.ocid,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(FaInstagram, { className: "w-4 h-4" }),
                      "Follow ",
                      acc.handle
                    ]
                  }
                )
              ]
            },
            acc.handle
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "section-pad-sm",
        style: {
          background: "linear-gradient(135deg, rgba(13,20,18,1) 0%, rgba(10,15,13,1) 100%)",
          borderTop: "1px solid rgba(45,212,191,0.12)",
          borderBottom: "1px solid rgba(45,212,191,0.12)"
        },
        "data-ocid": "contact-strip",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto max-w-6xl", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapPin,
              {
                className: "w-5 h-5 mt-0.5 shrink-0",
                style: { color: "#2DD4BF" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "font-display font-semibold text-foreground text-sm mb-1",
                  style: { fontFamily: "var(--font-display), serif" },
                  children: "Our Location"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-body text-sm text-muted-foreground leading-relaxed", children: "5RMJ+6PQ, Udhna Darwaja, Ring Rd, beside Passport Office, Aman Nagar, Surat, Gujarat 395002" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "https://maps.google.com/?q=Apple+Maitreya+Hospital+Udhna+Darwaja+Surat",
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex items-center gap-1 font-body text-xs mt-2 transition-colors duration-300",
                  style: { color: "#2DD4BF" },
                  "data-ocid": "get-directions-btn",
                  children: "Get Directions →"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col items-center text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "glass-card px-6 py-4 rounded-2xl flex flex-col items-center gap-1",
              style: {
                border: "1px solid rgba(239,68,68,0.35)",
                boxShadow: "0 0 25px rgba(239,68,68,0.12)"
              },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CircleAlert,
                    {
                      className: "w-4 h-4",
                      style: { color: "#EF4444" }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-muted-foreground uppercase tracking-widest", children: "Emergency" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "tel:+919727700600",
                    className: "font-display font-bold text-2xl hover:opacity-80 transition-opacity duration-300",
                    style: {
                      color: "#EF4444",
                      fontFamily: "var(--font-display), serif",
                      textShadow: "0 0 20px rgba(239,68,68,0.3)"
                    },
                    "data-ocid": "emergency-phone-btn",
                    children: "+91 9727 700 600"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-body text-xs text-muted-foreground", children: "Available 24/7" })
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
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
                  href: "tel:+919727700600",
                  className: "font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300",
                  "data-ocid": "phone-main-btn",
                  children: "+91 9727 700 600"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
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
                  href: "tel:+912612521000",
                  className: "font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300",
                  "data-ocid": "phone-secondary-btn",
                  children: "+91 261 252 1000"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/contact", className: "mt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                className: "font-body text-sm rounded-full px-5 font-semibold",
                style: {
                  background: "linear-gradient(135deg, #2DD4BF, #0D9488)",
                  color: "#0D0F0E"
                },
                "data-ocid": "contact-us-btn",
                children: "Contact Us"
              }
            ) })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("style", { children: `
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
      ` })
  ] });
}
export {
  Home as default
};
