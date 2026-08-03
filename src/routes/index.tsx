import { createFileRoute } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";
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
} from "lucide-react";
import { cn } from "@/lib/utils";
import render1 from "@/assets/ernika_img_9.jpeg.asset.json";
import render2 from "@/assets/ernika_img_8.jpg.asset.json";
import render3 from "@/assets/ernika_img_5.jpg.asset.json";
import render4 from "@/assets/ernika_img_11.jpg.asset.json";
import masterPlanPdf from "@/assets/Ernika-3d-master-plan.pdf";
import brochurePdf from "@/assets/ernika-brochure.pdf";
import guruPunvaaniiLogoPng from "@/assets/gurupunvaanii-logo.png";
import guruPunvaaniiLogoSvg from "@/assets/gurupunvaanii-logo.svg";
import guruPunvaaniiLogoJson from "@/assets/gurupunvaanii-logo.png.asset.json";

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
      alt="Guru Punvaanii"
      className={cn("h-8 w-auto shrink-0 object-contain", className)}
      onError={handleError}
    />
  );
}

// Import all uploaded images dynamically from the gallery folder
const galleryImageModules = import.meta.glob<string>(
  "@/assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true, import: "default" }
);

const galleryImagesFromFolder = Object.values(galleryImageModules);
const fallbackRenders = [render1.url, render2.url, render3.url, render4.url];
const galleryImages =
  galleryImagesFromFolder.length > 0 ? galleryImagesFromFolder : fallbackRenders;

