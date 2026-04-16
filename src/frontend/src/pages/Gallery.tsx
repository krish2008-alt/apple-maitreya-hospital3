import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Play,
  X,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";

type Category = "All" | "Exterior" | "Reception" | "ICU & Wards" | "Facilities";

interface GalleryImage {
  src: string;
  title: string;
  category: Exclude<Category, "All">;
}

const GALLERY_IMAGES: GalleryImage[] = [
  // Exterior
  {
    src: "/assets/hospital-exterior-1.jpg",
    title: "Hospital Building — Main Entrance",
    category: "Exterior",
  },
  {
    src: "/assets/hospital-exterior-2.jpg",
    title: "Hospital Complex — Front View",
    category: "Exterior",
  },
  {
    src: "/assets/entrance.jpg",
    title: "Hospital Entrance — Apple Maitreya",
    category: "Exterior",
  },
  // Reception
  {
    src: "/assets/reception.jpg",
    title: "Reception & Waiting Area",
    category: "Reception",
  },
  // ICU & Wards
  {
    src: "/assets/icu-ward.jpg",
    title: "ICU Ward — Critical Care Unit",
    category: "ICU & Wards",
  },
  {
    src: "/assets/patient-ward-1.jpg",
    title: "Patient Ward — Recovery Suite",
    category: "ICU & Wards",
  },
  {
    src: "/assets/patient-ward-2.jpg",
    title: "Dialysis & Patient Room",
    category: "ICU & Wards",
  },
  {
    src: "/assets/general-ward-1.jpg",
    title: "General Ward",
    category: "ICU & Wards",
  },
  {
    src: "/assets/general-ward-2.jpg",
    title: "Medical Facility",
    category: "ICU & Wards",
  },
  // Facilities
  {
    src: "/assets/billing-notice.jpg",
    title: "Room Tariff & Billing",
    category: "Facilities",
  },
  {
    src: "/assets/dr-trivedi.jpg",
    title: "Dr. Aroon Trivedi — Pediatric Surgeon",
    category: "Facilities",
  },
  {
    src: "/assets/dr-jain.jpg",
    title: "Dr. K.C. Jain — Neurosurgeon",
    category: "Facilities",
  },
  {
    src: "/assets/dr-ashutosh.jpg",
    title: "Dr. Ashutosh Shah — Plastic Surgeon",
    category: "Facilities",
  },
];

