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
} from "lucide-react";
import { cn } from "@/lib/utils";
import render1 from "@/assets/ernika_img_9.jpeg.asset.json";
import render2 from "@/assets/ernika_img_8.jpg.asset.json";
import render3 from "@/assets/ernika_img_5.jpg.asset.json";
import render4 from "@/assets/ernika_img_11.jpg.asset.json";
import masterPlan from "@/assets/masterplan.webp.asset.json";
import brochure from "@/assets/ernika-brochure.pdf.asset.json";
import guruPunvaaniiLogo from "@/assets/gurupunvaanii-logo.png.asset.json";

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
    label: "Inventory",
    kind: "URL",
    icon: LayoutGrid,
    src: "https://ernika-inventory.gurupunvaanii.com/",
  },
  {
    id: "proximity",
    label: "Proximity",
    kind: "URL",
    icon: MapPin,
    src: "https://ernika-proximities.gurupunvaanii.com/",
  },
  {
    id: "render",
    label: "Render",
    kind: "Gallery",
    icon: ImageIcon,
    src: render1.url,
    images: [render1.url, render2.url, render3.url, render4.url],
  },
  {
    id: "3d-video",
    label: "3D Video",
    kind: "URL",
    icon: Video,
    src: "https://www.youtube.com/embed/VNnsHctRUx0",
  },
  {
    id: "master-plan",
    label: "3D Master Plan",
    kind: "Image",
    icon: Map,
    src: masterPlan.url,
  },
  {
    id: "brochure",
    label: "Brochure",
    kind: "Document",
    icon: FileText,
    src: brochure.url,
  },
  {
    id: "testimonial",
    label: "Testimonial",
    kind: "URL",
    icon: Quote,
    src: "https://www.youtube.com/embed/aqz-KE-bpKQ",
  },
];

function MenuToggle({
  open,
  onClick,
  variant = "square",
}: {
  open: boolean;
  onClick: () => void;
  variant?: "square" | "floating";
}) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      className={cn(
        "group z-20 flex shrink-0 flex-col items-center justify-center gap-1.5 border border-border bg-card/95 text-foreground shadow-xl backdrop-blur transition-all hover:scale-105 hover:bg-accent",
        variant === "floating"
          ? "fixed left-0 top-24 h-28 w-10 rounded-r-2xl border-l-0"
          : "h-16 w-8 rounded-r-xl border-l-0",

      )}
    >
      <svg
        viewBox="0 0 44 80"
        fill="none"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* outer rounded frame */}
        <rect
          x="2"
          y="4"
          width="24"
          height="72"
          rx="12"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        {/* menu bars */}
        <rect x="8" y="19" width="12" height="5.5" rx="2.75" fill="currentColor" />
        <rect x="8" y="30" width="12" height="5.5" rx="2.75" fill="currentColor" />
        <rect x="8" y="41" width="12" height="5.5" rx="2.75" fill="currentColor" />
        <rect x="8" y="52" width="12" height="5.5" rx="2.75" fill="currentColor" />
        {/* right-pointing arrow */}
        <path
          d="M30 36 L38 44 L30 52"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className={cn(
            "origin-center transition-transform duration-300",
            open ? "-scale-x-100" : "scale-x-100",
          )}
          style={{ transformBox: "fill-box" }}
        />
      </svg>
    </button>
  );
}

function Index() {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState(ITEMS[0].id);
  const active = ITEMS.find((i) => i.id === activeId)!;
  const images = active.images ?? [];
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    setSlide(0);
  }, [activeId]);

  return (
    <main className="relative flex h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Sidebar (overlay — never affects layout) */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-full w-72 flex-col border-r border-sidebar-border bg-sidebar shadow-2xl transition-transform duration-300 ease-out",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex min-w-72 flex-1 flex-col overflow-hidden">
          <div className="flex items-center gap-3 border-b border-sidebar-border px-6 py-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-sm font-black text-primary-foreground">
              E
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold tracking-tight text-sidebar-foreground">
                Ernika
              </p>
              <p className="truncate text-xs text-muted-foreground">Experience Center</p>
            </div>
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
                    "group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/75 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="min-w-0 flex-1 truncate font-medium">{item.label}</span>
                  <span className="shrink-0 rounded-full border border-sidebar-border px-2 py-0.5 text-[10px] uppercase tracking-wide text-muted-foreground">
                    {item.kind}
                  </span>
                </button>
              );
            })}
          </nav>

          <p className="border-t border-sidebar-border px-6 py-4 text-[11px] text-muted-foreground">
            © {new Date().getFullYear()} Ernika
          </p>

        </div>
      </aside>

      {/* Backdrop */}
      {open && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-background/70 backdrop-blur-sm"
        />
      )}

      {/* Viewer — always full screen */}
      <section className="relative flex h-full min-w-0 flex-1 flex-col">
        {active.kind === "URL" || active.kind === "Document" ? (
          /* Minimal floating menu toggle for iframe views */
          <MenuToggle open={open} onClick={() => setOpen((v) => !v)} variant="floating" />
        ) : (
          <header className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-border bg-card/60 px-4 py-3 backdrop-blur">
            <div className="flex shrink-0 items-center gap-3">
              <MenuToggle open={open} onClick={() => setOpen((v) => !v)} variant="square" />
              <img
                src={guruPunvaaniiLogo.url}
                alt="Guru Punvaanii"
                className="hidden h-8 w-auto object-contain sm:inline"
              />
            </div>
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
            <>
              <img
                src={images[slide]}
                alt={`${active.label} ${slide + 1} — Ernika project`}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => setSlide((s) => (s - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:bg-accent"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                onClick={() => setSlide((s) => (s + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-card/80 text-foreground backdrop-blur transition-colors hover:bg-accent"
              >
                <ChevronRight className="size-5" />
              </button>
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-2 backdrop-blur">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setSlide(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      i === slide ? "w-6 bg-primary" : "w-2 bg-muted-foreground/50",
                    )}
                  />
                ))}
              </div>
            </>
          ) : active.kind === "Image" ? (
            <img
              src={active.src}
              alt={`${active.label} — Ernika project`}
              className="h-full w-full object-contain"
            />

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
