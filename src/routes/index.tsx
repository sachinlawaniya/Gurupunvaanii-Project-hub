import { createFileRoute, Link } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState, useMemo, useCallback } from "react";
import {
  LayoutGrid,
  MapPin,
  Image as ImageIcon,
  Video,
  Map,
  FileText,
  Quote,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import render1 from "@/assets/ernika_img_9.jpeg.asset.json";
import render2 from "@/assets/ernika_img_8.jpg.asset.json";
import render3 from "@/assets/ernika_img_5.jpg.asset.json";
import render4 from "@/assets/ernika_img_11.jpg.asset.json";
import masterPlanPdf from "@/assets/Ernika-3d-master-plan.pdf";
import approvedLayoutPdf from "@/assets/Ernika_approved-layout.pdf";
import brochurePdf from "@/assets/ernika-brochure.pdf";
import guruPunvaaniiLogoPng from "@/assets/gurupunvaanii-logo.png";
import guruPunvaaniiLogoSvg from "@/assets/gurupunvaanii-logo.svg";
import guruPunvaaniiLogoJson from "@/assets/gurupunvaanii-logo.png.asset.json";
import ernikaLogoPng from "@/assets/ernika-logo.png";

function BrandLogo({ className }: { className?: string }) {
  const [imgSrc, setImgSrc] = useState<string>(guruPunvaaniiLogoPng || "/gurupunvaanii-logo.png");
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (imgSrc !== guruPunvaaniiLogoSvg) {
      setImgSrc(guruPunvaaniiLogoSvg);
    } else {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className={cn("flex items-center gap-2 font-bold tracking-tight text-primary", className)}>
        <span className="flex size-8 items-center justify-center rounded-lg bg-amber-500/20 text-amber-600 font-extrabold text-sm border border-amber-500/30">
          GP
        </span>
        <span className="text-sm font-bold uppercase tracking-wider">Guru Punvaanii</span>
      </div>
    );
  }

  return (
    <img
      src={imgSrc || guruPunvaaniiLogoJson?.url}
      alt="Guru Punvaanii Logo"
      width={280}
      height={80}
      className={cn("h-8 w-auto shrink-0 object-contain aspect-[3.5/1]", className)}
      loading="eager"
      fetchPriority="high"
      decoding="async"
      onError={handleError}
    />
  );
}

function getImageTitle(url: string): string {
  try {
    const filename = url.split("/").pop()?.split("?")[0] || "";
    let decoded = decodeURIComponent(filename).replace(/\.[^/.]+$/, "");

    // Strip Vite asset hash suffix (e.g. -D1eHW4h or -ZXoiBdUR)
    decoded = decoded.replace(/-[A-Za-z0-9_-]{7,}$/, "");

    const titleMap: Record<string, string> = {
      "new arch": "Entrance Arch",
      aarch: "Entrance Arch",
      ampytheetr: "Amphitheater",
      dronev: "Aerial View",
      "aerial view": "Aerial View",
      modern_villa: "Model Villa",
      villa: "Model Villa",
      nature_trail: "Nature Trail",
      nature: "Nature Trail",
      "jogging park": "Jogging Park",
      jogging: "Jogging Park",
      park: "Jogging Park",
      rugby: "Rugby Court",
      skating: "Skating Rink",
      "street view": "Street View",
      street: "Street View",
      sundail: "Sundial",
      sundial: "Sundial",
      baseball: "Baseball Court",
      butterfly: "Butterfly Garden",
    };

    const key = Object.keys(titleMap).find((k) =>
      decoded.toLowerCase().includes(k.toLowerCase())
    );
    if (key) return titleMap[key];

    return decoded
      .replace(/[\(_\)-]/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/\b\w/g, (c) => c.toUpperCase());
  } catch {
    return "Render";
  }
}