const VIDEO_CARDS = [
  {
    title: "Hospital Tour",
    duration: "0:30",
    thumbnail: "/assets/icu-ward.jpg",
  },
  {
    title: "Patient Success Story",
    duration: "0:08",
    thumbnail: "/assets/reception.jpg",
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Exterior",
  "Reception",
  "ICU & Wards",
  "Facilities",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const openLightbox = useCallback((globalIndex: number) => {
    setLightboxIndex(globalIndex);
  }, []);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goPrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  const goNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  }, [lightboxIndex, filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxIndex, closeLightbox, goPrev, goNext]);

  const activeLightboxImage =
    lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <div
      className="min-h-screen grain-overlay"
      style={{ backgroundColor: "#0D0F0E" }}
    >
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 0%, rgba(45,212,191,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center justify-center gap-2 mb-5">
              <ImageIcon className="w-5 h-5" style={{ color: "#2DD4BF" }} />
              <span
                className="text-sm font-semibold uppercase tracking-widest"
                style={{ color: "#2DD4BF" }}
              >
                Photo Gallery
              </span>
            </div>
            <h1 className="heading-hero mb-5 text-foreground">
              Hospital <span className="text-gradient-teal">Gallery</span>
            </h1>
            <p className="body-lg text-muted-foreground max-w-xl mx-auto">
              A glimpse into our world-class facilities and dedicated care
              environment
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-6xl mx-auto px-4 pb-10">
        <motion.div
          className="flex flex-wrap gap-3 justify-center"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat}
              data-ocid={`gallery-filter-${cat.toLowerCase().replace(/\s+/g, "-").replace(/&/g, "and")}`}
              onClick={() => {
                setActiveCategory(cat);
                setLightboxIndex(null);
              }}
              className="transition-smooth px-5 py-2 rounded-full text-sm font-semibold border"
              style={{
                backgroundColor:
                  activeCategory === cat ? "#2DD4BF" : "rgba(45,212,191,0.06)",
                borderColor:
                  activeCategory === cat ? "#2DD4BF" : "rgba(45,212,191,0.2)",
                color: activeCategory === cat ? "#0D0F0E" : "#2DD4BF",
                boxShadow:
                  activeCategory === cat
                    ? "0 0 18px rgba(45,212,191,0.4)"
                    : "none",
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((img, idx) => (
              <motion.div
                key={img.src}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group relative overflow-hidden cursor-pointer rounded-2xl"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                }}
                onClick={() => openLightbox(idx)}
                data-ocid={`gallery-image-${idx}`}
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(13,15,14,0.92) 0%, rgba(13,15,14,0.4) 60%, transparent 100%)",
                  }}
                >
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <Badge
                        className="mb-1.5 text-xs"
                        style={{
                          background: "rgba(45,212,191,0.15)",
                          color: "#2DD4BF",
                          border: "1px solid rgba(45,212,191,0.3)",
                        }}
                      >
                        {img.category}
                      </Badge>
                      <p className="text-foreground font-semibold text-sm leading-snug line-clamp-2">
                        {img.title}
                      </p>
                    </div>
                    <div
                      className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center glow-teal"
                      style={{
                        background: "rgba(45,212,191,0.2)",
                        border: "1px solid rgba(45,212,191,0.4)",
                      }}
                    >
                      <ZoomIn
                        className="w-4 h-4"
                        style={{ color: "#2DD4BF" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No images in this category yet.</p>
          </div>
        )}
      </section>

      {/* Divider */}
      <div className="divider-teal max-w-6xl mx-auto mb-16" />

      {/* Video Section */}
      <section className="max-w-6xl mx-auto px-4 pb-24">
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg text-foreground mb-3">
            Video <span className="text-gradient-teal">Tours</span>
          </h2>
          <p className="text-muted-foreground body-md">
            Experience Apple Maitreya Hospital through our video stories
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {VIDEO_CARDS.map((video, idx) => (
            <motion.div
              key={video.title}
              className="group relative overflow-hidden rounded-2xl cursor-pointer float-card"
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                background: "rgba(255,255,255,0.03)",
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              data-ocid={`video-card-${idx}`}
            >
              <div className="aspect-video overflow-hidden relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 brightness-50"
                  loading="lazy"
                />

                {/* Play button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center transition-smooth group-hover:scale-110"
                    style={{
                      background: "rgba(45,212,191,0.2)",
                      border: "2px solid rgba(45,212,191,0.5)",
                      boxShadow: "0 0 30px rgba(45,212,191,0.35)",
                    }}
                  >
                    <Play
                      className="w-6 h-6 ml-1"
                      style={{ color: "#2DD4BF" }}
                      fill="#2DD4BF"
                    />
                  </div>
                  <span
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(45,212,191,0.15)",
                      border: "1px solid rgba(45,212,191,0.3)",
                      color: "#2DD4BF",
                    }}
                  >
                    Videos coming soon
                  </span>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {video.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Duration: {video.duration}
                  </p>
                </div>
                <Badge
                  className="text-xs"
                  style={{
                    background: "rgba(245,158,11,0.12)",
                    color: "#F59E0B",
                    border: "1px solid rgba(245,158,11,0.3)",
                  }}
                >
                  Coming Soon
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activeLightboxImage && lightboxIndex !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(13,15,14,0.95)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            data-ocid="lightbox-overlay"
          >
            {/* Glassmorphism panel */}
            <motion.div
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden"
              style={{
                background: "rgba(20,24,22,0.92)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(45,212,191,0.2)",
                boxShadow:
                  "0 0 60px rgba(45,212,191,0.1), 0 40px 80px rgba(0,0,0,0.7)",
              }}
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image */}
              <div className="max-h-[65vh] flex items-center justify-center overflow-hidden bg-black/40">
                <motion.img
                  key={activeLightboxImage.src}
                  src={activeLightboxImage.src}
                  alt={activeLightboxImage.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                />
              </div>

              {/* Info bar */}
              <div className="p-5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <Badge
                    className="mb-1 text-xs"
                    style={{
                      background: "rgba(45,212,191,0.15)",
                      color: "#2DD4BF",
                      border: "1px solid rgba(45,212,191,0.3)",
                    }}
                  >
                    {activeLightboxImage.category}
                  </Badge>
                  <p className="text-foreground font-semibold truncate">
                    {activeLightboxImage.title}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {lightboxIndex + 1} / {filtered.length}
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full transition-smooth hover:bg-white/10"
                    onClick={goPrev}
                    aria-label="Previous image"
                    data-ocid="lightbox-prev"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full transition-smooth hover:bg-white/10"
                    onClick={goNext}
                    aria-label="Next image"
                    data-ocid="lightbox-next"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Close button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                data-ocid="lightbox-close"
                className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-smooth hover:bg-white/15"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <X className="w-4 h-4 text-foreground" />
              </button>
            </motion.div>

            {/* Large-screen side arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous image"
              data-ocid="lightbox-prev-side"
              className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-smooth"
              style={{
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.3)",
              }}
            >
              <ChevronLeft className="w-6 h-6" style={{ color: "#2DD4BF" }} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next image"
              data-ocid="lightbox-next-side"
              className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full items-center justify-center transition-smooth"
              style={{
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.3)",
              }}
            >
              <ChevronRight className="w-6 h-6" style={{ color: "#2DD4BF" }} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