function getImageTitle(url: string): string {
  try {
    const filename = url.split("/").pop()?.split("?")[0] || "";
    const decoded = decodeURIComponent(filename).replace(/\.[^/.]+$/, "");

    const titleMap: Record<string, string> = {
      AMPYTHEETR: "Amphitheatre",
      "DRONEV 2": "Aerial Drone View",
      MODERN_VILLA: "Modern Villa",
      NATURE_TRAIL: "Nature Trail",
      "New Arch": "Entrance Arch",
      "PARK (1)": "Central Park",
      RUGBY: "Sports & Rugby Ground",
      SKATING: "Skating Rink",
      "STREET VIEW": "Street View & Internal Roads",
      SUNDAIL: "Sundial Park",
      baseball: "Baseball Court",
      "butterfly garden (1)": "Butterfly Garden",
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ernika — Project Experience Center" },
      {
        name: "description",
        content:
          "Explore the Ernika project: live inventory, proximity, renders, 3D walkthrough, master plan, brochure and testimonials in one immersive viewer.",
      },
      { property: "og:title", content: "Ernika — Project Experience Center" },
      {
        property: "og:description",
        content:
          "Inventory, proximity, renders, 3D video, master plan, brochure and testimonials — all in one screen.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Item = {
  id: string;
  label: string;
  kind: "URL" | "Image" | "Gallery" | "Document";
  icon: LucideIcon;
  src: string;
  images?: string[];
};

const ITEMS: Item[] = [
  {
    id: "inventory",
    label: "Property Inventory",
    kind: "URL",
    icon: LayoutGrid,
    src: "https://ernika-inventory.gurupunvaanii.com/",
  },
  {
    id: "proximity",
    label: "Nearby Landmarks",
    kind: "URL",
    icon: MapPin,
    src: "https://ernika-proximities.gurupunvaanii.com/",
  },
  {
    id: "render",
    label: "Visual Gallery",
    kind: "Gallery",
    icon: ImageIcon,
    src: galleryImages[0],
    images: galleryImages,
  },
  {
    id: "3d-video",
    label: "3D Walkthrough",
    kind: "URL",
    icon: Video,
    src: "https://www.youtube.com/embed/VNnsHctRUx0",
  },
  {
    id: "master-plan",
    label: "Project Master Plan",
    kind: "Document",
    icon: Map,
    src: masterPlanPdf || "/Ernika-3d-master-plan.pdf",
  },
  {
    id: "brochure",
    label: "Project Brochure",
    kind: "Document",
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
        "fixed left-0 top-24 h-12 w-10 rounded-r-xl border-l-0",
        open && "pointer-events-none opacity-0",
      )}
    >
      <Menu className="size-5 text-white" strokeWidth={2.5} />
    </button>
  );
}

function Index() {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState(ITEMS[0].id);
  const active = ITEMS.find((i) => i.id === activeId)!;
  const images = active.images ?? [];
  const [slide, setSlide] = useState(0);
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");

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
      setSlide((s) => (s + 1) % images.length);
    } else if (distance < -minSwipeDistance) {
      setSlide((s) => (s - 1 + images.length) % images.length);
    }
  };

  useEffect(() => {
    setSlide(0);
  }, [activeId]);

  useEffect(() => {
    if (active.kind !== "Gallery" || images.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setSlide((s) => (s - 1 + images.length) % images.length);
      } else if (e.key === "ArrowRight") {
        setSlide((s) => (s + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [active.kind, images.length]);

  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar (overlay — never affects layout) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-full w-72 flex-col border-r border-white/20 bg-white/30 text-sidebar-foreground shadow-2xl backdrop-blur-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex min-w-72 flex-1 flex-col overflow-hidden">
          <div className="flex items-center justify-end px-3 pt-3">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-9 place-items-center rounded-lg border border-sidebar-border/40 bg-sidebar-accent/30 text-sidebar-foreground backdrop-blur-md transition-colors hover:bg-sidebar-accent/60"
            >
              <X className="size-5" strokeWidth={2.5} />
            </button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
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
                    "group flex w-full items-center gap-3 rounded-lg px-3.5 py-3 text-left text-sm transition-all",
                    isActive
                      ? "bg-sidebar-accent/80 font-semibold text-sidebar-primary shadow-sm backdrop-blur-md"
                      : "text-sidebar-foreground/80 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          <p className="border-t border-sidebar-border px-6 py-4 text-[11px] text-sidebar-foreground/60">
            © {new Date().getFullYear()} Ernika
          </p>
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
        {/* Same floating glass toggle on every view */}
        <MenuToggle open={open} onClick={() => setOpen((v) => !v)} />

        {active.kind === "URL" || active.kind === "Document" ? null : (
          <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card/60 px-4 py-3 backdrop-blur">
            <BrandLogo className="h-7 sm:h-9 w-auto shrink-0 inline-block" />
            <h1 className="min-w-0 truncate text-center text-base font-semibold tracking-tight sm:text-lg">
              {active.label}
            </h1>
            <div className="flex shrink-0 items-center gap-2">
              <span className="grid size-9 place-items-center rounded-lg bg-primary text-sm font-black text-primary-foreground">
                E
              </span>
              <span className="hidden text-lg font-semibold tracking-tight sm:inline">Ernika</span>
            </div>
          </header>
        )}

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
                className="flex h-full w-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${slide * 100}%)` }}
              >
                {images.map((imgUrl, idx) => (
                  <div key={imgUrl + idx} className="h-full w-full shrink-0 flex-none relative">
                    <img
                      src={imgUrl}
                      alt={`${active.label} ${idx + 1} — Ernika project`}
                      className={cn(
                        "h-full w-full transition-all duration-300",
                        fitMode === "cover" ? "object-cover" : "object-contain"
                      )}
                      draggable={false}
                    />
                  </div>
                ))}
              </div>

              {/* Title & Counter Overlay */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-full border border-white/10 bg-black/60 px-4 py-1.5 text-xs font-medium text-white/90 backdrop-blur-md shadow-lg z-20">
                <span>{getImageTitle(images[slide])}</span>
                <span className="h-3 w-px bg-white/20" />
                <span className="text-white/60">
                  {slide + 1} / {images.length}
                </span>
                <span className="h-3 w-px bg-white/20" />
                <button
                  onClick={() => setFitMode((m) => (m === "cover" ? "contain" : "cover"))}
                  className="rounded bg-white/20 px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase text-white hover:bg-white/35 transition-colors"
                  title="Toggle Fill Screen / Fit Image"
                >
                  {fitMode === "cover" ? "Fill Screen ⛶" : "Fit Aspect 🗖"}
                </button>
              </div>

              {/* Prev / Next Navigation Buttons */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => setSlide((s) => (s - 1 + images.length) % images.length)}
                    aria-label="Previous image"
                    className="absolute left-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:bg-black/80 hover:border-white/30 active:scale-95 z-20"
                  >
                    <ChevronLeft className="size-6" />
                  </button>
                  <button
                    onClick={() => setSlide((s) => (s + 1) % images.length)}
                    aria-label="Next image"
                    className="absolute right-4 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/50 text-white shadow-xl backdrop-blur-md transition-all hover:scale-110 hover:bg-black/80 hover:border-white/30 active:scale-95 z-20"
                  >
                    <ChevronRight className="size-6" />
                  </button>
                </>
              )}

              {/* Bottom Thumbnail Strip */}
              <div className="absolute bottom-5 left-1/2 flex max-w-[90vw] -translate-x-1/2 items-center gap-2 overflow-x-auto rounded-full border border-white/10 bg-black/60 px-3 py-2 backdrop-blur-md shadow-lg scrollbar-none z-20">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setSlide(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={cn(
                      "group relative h-10 w-14 shrink-0 overflow-hidden rounded-md border transition-all",
                      i === slide
                        ? "border-primary ring-2 ring-primary/50 scale-105"
                        : "border-white/20 opacity-50 hover:opacity-100 hover:border-white/50"
                    )}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${i + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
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
            <div className="relative flex h-full w-full flex-col bg-slate-900">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/60 px-6 py-2.5 text-white backdrop-blur z-10">
                <span className="text-sm font-semibold tracking-wide">
                  {active.label} (PDF)
                </span>
                <a
                  href={active.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={`${active.label}.pdf`}
                  className="flex items-center gap-2 rounded-lg bg-primary px-4 py-1.5 text-xs font-bold text-primary-foreground shadow transition hover:opacity-90 active:scale-95"
                >
                  <FileText className="size-4" />
                  Open / Download PDF
                </a>
              </div>
              <iframe
                key={active.id}
                src={
                  active.id === "master-plan"
                    ? `${active.src}#toolbar=0&navpanes=0&scrollbar=0`
                    : active.src
                }
                title={active.label}
                className="h-full w-full flex-1 border-0"
                allow="fullscreen"
              />
            </div>
          ) : (
            <iframe
              key={active.id}
              src={active.src}
              title={active.label}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </section>
    </main>
  );
}