// Import all uploaded images dynamically from the gallery folder
const galleryImageModules = import.meta.glob<string>(
  "@/assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

const galleryImagesFromFolder = Object.values(galleryImageModules);
const fallbackRenders = [render1.url, render2.url, render3.url, render4.url];
const rawGalleryImages =
  galleryImagesFromFolder.length > 0 ? galleryImagesFromFolder : fallbackRenders;

// Sort images: "Entrance Arch" first, and all remaining images alphabetically by title
const galleryImages = [...rawGalleryImages].sort((a, b) => {
  const titleA = getImageTitle(a);
  const titleB = getImageTitle(b);

  if (titleA === "Entrance Arch" && titleB !== "Entrance Arch") return -1;
  if (titleB === "Entrance Arch" && titleA !== "Entrance Arch") return 1;

  return titleA.localeCompare(titleB);
});

function LandingPage() {
  const previewImage = galleryImages[0] || render1.url;

  return (
    <main className="relative flex min-h-screen w-screen items-center justify-center bg-slate-950 px-4 py-12 text-white overflow-hidden select-none">
      {/* Background Hero Preview Image with Dark Gradient Blur Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={previewImage}
          alt="Ernika Preview"
          className="h-full w-full object-cover opacity-20 scale-105 filter blur-sm transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-950/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent" />
      </div>

      {/* Subtle Ambient Light Glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 size-[600px] rounded-full bg-amber-500/15 blur-[160px]" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 -translate-x-1/2 size-[500px] rounded-full bg-amber-600/10 blur-[150px]" />

      {/* Main Content Container */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center">
        {/* Brand Header & Logo Card */}
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-amber-500" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
              Interactive Experience Centers
            </span>
          </div>

          <BrandLogo className="h-16 sm:h-20 w-auto max-w-[280px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.3)] mb-4" />

          <h1 className="font-serif-luxury text-2xl sm:text-4xl font-bold tracking-wider bg-gradient-to-r from-amber-100 via-white to-amber-200 bg-clip-text text-transparent">
            Guru Punvaanii Projects
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-slate-300 font-medium max-w-md">
            Explore 3D walkthroughs, live property availability, renders, and approved layouts.
          </p>
        </div>

        {/* Featured Project Showcase Card (Ernika) */}
        <div className="w-full">
          <Link
            to="/ernika"
            className="group relative block overflow-hidden rounded-3xl border border-amber-500/30 bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl transition-all duration-500 hover:border-amber-400/60 hover:shadow-[0_0_50px_rgba(245,158,11,0.2)] hover:-translate-y-1 active:scale-[0.99]"
          >
            {/* Background Image Thumbnail in Card */}
            <div className="absolute inset-0 z-0 overflow-hidden opacity-30 group-hover:opacity-40 transition-opacity duration-500">
              <img
                src={previewImage}
                alt="Ernika Villa Layout"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-950/60" />
            </div>

            {/* Card Content Overlay */}
            <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-lg bg-amber-500/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300 border border-amber-500/30">
                  <span>✨ Featured Experience</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-black text-2xl shadow-xl shadow-amber-500/20 group-hover:rotate-3 transition-transform font-serif-luxury">
                    E
                  </div>
                  <div>
                    <h2 className="font-serif-luxury text-3xl font-extrabold tracking-wider text-white group-hover:text-amber-300 transition-colors">
                      Ernika
                    </h2>
                    <p className="text-xs font-semibold text-amber-400/90">
                      Residential Layout & Villa Estate
                    </p>
                  </div>
                </div>

                {/* Feature Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 border border-white/10 backdrop-blur-md">
                    🗺️ Live Inventory & Map
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 border border-white/10 backdrop-blur-md">
                    🎥 3D Walkthrough
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-slate-200 border border-white/10 backdrop-blur-md">
                    📄 Master Plan & Brochure
                  </span>
                </div>
              </div>

              {/* Action Button */}
              <div className="shrink-0 self-end sm:self-center">
                <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 group-hover:from-amber-400 group-hover:to-amber-500 group-hover:shadow-amber-500/40 transition-all">
                  <span>Discover Project</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Footer Note */}
        {/* <p className="mt-8 text-center text-xs font-medium text-slate-500">
          © {new Date().getFullYear()} Guru Punvaanii Real Estate • All Rights Reserved
        </p> */}
      </div>
    </main>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow" },
      { title: "Guru Punvaanii — Project Portfolios" },
      {
        name: "description",
        content: "Guru Punvaanii Projects & Interactive Experience Centers.",
      },
    ],
  }),
  component: LandingPage,
});

type Item = {
  id: string;
  label: string;
  kind: "URL" | "Image" | "Gallery" | "Document";
  icon: LucideIcon;
  src: string;
  images?: string[];
  rotate?: number;
};

