import { useState, useCallback, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ScrollReveal } from "@/components/ScrollReveal";
import {
  PROJECTS,
  CATEGORY_LABELS,
  type Project,
  type ProjectCategory,
} from "@/config/portfolio";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Layers,
  Palette,
  Image as ImageIcon,
  FileText,
  Grid3X3,
} from "lucide-react";

type FilterCategory = "all" | ProjectCategory;

/* ──────────────────────────────────────────────────────────────────────
   Lightbox Component – fullscreen carousel with keyboard & touch support
   ────────────────────────────────────────────────────────────────────── */
interface LightboxProps {
  project: Project;
  onClose: () => void;
}

function Lightbox({ project, onClose }: LightboxProps) {
  const [current, setCurrent] = useState(0);
  const assets = project.assets;
  const total = assets.length;

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + total) % total),
    [total]
  );
  const next = useCallback(
    () => setCurrent((c) => (c + 1) % total),
    [total]
  );

  /* Keyboard navigation */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, prev, next]);

  /* Lock body scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  /* Touch swipe support */
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) =>
    setTouchStart(e.touches[0].clientX);
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    const diff = touchStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        next();
      } else {
        prev();
      }
    }
    setTouchStart(null);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      role="dialog"
      aria-label={`${project.title} gallery`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/90 backdrop-blur-md animate-fade-in"
        onClick={onClose}
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-center w-full max-w-5xl mx-auto px-4 animate-scale-in"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-2 right-2 md:right-0 z-20 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all duration-200 hover:rotate-90"
          aria-label="Close gallery"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Title & Category Badge */}
        <div className="text-center mb-6 mt-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium uppercase tracking-wider bg-accent/20 text-accent mb-2">
            {CATEGORY_LABELS[project.category]}
          </span>
          <h2 className="text-xl md:text-2xl font-bold text-white">
            {project.title}
          </h2>
        </div>

        {/* Image */}
        <div className="relative w-full flex items-center justify-center">
          {total > 1 && (
            <button
              onClick={prev}
              className="absolute left-0 md:-left-14 z-10 p-2 md:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-110"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}

          <div className="w-full max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl">
            <img
              key={assets[current]}
              src={assets[current]}
              alt={`${project.title} – Asset ${current + 1}`}
              className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl animate-fade-in select-none"
              draggable={false}
            />
          </div>

          {total > 1 && (
            <button
              onClick={next}
              className="absolute right-0 md:-right-14 z-10 p-2 md:p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all duration-200 hover:scale-110"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}
        </div>

        {/* Thumbnail strip */}
        {total > 1 && (
          <div className="flex items-center justify-center gap-2 mt-5 flex-wrap">
            {assets.map((src, i) => (
              <button
                key={src}
                onClick={() => setCurrent(i)}
                className={`w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 hover:scale-105 ${
                  i === current
                    ? "border-accent ring-2 ring-accent/40 scale-105"
                    : "border-white/20 opacity-60 hover:opacity-100"
                }`}
                aria-label={`View asset ${i + 1}`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </button>
            ))}
          </div>
        )}

        {/* Counter */}
        {total > 1 && (
          <p className="text-white/60 text-sm mt-3">
            {current + 1} / {total}
          </p>
        )}
      </div>
    </div>
  );
}

/* ──────────────────────────────────────────────────────────────────────
   Filter Tabs
   ────────────────────────────────────────────────────────────────────── */
const FILTERS: { key: FilterCategory; label: string; icon: React.ReactNode }[] =
  [
    { key: "all", label: "All Work", icon: <Grid3X3 className="w-4 h-4" /> },
    {
      key: "brand-identity",
      label: "Brand Identity",
      icon: <Palette className="w-4 h-4" />,
    },
    { key: "logo", label: "Logos", icon: <ImageIcon className="w-4 h-4" /> },
    {
      key: "flyer",
      label: "Flyers & Posters",
      icon: <FileText className="w-4 h-4" />,
    },
  ];

/* ──────────────────────────────────────────────────────────────────────
   Portfolio Page
   ────────────────────────────────────────────────────────────────────── */
const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");
  const [lightboxProject, setLightboxProject] = useState<Project | null>(null);

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero banner */}
      <section className="pt-28 pb-16 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary-foreground mb-4 animate-fade-slide-down">
            Our <span className="text-accent">Portfolio</span>
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto animate-fade-slide-up">
            A showcase of our recent work across branding, logo design, and
            creative marketing.
          </p>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="sticky top-16 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {FILTERS.map((f) => {
              const count =
                f.key === "all"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === f.key).length;
              return (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    activeFilter === f.key
                      ? "bg-accent text-accent-foreground shadow-lg shadow-accent/25 scale-105"
                      : "bg-card text-muted-foreground hover:bg-accent/10 hover:text-foreground border border-border"
                  }`}
                >
                  {f.icon}
                  {f.label}
                  <span
                    className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${
                      activeFilter === f.key
                        ? "bg-accent-foreground/20 text-accent-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <ScrollReveal key={`${project.title}-${i}`} delay={`${(i % 9) * 80}ms`}>
                <div
                  className="group relative rounded-xl overflow-hidden shadow-md cursor-pointer bg-card border border-border transition-all duration-300 hover:shadow-xl hover:shadow-accent/10 hover:-translate-y-1"
                  onClick={() => setLightboxProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setLightboxProject(project);
                    }
                  }}
                  aria-label={`View ${project.title}`}
                >
                  {/* Image */}
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />

                  {/* Multi-asset badge */}
                  {project.assets.length > 1 && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium">
                      <Layers className="w-3.5 h-3.5" />
                      {project.assets.length}
                    </div>
                  )}

                  {/* Category badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-medium uppercase tracking-wide">
                    {CATEGORY_LABELS[project.category]}
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end pb-6 px-4">
                    <span className="text-primary-foreground font-semibold text-lg text-center mb-1">
                      {project.title}
                    </span>
                    <span className="text-primary-foreground/70 text-sm">
                      {project.assets.length > 1
                        ? `Tap to view ${project.assets.length} assets`
                        : "Tap to view"}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Empty state */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">
                No projects found in this category.
              </p>
            </div>
          )}

          {/* CTA */}
          <ScrollReveal>
            <div className="text-center mt-16">
              <p className="text-muted-foreground mb-6">
                Like what you see? Let's create something amazing together.
              </p>
              <a
                href="/#contact"
                className="inline-block bg-accent text-accent-foreground font-semibold px-8 py-4 rounded-lg hover:opacity-90 transition-opacity duration-200 text-lg"
              >
                Start a Project
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Footer />
      <ScrollToTop />

      {/* Lightbox */}
      {lightboxProject && (
        <Lightbox
          project={lightboxProject}
          onClose={() => setLightboxProject(null)}
        />
      )}
    </div>
  );
};

export default Portfolio;
