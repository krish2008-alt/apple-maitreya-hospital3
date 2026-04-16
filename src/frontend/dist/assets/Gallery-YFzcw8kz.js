import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, B as Button, X } from "./index-DVJMOf0A.js";
import { B as Badge } from "./badge-kmOMeq_7.js";
import { m as motion } from "./proxy-DPEd0mO_.js";
import { I as Image } from "./image-Bfz9rcdZ.js";
import { A as AnimatePresence } from "./index-D-i3JOf8.js";
import { C as ChevronLeft } from "./chevron-left-BuV01RG-.js";
import { C as ChevronRight } from "./chevron-right-DKcl1qXx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65", key: "13gj7c" }],
  ["line", { x1: "11", x2: "11", y1: "8", y2: "14", key: "1vmskp" }],
  ["line", { x1: "8", x2: "14", y1: "11", y2: "11", key: "durymu" }]
];
const ZoomIn = createLucideIcon("zoom-in", __iconNode);
const GALLERY_IMAGES = [
  // Exterior
  {
    src: "/assets/hospital-exterior-1.jpg",
    title: "Hospital Building — Main Entrance",
    category: "Exterior"
  },
  {
    src: "/assets/hospital-exterior-2.jpg",
    title: "Hospital Complex — Front View",
    category: "Exterior"
  },
  {
    src: "/assets/entrance.jpg",
    title: "Hospital Entrance — Apple Maitreya",
    category: "Exterior"
  },
  // Reception
  {
    src: "/assets/reception.jpg",
    title: "Reception & Waiting Area",
    category: "Reception"
  },
  // ICU & Wards
  {
    src: "/assets/icu-ward.jpg",
    title: "ICU Ward — Critical Care Unit",
    category: "ICU & Wards"
  },
  {
    src: "/assets/patient-ward-1.jpg",
    title: "Patient Ward — Recovery Suite",
    category: "ICU & Wards"
  },
  {
    src: "/assets/patient-ward-2.jpg",
    title: "Dialysis & Patient Room",
    category: "ICU & Wards"
  },
  {
    src: "/assets/general-ward-1.jpg",
    title: "General Ward",
    category: "ICU & Wards"
  },
  {
    src: "/assets/general-ward-2.jpg",
    title: "Medical Facility",
    category: "ICU & Wards"
  },
  // Facilities
  {
    src: "/assets/billing-notice.jpg",
    title: "Room Tariff & Billing",
    category: "Facilities"
  },
  {
    src: "/assets/dr-trivedi.jpg",
    title: "Dr. Aroon Trivedi — Pediatric Surgeon",
    category: "Facilities"
  },
  {
    src: "/assets/dr-jain.jpg",
    title: "Dr. K.C. Jain — Neurosurgeon",
    category: "Facilities"
  },
  {
    src: "/assets/dr-ashutosh.jpg",
    title: "Dr. Ashutosh Shah — Plastic Surgeon",
    category: "Facilities"
  }
];
const VIDEO_CARDS = [
  {
    title: "Hospital Tour",
    duration: "0:30",
    thumbnail: "/assets/icu-ward.jpg"
  },
  {
    title: "Patient Success Story",
    duration: "0:08",
    thumbnail: "/assets/reception.jpg"
  }
];
const CATEGORIES = [
  "All",
  "Exterior",
  "Reception",
  "ICU & Wards",
  "Facilities"
];
function Gallery() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [lightboxIndex, setLightboxIndex] = reactExports.useState(null);
  const filtered = activeCategory === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === activeCategory);
  const openLightbox = reactExports.useCallback((globalIndex) => {
    setLightboxIndex(globalIndex);
  }, []);
  const closeLightbox = reactExports.useCallback(() => setLightboxIndex(null), []);
  const goPrev = reactExports.useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);
  const goNext = reactExports.useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);
  reactExports.useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);
  const activeLightboxImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "min-h-screen grain-overlay",
      style: { backgroundColor: "#0D0F0E" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden pt-32 pb-20 px-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0 pointer-events-none",
              style: {
                background: "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(45,212,191,0.12) 0%, transparent 70%)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-6xl mx-auto text-center relative z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { duration: 0.7, ease: "easeOut" },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-5 h-5", style: { color: "#2DD4BF" } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-sm font-semibold uppercase tracking-widest",
                      style: { color: "#2DD4BF" },
                      children: "Photo Gallery"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "heading-hero mb-5 text-foreground", children: [
                  "Hospital ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Gallery" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "body-lg text-muted-foreground max-w-xl mx-auto", children: "A glimpse into our world-class facilities and dedicated care environment" })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "max-w-6xl mx-auto px-4 pb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "flex flex-wrap gap-3 justify-center",
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.2 },
            children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `gallery-filter-${cat.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`,
                onClick: () => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                },
                className: "transition-smooth px-5 py-2 rounded-full text-sm font-semibold border",
                style: {
                  backgroundColor: activeCategory === cat ? "#2DD4BF" : "rgba(45,212,191,0.06)",
                  borderColor: activeCategory === cat ? "#2DD4BF" : "rgba(45,212,191,0.2)",
                  color: activeCategory === cat ? "#0D0F0E" : "#2DD4BF",
                  boxShadow: activeCategory === cat ? "0 0 18px rgba(45,212,191,0.4)" : "none"
                },
                children: cat
              },
              cat
            ))
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-6xl mx-auto px-4 pb-20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
              layout: true,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: filtered.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  layout: true,
                  initial: { opacity: 0, scale: 0.95 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.9 },
                  transition: { duration: 0.4, delay: idx * 0.04 },
                  className: "group relative overflow-hidden cursor-pointer rounded-2xl",
                  style: {
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)"
                  },
                  onClick: () => openLightbox(idx),
                  "data-ocid": `gallery-image-${idx}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: img.src,
                        alt: img.title,
                        className: "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105",
                        loading: "lazy"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-smooth",
                        style: {
                          background: "linear-gradient(to top, rgba(13,15,14,0.92) 0%, rgba(13,15,14,0.4) 60%, transparent 100%)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              Badge,
                              {
                                className: "mb-1.5 text-xs",
                                style: {
                                  background: "rgba(45,212,191,0.15)",
                                  color: "#2DD4BF",
                                  border: "1px solid rgba(45,212,191,0.3)"
                                },
                                children: img.category
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-sm leading-snug line-clamp-2", children: img.title })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center glow-teal",
                              style: {
                                background: "rgba(45,212,191,0.2)",
                                border: "1px solid rgba(45,212,191,0.4)"
                              },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                ZoomIn,
                                {
                                  className: "w-4 h-4",
                                  style: { color: "#2DD4BF" }
                                }
                              )
                            }
                          )
                        ] })
                      }
                    )
                  ]
                },
                img.src
              )) })
            }
          ),
          filtered.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-20 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { className: "w-12 h-12 mx-auto mb-4 opacity-30" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "No images in this category yet." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divider-teal max-w-6xl mx-auto mb-16" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-6xl mx-auto px-4 pb-24", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "text-center mb-10",
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.6 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "heading-lg text-foreground mb-3", children: [
                  "Video ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-gradient-teal", children: "Tours" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground body-md", children: "Experience Apple Maitreya Hospital through our video stories" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6", children: VIDEO_CARDS.map((video, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              className: "group relative overflow-hidden rounded-2xl cursor-pointer float-card",
              style: {
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)"
              },
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { duration: 0.5, delay: idx * 0.15 },
              "data-ocid": `video-card-${idx}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "aspect-video overflow-hidden relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: video.thumbnail,
                      alt: video.title,
                      className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-50",
                      loading: "lazy"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "w-16 h-16 rounded-full flex items-center justify-center transition-smooth group-hover:scale-110",
                        style: {
                          background: "rgba(45,212,191,0.2)",
                          border: "2px solid rgba(45,212,191,0.5)",
                          boxShadow: "0 0 30px rgba(45,212,191,0.35)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Play,
                          {
                            className: "w-6 h-6 ml-1",
                            style: { color: "#2DD4BF" },
                            fill: "#2DD4BF"
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs font-semibold px-3 py-1 rounded-full",
                        style: {
                          background: "rgba(45,212,191,0.15)",
                          border: "1px solid rgba(45,212,191,0.3)",
                          color: "#2DD4BF"
                        },
                        children: "Videos coming soon"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: video.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                      "Duration: ",
                      video.duration
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      className: "text-xs",
                      style: {
                        background: "rgba(245,158,11,0.12)",
                        color: "#F59E0B",
                        border: "1px solid rgba(245,158,11,0.3)"
                      },
                      children: "Coming Soon"
                    }
                  )
                ] })
              ]
            },
            video.title
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: activeLightboxImage && lightboxIndex !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            className: "fixed inset-0 z-50 flex items-center justify-center p-4",
            style: { backgroundColor: "rgba(13,15,14,0.95)" },
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            transition: { duration: 0.25 },
            onClick: closeLightbox,
            "data-ocid": "lightbox-overlay",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  className: "relative max-w-4xl w-full rounded-2xl overflow-hidden",
                  style: {
                    background: "rgba(20,24,22,0.92)",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    border: "1px solid rgba(45,212,191,0.2)",
                    boxShadow: "0 0 60px rgba(45,212,191,0.1), 0 40px 80px rgba(0,0,0,0.7)"
                  },
                  initial: { scale: 0.92, opacity: 0, y: 20 },
                  animate: { scale: 1, opacity: 1, y: 0 },
                  exit: { scale: 0.92, opacity: 0, y: 10 },
                  transition: { duration: 0.3, ease: "easeOut" },
                  onClick: (e) => e.stopPropagation(),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-h-[65vh] flex items-center justify-center overflow-hidden bg-black/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      motion.img,
                      {
                        src: activeLightboxImage.src,
                        alt: activeLightboxImage.title,
                        className: "max-h-[65vh] w-auto max-w-full object-contain",
                        initial: { opacity: 0, scale: 0.97 },
                        animate: { opacity: 1, scale: 1 },
                        transition: { duration: 0.25 }
                      },
                      activeLightboxImage.src
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 flex items-center justify-between gap-4", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            className: "mb-1 text-xs",
                            style: {
                              background: "rgba(45,212,191,0.15)",
                              color: "#2DD4BF",
                              border: "1px solid rgba(45,212,191,0.3)"
                            },
                            children: activeLightboxImage.category
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold truncate", children: activeLightboxImage.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                          lightboxIndex + 1,
                          " / ",
                          filtered.length
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "rounded-full transition-smooth hover:bg-white/10",
                            onClick: goPrev,
                            "aria-label": "Previous image",
                            "data-ocid": "lightbox-prev",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5" })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Button,
                          {
                            variant: "ghost",
                            size: "icon",
                            className: "rounded-full transition-smooth hover:bg-white/10",
                            onClick: goNext,
                            "aria-label": "Next image",
                            "data-ocid": "lightbox-next",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5" })
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: closeLightbox,
                        "aria-label": "Close lightbox",
                        "data-ocid": "lightbox-close",
                        className: "absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-smooth hover:bg-white/15",
                        style: {
                          background: "rgba(255,255,255,0.08)",
                          border: "1px solid rgba(255,255,255,0.12)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-foreground" })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: (e) => {
                    e.stopPropagation();
                    goPrev();
                  },
                  "aria-label": "Previous image",
                  "data-ocid": "lightbox-prev-side",
                  className: "hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-smooth",
                  style: {
                    background: "rgba(45,212,191,0.1)",
                    border: "1px solid rgba(45,212,191,0.3)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-6 h-6", style: { color: "#2DD4BF" } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: (e) => {
                    e.stopPropagation();
                    goNext();
                  },
                  "aria-label": "Next image",
                  "data-ocid": "lightbox-next-side",
                  className: "hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-smooth",
                  style: {
                    background: "rgba(45,212,191,0.1)",
                    border: "1px solid rgba(45,212,191,0.3)"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-6 h-6", style: { color: "#2DD4BF" } })
                }
              )
            ]
          }
        ) })
      ]
    }
  );
}
export {
  Gallery as default
};