const ITEMS: Item[] = [
  {
    id: "inventory",
    label: "Plot Availability",
    kind: "URL",
    icon: LayoutGrid,
    src: "https://ernika-inventory.gurupunvaanii.com/",
  },
  {
    id: "proximity",
    label: "Nearby Landmarks",
    label: "Nearby Landmarks",
    kind: "URL",
    icon: MapPin,
    src: "https://ernika-proximities.gurupunvaanii.com/",
  },
  {
    id: "render",
    label: "Visual Gallery",
    label: "Visual Gallery",
    kind: "Gallery",
    icon: ImageIcon,
    src: galleryImages[0],
    images: galleryImages,
  },
  {
    id: "3d-video",
    label: "3D Walkthrough",
    label: "3D Walkthrough",
    kind: "URL",
    icon: Video,
    src: "https://www.youtube.com/embed/VNnsHctRUx0?autoplay=1&rel=0",
  },
  {
    id: "master-plan",
    label: "Approved Layout",
    kind: "Document",
    icon: Map,
    src: approvedLayoutPdf || "/Ernika_approved-layout.pdf",
  },
  {
    id: "brochure",
    label: "Brochure",
    kind: "URL",
    icon: FileText,
    src: brochurePdf || "/ernika-brochure.pdf",
  },
  /*
  {
    id: "testimonial",
    label: "Testimonial",
    kind: "URL",
    icon: Quote,
    src: "https://www.youtube.com/embed/aqz-KE-bpKQ",
  },
  */
];

function MenuToggle({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label="Open menu"
      className={cn(
        "group z-50 grid place-items-center border border-white/20 bg-black text-white shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:bg-black/90",
        "fixed left-0 bottom-[10px] h-12 w-10 rounded-r-xl border-l-0",
        open && "pointer-events-none opacity-0",
      )}
    >
      <Menu className="size-5 text-white" strokeWidth={2.5} />
    </button>
  );
}

export function IndexComponent() {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState(ITEMS[0].id);
  const active = ITEMS.find((i) => i.id === activeId)!;
  const images = active.images ?? [];
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
  const [docZoom, setDocZoom] = useState<number>(100);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const handleImageLoad = useCallback((url: string) => {
    setLoadedImages((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  }, []);

  // Extended track for infinite seamless carousel loop without rewinding
  const extendedImages = useMemo(() => {
    if (images.length <= 1) return images;
    return [images[images.length - 1], ...images, images[0]];
  }, [images]);

  const [slideIndex, setSlideIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Sync slideIndex when active tab or images change
  useEffect(() => {
    setIsTransitioning(false);
    setSlideIndex(1);
    setDocZoom(100);
  }, [activeId]);

  const realSlideIndex =
    images.length > 1
      ? (slideIndex - 1 + images.length) % images.length
      : 0;

  const nextSlide = useCallback(() => {
    if (images.length <= 1) return;
    setIsTransitioning(true);
    setSlideIndex((s) => s + 1);
  }, [images.length]);

  const prevSlide = useCallback(() => {
    if (images.length <= 1) return;
    setIsTransitioning(true);
    setSlideIndex((s) => s - 1);
  }, [images.length]);

  const handleTransitionEnd = () => {
    if (slideIndex === 0) {
      setIsTransitioning(false);
      setSlideIndex(images.length);
    } else if (slideIndex === extendedImages.length - 1) {
      setIsTransitioning(false);
      setSlideIndex(1);
    }
  };

  const goToSlide = (i: number) => {
    setIsTransitioning(true);
    setSlideIndex(i + 1);
  };

  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 40;
    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }
  };

  // Block DevTools shortcuts & Right Click to protect source code & content
  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    const handleInspectKey = (e: KeyboardEvent) => {
      if (e.key === "F12") {
        e.preventDefault();
        return false;
      }
      const key = e.key.toLowerCase();
      if (
        (e.ctrlKey || e.metaKey) &&
        ((e.shiftKey && (key === "i" || key === "j" || key === "c")) ||
          key === "u" ||
          key === "s" ||
          key === "p")
      ) {
        e.preventDefault();
        return false;
      }
    };

    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("keydown", handleInspectKey);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("keydown", handleInspectKey);
    };
  }, []);

  // Auto-play gallery continuous loop (advances every 4s, infinite loop)
  useEffect(() => {
    if (active.kind !== "Gallery" || images.length <= 1) return;

    const timer = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(timer);
  }, [active.kind, images.length, nextSlide]);

  // Preload adjacent images in background for instant 0-delay transitions
  useEffect(() => {
    if (active.kind !== "Gallery" || !images.length) return;
    const nextImg = images[(realSlideIndex + 1) % images.length];
    const prevImg = images[(realSlideIndex - 1 + images.length) % images.length];

    [nextImg, prevImg].forEach((url) => {
      if (url && !loadedImages[url]) {
        const img = new Image();
        img.src = url;
        img.onload = () => handleImageLoad(url);
      }
    });
  }, [active.kind, realSlideIndex, images, loadedImages, handleImageLoad]);

  useEffect(() => {
    if (active.kind !== "Gallery" || images.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        prevSlide();
      } else if (e.key === "ArrowRight") {
        nextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active.kind, images.length, prevSlide, nextSlide]);

  return (
    <main className="relative flex h-screen w-screen overflow-hidden  text-foreground">
      {/* Sidebar (overlay — never affects layout) */}
      <aside
        style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-full w-62 flex-col border-r border-white/20 text-white shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex min-w-62 flex-1 flex-col overflow-hidden pt-[50px]">
          <nav className="shrink-0 space-y-1.5 px-3.5 pt-2 pb-2">
            {ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveId(item.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "group flex w-full items-center gap-3.5 rounded-[10px] px-3.5 py-3 text-left text-sm transition-all",
                    isActive
                      ? "bg-white/30 font-bold text-white shadow-md backdrop-blur-md border border-white/40"
                      : "text-white/90 font-medium hover:bg-white/20 hover:text-white",
                  )}
                >
                  <Icon className="size-4 shrink-0 text-amber-400 drop-shadow" />
                  <span className="min-w-0 flex-1 truncate font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Centered Ernika Brand Logo in Remaining Sidebar Space */}
          <div className="flex flex-1 items-end justify-center p-4 ">
            <div className=" mx-auto flex flex-col  items-center justify-center text-center   ">
              <img
                src={ernikaLogoPng || "/ernika-logo.png"}
                alt="Ernika Project Logo"
                width={360}
                height={120}
                className="h-16 sm:h-24 w-auto  object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]    p-1 rounded-[16px]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Backdrop (no blur on main window) */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-transparent"
        />
      )}

      {/* Viewer — always full screen */}
      <section className="relative flex h-full min-w-0 flex-1 flex-col">
        {/* Floating glass toggle on every view */}
        <MenuToggle open={open} onClick={() => setOpen((v) => !v)} />

        <div className="relative min-h-0 flex-1 bg-background">
          {active.kind === "Gallery" && images.length > 0 ? (
            <div
              className="relative h-full w-full overflow-hidden bg-black/95 select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Smooth Horizontal Sliding Track */}
              <div
                className={cn(
                  "flex h-full w-full",
                  isTransitioning
                    ? "transition-transform duration-500 ease-out"
                    : "transition-none"
                )}
                style={{ transform: `translateX(-${slideIndex * 100}%)` }}
                onTransitionEnd={handleTransitionEnd}
              >
                {extendedImages.map((imgUrl, idx) => {
                  const isCurrent = idx === slideIndex;
                  const distance = Math.abs(idx - slideIndex);
                  const shouldLoad = distance <= 2;
                  const isLoaded = loadedImages[imgUrl];

                  return (
                    <div
                      key={imgUrl + idx}
                      className="h-full w-full shrink-0 flex-none relative overflow-hidden bg-slate-950"
                    >
                      {/* Glass Pulse Loader Skeleton */}
                      {shouldLoad && !isLoaded && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                          <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                          <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                            Loading Render...
                          </span>
                        </div>
                      )}

                      {shouldLoad && (
                        <img
                          src={imgUrl}
                          alt={`${active.label} — Ernika project`}
                          onLoad={() => handleImageLoad(imgUrl)}
                          className={cn(
                            "h-full w-full transition-all duration-500",
                            fitMode === "cover" ? "object-cover" : "object-contain",
                            isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-95"
                          )}
                          loading={isCurrent ? "eager" : "lazy"}
                          decoding={isCurrent ? "sync" : "async"}
                          fetchPriority={isCurrent ? "high" : "low"}
                          draggable={false}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Top Controls Overlay */}
              <div className="absolute top-8 right-6 z-20 flex items-center gap-2">
                <button
                  onClick={() => setFitMode((m) => (m === "cover" ? "contain" : "cover"))}
                  className="rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase text-white backdrop-blur-md shadow-lg hover:bg-black/80 transition-colors"
                  title="Toggle Fill Screen / Fit Image"
                >
                  {fitMode === "cover" ? "Fill Screen ⛶" : "Fit Aspect 🗖"}
                </button>
              </div>

              {/* Prev / Next Navigation Buttons */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:bg-black/80 hover:border-white/30 active:scale-95 z-20"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:bg-black/80 hover:border-white/30 active:scale-95 z-20"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}

              {/* Top Center Transparent Thumbnail Strip */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 flex max-w-[85vw] sm:max-w-[70vw] items-center gap-2 overflow-x-auto rounded-[12px] border border-white/20 bg-black/40 p-2 backdrop-blur-xl shadow-2xl scrollbar-none">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => goToSlide(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={cn(
                      "group relative h-10 w-14 shrink-0 overflow-hidden rounded-[8px] border transition-all",
                      i === realSlideIndex
                        ? "border-amber-400 ring-2 ring-amber-400/50 scale-105"
                        : "border-white/20 opacity-60 hover:opacity-100 hover:border-white/60"
                    )}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>

              {/* Bottom Right Title Badge (description hidden) */}
              <div className="absolute bottom-6 right-4 sm:right-6 z-20 flex items-center gap-3 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-white shadow-2xl backdrop-blur-xl transition-all">
                <h3 className="text-sm sm:text-base font-bold tracking-tight text-white drop-shadow-sm truncate">
                  {getImageTitle(images[realSlideIndex])}
                </h3>
                <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold text-white/90">
                  {realSlideIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          ) : active.kind === "Image" ? (
            <img
              src={active.src}
              alt={`${active.label} — Ernika project`}
              className={cn(
                "h-full w-full transition-all duration-300",
                fitMode === "cover" ? "object-cover" : "object-contain"
              )}
            />
          ) : active.kind === "Document" ? (
            <div className="relative flex h-full w-full flex-col bg-slate-900 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/60 px-4 py-2.5 text-white backdrop-blur z-10 sm:px-6">
                <span className="text-sm font-semibold tracking-wide truncate max-w-[200px] sm:max-w-none">
                  {active.label}
                </span>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {/* Zoom Out Button */}
                  <button
                    onClick={() => setDocZoom((z) => Math.max(50, z - 25))}
                    disabled={docZoom <= 50}
                    className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40 active:scale-95"
                    title="Zoom Out (-25%)"
                  >
                    <ZoomOut className="size-4" />
                  </button>

                  {/* Current Zoom Badge */}
                  <span className="px-2 py-1 text-xs font-mono font-bold bg-white/10 rounded-md border border-white/10 min-w-[50px] text-center">
                    {docZoom}%
                  </span>

                  {/* Zoom In Button */}
                  <button
                    onClick={() => setDocZoom((z) => Math.min(300, z + 25))}
                    disabled={docZoom >= 300}
                    className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40 active:scale-95"
                    title="Zoom In (+25%)"
                  >
                    <ZoomIn className="size-4" />
                  </button>

                  {/* Reset Zoom */}
                  {docZoom !== 100 && (
                    <button
                      onClick={() => setDocZoom(100)}
                      className="flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20 active:scale-95"
                      title="Reset Zoom to 100%"
                    >
                      <Maximize2 className="size-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
              <div className="relative flex-1 w-full h-full overflow-auto touch-pan-y overscroll-contain bg-slate-950">
                <div
                  style={{
                    transform: docZoom !== 100 ? `scale(${docZoom / 100})` : undefined,
                    transformOrigin: "top left",
                    width: docZoom !== 100 ? `${100 * (100 / docZoom)}%` : "100%",
                    height: docZoom !== 100 ? `${100 * (100 / docZoom)}%` : "100%",
                  }}
                  className="h-full w-full transition-transform duration-200 ease-out"
                >
                  <iframe
                    key={active.id}
                    src={`${active.src}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                    title={active.label}
                    className="h-full w-full border-0"
                    allow="fullscreen"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="relative h-full w-full bg-slate-950 overflow-hidden">
              {/* Skeleton loading background to eliminate container CLS shift */}
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                  Loading Experience...
                </span>
              </div>
              <iframe
                key={active.id}
                src={active.src}
                title={active.label}
                className="h-full w-full border-0 relative z-10"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
