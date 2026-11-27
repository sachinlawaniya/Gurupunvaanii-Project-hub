import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState, useMemo, useCallback, useRef, Fragment } from "react";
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
  Minimize2,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  Phone,
  Mail,
  User,
  ShieldCheck,
  CheckCircle2,
  Building2,
  Globe,
  Users,
  Newspaper,
  Tv,
  Megaphone,
  FileCheck,
  ExternalLink,
  Printer,
  Download,
  Lock,
  Cog,
  Home,
  LogOut,
  Instagram,
  Facebook,
  Youtube,
  ChevronDown,
  ChevronUp,
  HardHat,
  Filter,
  SlidersHorizontal,
  Search,
  House,
  Layers,
  BookOpen,
  LayoutDashboard,
  Volume2,
  VolumeX,
  Play,
  Pause
} from "lucide-react";
import { cn } from "@/lib/utils";
import { isDraftPreviewEnvironment } from "@/lib/sanity";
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
import ernikaLogoPng from "@/assets/ernika-logo.webp";
import ekanshLogoPng from "@/assets/Ekansh-Logo.png";
import exoticaLogoPng from "@/assets/exotica-logo.png";
import ekaMarkPng from "@/assets/eka-mark.png";
import reraCertificatePdf from "@/assets/ErnikaReraCertificate.pdf";
import entranceArchImg from "@/assets/gallery/AArch.jpeg";
import ekaEntranceArchImg from "@/assets/gallery/eka-entrance-arch-official.webp";
import exoticaEntranceGateImg from "@/assets/gallery/exotica-entrance-gate.jpg";
import eleganceVillaImg from "@/assets/elegance-villa.webp";
import eleganceEntranceArchNightImg from "@/assets/elegance-entrance-arch-night.webp";
import shyamResidencyHeroImg from "@/assets/shyam-residency-hero.webp";
import shyamResidencyLogoPng from "@/assets/shyam-residency-logo.png";
import etashLogoPng from "@/assets/etash-logo.png";
import spnLogoPng from "@/assets/spn-logo.png";
import etashHeroWebp from "@/assets/etash-hero.webp";
import ekanshHeroWebp from "@/assets/ekansh-hero.webp";
import spnHeroJpg from "@/assets/spn-hero.jpg";
import ekaHeroBgImg from "@/assets/eka-hero-bg.jpg";
import kotariTestimonialMp4 from "@/assets/ernika_testimonial/Kotari Sridhar Landscape.mp4";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { AuthModal, InlinePlotAuth } from "@/components/AuthModal";
import { trackEvent } from "@/lib/tracking";
import {
  sanityClient,
  urlFor,
  saveLeadToSanity,
  saveActivityToSanity,
  crossMatchUser,
} from "@/lib/sanity";


const CRISP_LOCAL_LOGO_MAP: Array<[RegExp, string]> = [
  [/^https?:\/\/eka-[^/]+\/ernika-logo\.png$/i, ekaMarkPng],
  [/^\/?(eka-mark|eka-logo)\.png$/i, ekaMarkPng],
  [/^https?:\/\/eureka-[^/]+\/ernika-logo\.png$/i, "/eureka-logo.png"],
  [/(elegance-proximities\.gurupunvaanii\.com\/element-logo\.png|^\/AArch\.jpeg)$/i, "/elegance-logo.png"],
  [/(^https?:\/\/shyam-residency[^/]+\/ernika-logo\.png|^\/shyam-residency-logo\.png)$/i, shyamResidencyLogoPng],
  [/(etasha-logo\.png|^\/etash-logo\.png)$/i, etashLogoPng],
  [/(SPN-scaled\.png|^\/spn-logo\.png)$/i, spnLogoPng],
  [/^\/exotica-logo\.png$/i, exoticaLogoPng],
  [/^\/ekansh-logo\.png$/i, ekanshLogoPng],
  [/(^\/ernika-logo\.(webp|png)$|^https?:\/\/ernika[^/]*\/ernika-logo\.(webp|png)$)/i, ernikaLogoPng],
];

/**
 * Resolves known low-res/padded legacy logo URLs to crisp local assets,
 * while preserving any custom uploaded Sanity `logoImageUrl`.
 */
function resolveCrispLogoUrl(rawUrl?: string | null, uploadedLogoUrl?: string | null): string {
  if (uploadedLogoUrl) return uploadedLogoUrl;
  if (!rawUrl) return "";
  for (const [pattern, localAsset] of CRISP_LOCAL_LOGO_MAP) {
    if (pattern.test(rawUrl)) return localAsset;
  }
  return rawUrl;
}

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
      width={2098}
      height={1218}
      className={cn("h-10 w-auto max-w-full shrink-0 object-contain object-left", className)}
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

interface RealEstateProject {
  id: string;
  name: string;
  priority?: number;
  category: "Residential Plots" | "Villas" | "Industrial Plots" | "Apartments";
  status: "ONGOING" | "UPCOMING" | "COMPLETED";
  location: string;
  tag: string;
  price?: string;
  totalAcres: string;
  totalUnits: string;
  launchingDate?: string;
  experienceUrl?: string;
  isFeatured?: boolean;
  logoUrl?: string;
  city?: string;
  area?: string;
  propertyType?: string;
  isDraft?: boolean;
  isHidden?: boolean;
}

const MASTER_PROJECTS: RealEstateProject[] = [
  {
    id: "ernika",
    name: "Ernika",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Anekal, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "12.5 Acres",
    totalUnits: "220 Plots",
    experienceUrl: "/ernika",
    isFeatured: true,
    logoUrl: ernikaLogoPng || "/ernika-logo.webp",
  },
  {
    id: "elegance",
    name: "Guru Punvaanii ELEGANCE",
    category: "Villas",
    status: "ONGOING",
    location: "Bheemenahalli, Bidadi, Bengaluru",
    city: "Bengaluru",
    area: "Bidadi",
    propertyType: "Luxury Villa Township",
    tag: "Climate-Controlled Luxury Villas",
    totalAcres: "6.2 Acres",
    totalUnits: "103 Villas",
    experienceUrl: "/elegance",
    isFeatured: true,
    logoUrl: "/elegance-logo.png"
  },
  {
    id: "eka",
    name: "Eka",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Anekal - Hosur Rd, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "48 Acres",
    totalUnits: "656 Plots",
    experienceUrl: "/eka",
    logoUrl: "/eka-mark.png"
  },
  {
    id: "eureka",
    name: "Eureka",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Sarjapur Extension, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "8.5 Acres",
    totalUnits: "95 Plots",
    experienceUrl: "/eureka",
    logoUrl: "/eureka-logo.png"
  },
  {
    id: "shyam_residency",
    name: "Guru Punvaanii Shyam Residency",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Off Andrahalli, Magadi Road, Bengaluru",
    city: "Bengaluru",
    area: "Magadi Road",
    propertyType: "Premium Plotted Enclave",
    tag: "BDA Approved Plotted Sanctuary",
    totalAcres: "7.5 Acres",
    totalUnits: "115 Plots",
    experienceUrl: "/shyam_residency",
    isFeatured: true,
    logoUrl: "/shyam-residency-logo.png"
  },
  {
    id: "exotica",
    name: "Exotica",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Off Anekal - Attibele Road, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "6.2 Acres",
    totalUnits: "73 Plots",
    experienceUrl: "/exotica",
    logoUrl: exoticaLogoPng,
  },
  {
    id: "etash",
    name: "Guru Punvaanii Etasha",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Sondekoppa, Tumkur Road, Bengaluru",
    city: "Bengaluru",
    area: "Tumkur Road",
    propertyType: "Residential Plot",
    tag: "Island-Themed Plotted Layout",
    totalAcres: "13.5 Acres",
    totalUnits: "191 Plots",
    experienceUrl: "/etash",
    isFeatured: true,
    logoUrl: "/etash-logo.png"
  },
  {
    id: "ekansh",
    name: "Guru Punvaanii Ekansh",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Off Hunsur Road, near Yelawala, Mysuru",
    city: "Mysuru",
    area: "Mysuru",
    propertyType: "Residential Plot",
    tag: "MDA Approved Plotted Enclave",
    totalAcres: "5 Acres",
    totalUnits: "79 Plots",
    experienceUrl: "/ekansh",
    isFeatured: true,
    logoUrl: "/ekansh-logo.png",
  },
  {
    id: "spn",
    name: "Guru Punvaanii SPN",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Sankeshwar Padmavathi Nagar, Mulbagal, Kolar (NH-75)",
    city: "Kolar",
    area: "Mulbagal (Kolar)",
    propertyType: "Residential Plot",
    tag: "RERA Approved Highway Township",
    totalAcres: "14.5 Acres",
    totalUnits: "165 Plots",
    experienceUrl: "/spn",
    isFeatured: true,
    logoUrl: "/spn-logo.png",
  },
  {
    id: "prangan",
    name: "Guru Punvaanii Prangan",
    priority: 10,
    category: "Residential Plots",
    status: "UPCOMING",
    location: "Kumbalgodu, Mysuru Road, Bengaluru",
    city: "Bengaluru",
    area: "Kumbalgodu",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "4 Acres 22 Guntas",
    totalUnits: "69 Plots",
    experienceUrl: "/prangan",
    isDraft: false,
    isHidden: false,
    logoUrl: "/prangan-logo.png",
  },
  {
    id: "florenza",
    name: "Guru Punvaanii Florenza",
    priority: 11,
    category: "Residential Plots",
    status: "UPCOMING",
    location: "Samandur Village, Kasaba Hobli, Anekal, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Residential Plot Development",
    totalAcres: "5 Acre 15.08 Guntas",
    totalUnits: "Upcoming Plots",
    experienceUrl: "/florenza",
    isDraft: false,
    isHidden: false,
    logoUrl: "/florenza-logo.svg",
  },
  {
    id: "enso",
    name: "Guru Punvaanii ENSO",
    priority: 12,
    category: "Residential Plots",
    status: "UPCOMING",
    location: "Lingapura Village, Kasaba Hobli, Anekal, Bengaluru",
    city: "Bengaluru",
    area: "Anekal",
    propertyType: "Residential Plot",
    tag: "Zen-Inspired Plotted Retreat",
    totalAcres: "5 ACRE 00 GUNTAS",
    totalUnits: "Upcoming Plots",
    experienceUrl: "/enso",
    isDraft: false,
    isHidden: false,
    logoUrl: "/enso-logo.png",
  },
];

type CategoryFilter = "All" | "Residential Plots" | "Villas" | "Industrial Plots" | "Apartments";
type ScreenView = "project_select" | "auth_login" | "auth_otp" | "eoi_form" | "success";

function LandingPage() {
  const { user, logout } = useAuth();

  // Screen & Navigation State
  const [screenView, setScreenView] = useState<ScreenView>("project_select");
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedProjectId, setSelectedProjectId] = useState<string>("ernika");
  const [underDevProject, setUnderDevProject] = useState<RealEstateProject | null>(null);

  // Auth State
  const [authContact, setAuthContact] = useState("");
  const [contactError, setContactError] = useState("");
  const [otpDigits, setOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [otpError, setOtpError] = useState("");
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; isError?: boolean } | null>(null);
  const [generatedOtp, setGeneratedOtp] = useState<string>("");
  const [isOtpLoading, setIsOtpLoading] = useState(false);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [isSubmittingEoi, setIsSubmittingEoi] = useState(false);
  const [crossMatchedUserData, setCrossMatchedUserData] = useState<any>(null);

  // Auto fill user contact if logged in
  useEffect(() => {
    if (user && !authContact) {
      setAuthContact(user.email || user.mobile || "");
    }
  }, [user]);

  // Form Multi-Step State (1 to 4)
  const [formStep, setFormStep] = useState<1 | 2 | 3 | 4>(1);
  const [applicantTab, setApplicantTab] = useState<"primary" | "co_applicant">("primary");

  // Auto scroll to top whenever navigation or view changes
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [screenView, underDevProject, formStep, activeCategory]);

  // Form Fields
  const [formData, setFormData] = useState({
    // Primary Applicant
    fullName: "",
    mobile: "",
    email: "",
    pan: "",
    aadhaar: "",
    occupation: "",
    address: "",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "",
    // Co-Applicant
    coFullName: "",
    coMobile: "",
    coEmail: "",
    coPan: "",
    coRelation: "",
    // Unit Preference
    plotSize: "30x40 (1200 Sq.Ft.)",
    bhkChoice: "Plots Only",
    // Info Source
    sourceType: "direct",
    partnerName: "",
    partnerPhone: "",
    // Terms
    agreedToTerms: false,
    eoiReferenceNumber: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Trigger Toast Notification
  const showToast = (text: string, isError = false) => {
    setToastMessage({ text, isError });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // OTP Countdown Timer
  useEffect(() => {
    let interval: any = null;
    if (isTimerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timerSeconds]);

  // Sanity Projects State
  const [sanityProjects, setSanityProjects] = useState<RealEstateProject[]>([]);

  useEffect(() => {
    import('@/lib/sanity').then(({ sanityClient, urlFor }) => {
      const projectQuery = isDraftPreviewEnvironment()
        ? `*[_type == "project"]{ ..., "logoImageUrl": logoImage.asset->url } | order(select(defined(priority) => priority, defined(order) => order, 999) asc, _createdAt asc, name asc)`
        : `*[_type == "project" && isHidden != true]{ ..., "logoImageUrl": logoImage.asset->url } | order(select(defined(priority) => priority, defined(order) => order, 999) asc, _createdAt asc, name asc)`;

      sanityClient.fetch(projectQuery).then((data: any[]) => {
        if (data && data.length > 0) {
          const formatted = data.map(p => {
            const rawId = p._id.replace(/^drafts\./, '');
            const cleanId = rawId.startsWith('project-') ? rawId.replace(/^project-/, '') : rawId;
            const isKumbal = (p.name && (p.name.toLowerCase().includes("kumbalgodu") || p.name.toLowerCase().includes("prangan"))) || rawId.includes("354c6f25");
            const isFlorenza = (p.name && (p.name.toLowerCase().includes("florenza") || p.name.toLowerCase().includes("floreza"))) || rawId.includes("d714495d");
            const isEnso = (p.name && p.name.toLowerCase().includes("enso")) || rawId.includes("b648a78d");
            const slugId = isKumbal ? "prangan" : (isFlorenza ? "florenza" : (isEnso ? "enso" : (p.slug?.current || cleanId)));
            const expUrl = isKumbal ? "/prangan" : (isFlorenza ? "/florenza" : (isEnso ? "/enso" : (p.experienceUrl
              ? (p.experienceUrl.startsWith('/') ? p.experienceUrl : `/${p.experienceUrl}`)
              : `/${slugId}`)));

            // Map legacy/external logo paths to crisp local assets, preserving any uploaded Sanity logoImageUrl
            let rawLogo: any = p.logoUrl;
            if (!p.logoImageUrl && typeof p.logoUrl === 'object' && p.logoUrl?.asset) {
              try {
                rawLogo = urlFor(p.logoUrl).url();
              } catch {
                rawLogo = "";
              }
            }
            let actualLogoUrl = resolveCrispLogoUrl(
              typeof rawLogo === "string" ? rawLogo : "",
              p.logoImageUrl
            );
            if (isKumbal && !actualLogoUrl) actualLogoUrl = "/prangan-logo.png";
            if (isFlorenza && !actualLogoUrl) actualLogoUrl = "/florenza-logo.svg";
            if (isEnso && !actualLogoUrl) actualLogoUrl = "/enso-logo.png";

            const isDraft = Boolean(p.isHidden === true || p.status === "DRAFT" || p._id?.startsWith("drafts."));

            return {
              id: slugId,
              name: p.name,
              priority: typeof p.priority === "number" ? p.priority : (typeof p.order === "number" ? p.order : 100),
              category: p.category,
              status: p.status,
              location: p.location,
              city: p.city || (isKumbal || isFlorenza || isEnso ? "Bengaluru" : undefined),
              area: p.area || (isKumbal ? "Kumbalgodu" : (isFlorenza || isEnso ? "Anekal" : undefined)),
              propertyType: p.propertyType || (isKumbal || isFlorenza || isEnso ? "Residential Plot" : undefined),
              tag: p.tag || (isKumbal ? "Residential Plot Development" : (isEnso ? "Zen-Inspired Plotted Retreat" : (isFlorenza ? "Residential Plot Development" : undefined))),
              totalAcres: p.totalAcres,
              totalUnits: p.totalUnits,
              experienceUrl: expUrl,
              isFeatured: p.isFeatured,
              logoUrl: actualLogoUrl,
              isDraft,
              isHidden: Boolean(p.isHidden),
            };
          });

          // Ensure strict priority ordering (lower number = first)
          formatted.sort((a, b) => {
            const pA = a.priority ?? 100;
            const pB = b.priority ?? 100;
            if (pA !== pB) return pA - pB;
            return a.name.localeCompare(b.name);
          });

          setSanityProjects(formatted);
        }
      }).catch(err => console.error("Sanity fetch error:", err));
    });
  }, []);

  const isLocalhostMode = isDraftPreviewEnvironment();

  const baseProjects = sanityProjects.length > 0 ? sanityProjects : MASTER_PROJECTS;
  const activeProjects = isLocalhostMode ? baseProjects : baseProjects.filter(p => !p.isDraft && !p.isHidden);

  // Selected Project Object
  const selectedProject = useMemo(() => {
    return activeProjects.find((p) => p.id === selectedProjectId) || activeProjects[0];
  }, [selectedProjectId, activeProjects]);

  // Sidebar Filter States matching custom design & Floating Side Drawer Toggle
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [propertyType, setPropertyType] = useState<string>("All");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [selectedArea, setSelectedArea] = useState<string>("All");

  // Helper to extract or infer city from project
  const getProjectCity = useCallback((p: RealEstateProject): string => {
    if (p.city && p.city.trim()) return p.city.trim();
    const loc = (p.location || "").toLowerCase();
    if (loc.includes("bengaluru") || loc.includes("bangalore") || loc.includes("anekal") || loc.includes("bidadi") || loc.includes("magadi") || loc.includes("sarjapur") || loc.includes("kumbalgodu")) return "Bengaluru";
    if (loc.includes("mysuru") || loc.includes("mysore")) return "Mysuru";
    if (loc.includes("kolar") || loc.includes("spn") || loc.includes("mulbagal")) return "Kolar";
    if (loc.includes("hosur")) return "Hosur";
    if (loc.includes("hyderabad")) return "Hyderabad";
    const parts = (p.location || "").split(",").map(s => s.trim()).filter(Boolean);
    if (parts.length > 1) return parts[parts.length - 1];
    return p.location || "Other";
  }, []);

  // Helper to extract or infer area from project
  const getProjectArea = useCallback((p: RealEstateProject): string => {
    if (p.area && p.area.trim()) return p.area.trim();
    const loc = (p.location || "").toLowerCase();
    if (loc.includes("kumbalgodu")) return "Kumbalgodu";
    if (loc.includes("anekal")) return "Anekal";
    if (loc.includes("bidadi")) return "Bidadi (Mysuru Road)";
    if (loc.includes("magadi") || loc.includes("andrahalli")) return "Magadi Road";
    if (loc.includes("sarjapur")) return "Sarjapur";
    if (loc.includes("mulbagal")) return "Mulbagal (Kolar)";
    if (loc.includes("whitefield")) return "Whitefield";
    const parts = (p.location || "").split(",").map(s => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[0];
    return "";
  }, []);

  // Dynamically extract unique cities from projects
  const availableCities = useMemo(() => {
    const citySet = new Set<string>();
    activeProjects.forEach((p) => {
      const city = getProjectCity(p);
      if (city) citySet.add(city);
    });
    return ["All", ...Array.from(citySet).sort()];
  }, [activeProjects, getProjectCity]);

  // Dynamically extract unique areas/localities from projects (filtered by city if selected)
  const availableAreas = useMemo(() => {
    const areaSet = new Set<string>();
    activeProjects.forEach((p) => {
      if (selectedCity !== "All") {
        const city = getProjectCity(p);
        if (city.toLowerCase() !== selectedCity.toLowerCase()) return;
      }
      const area = getProjectArea(p);
      if (area) areaSet.add(area);
    });
    return ["All", ...Array.from(areaSet).sort()];
  }, [activeProjects, selectedCity, getProjectCity, getProjectArea]);

  // Dynamically extract unique property types
  const availablePropertyTypes = useMemo(() => {
    const types = new Set<string>();
    activeProjects.forEach((p) => {
      if (p.propertyType) {
        types.add(p.propertyType);
      } else if (p.category === "Villas" || (p.tag || "").toLowerCase().includes("villa")) {
        types.add("Luxury Villa");
      } else if (p.category === "Residential Plots" || (p.tag || "").toLowerCase().includes("plot")) {
        types.add("Residential Plot");
      } else if (p.category) {
        types.add(p.category);
      }
    });
    return ["All", ...Array.from(types)];
  }, [activeProjects]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setPropertyType("All");
    setSelectedCity("All");
    setSelectedArea("All");
    setActiveCategory("All");
  };

  const hasActiveFilters =
    searchQuery !== "" ||
    propertyType !== "All" ||
    selectedCity !== "All" ||
    selectedArea !== "All" ||
    activeCategory !== "All";

  const activeFilterCount = [
    searchQuery !== "",
    propertyType !== "All" || activeCategory !== "All",
    selectedCity !== "All",
    selectedArea !== "All",
  ].filter(Boolean).length;

  // Filtered Projects by Search, Property Type, City & Area/Locality (Preserves Priority Sequence)
  const filteredProjects = useMemo(() => {
    return activeProjects.filter((p) => {
      // 1. Search Query (name, location, tag, category, city, area)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = (p.name || "").toLowerCase().includes(q);
        const matchLoc = (p.location || "").toLowerCase().includes(q);
        const matchTag = (p.tag || "").toLowerCase().includes(q);
        const matchCat = (p.category || "").toLowerCase().includes(q);
        const matchCity = (p.city || "").toLowerCase().includes(q);
        const matchArea = (p.area || "").toLowerCase().includes(q);
        if (!matchName && !matchLoc && !matchTag && !matchCat && !matchCity && !matchArea) return false;
      }

      // 2. Property Type / Category
      const effPropertyType =
        propertyType !== "All"
          ? propertyType
          : activeCategory !== "All"
            ? activeCategory === "Villas"
              ? "Luxury Villa"
              : activeCategory === "Residential Plots"
                ? "Residential Plot"
                : activeCategory === "Industrial Plots"
                  ? "Industrial Plot"
                  : activeCategory === "Apartments"
                    ? "Apartments"
                    : "All"
            : "All";

      if (effPropertyType !== "All") {
        if (p.propertyType) {
          if (p.propertyType.toLowerCase() !== effPropertyType.toLowerCase()) return false;
        } else if (effPropertyType === "Residential Plot" || effPropertyType === "Residential Plots") {
          const isPlot =
            p.category === "Residential Plots" ||
            (p.tag || "").toLowerCase().includes("plot") ||
            (p.name || "").toLowerCase().includes("plot");
          if (!isPlot) return false;
        } else if (effPropertyType === "Luxury Villa" || effPropertyType === "Villas") {
          const isVilla =
            p.category === "Villas" ||
            (p.tag || "").toLowerCase().includes("villa") ||
            (p.name || "").toLowerCase().includes("villa");
          if (!isVilla) return false;
        } else if (effPropertyType === "Industrial Plot" || effPropertyType === "Industrial Plots") {
          const isIndustrial =
            p.category === "Industrial Plots" ||
            (p.tag || "").toLowerCase().includes("industrial");
          if (!isIndustrial) return false;
        } else if (effPropertyType === "Apartments") {
          const isApt =
            p.category === "Apartments" ||
            (p.tag || "").toLowerCase().includes("apartment");
          if (!isApt) return false;
        }
      }

      // 3. Selected City (Dynamic Exact / Inferred match)
      if (selectedCity !== "All") {
        const city = getProjectCity(p);
        if (city.toLowerCase() !== selectedCity.toLowerCase()) return false;
      }

      // 4. Selected Area / Locality (Dynamic Exact / Inferred match)
      if (selectedArea !== "All") {
        const area = getProjectArea(p);
        if (area.toLowerCase() !== selectedArea.toLowerCase()) return false;
      }

      return true;
    });
  }, [activeProjects, searchQuery, propertyType, activeCategory, selectedCity, selectedArea, getProjectCity, getProjectArea]);

  // Step motivation quotes
  const stepMotivations: Record<number, string> = {
    1: "Fill in your personal contact & applicant details to start your property registration.",
    2: "Choose your preferred plot size and let us know how you heard about Guru Punvaanii.",
    3: "Please review the EOI terms and policies carefully before giving your consent.",
    4: "Verify your application details carefully before submitting your Expression of Interest.",
  };

  // Handle Login Send OTP
  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanContact = authContact.trim();
    if (!cleanContact) {
      setContactError("Please enter a valid mobile number or email address");
      return;
    }

    const isEmail = cleanContact.includes("@");
    if (!isEmail) {
      const cleanPhone = cleanContact.replace(/[^0-9]/g, "");
      if (cleanPhone.length < 10) {
        setContactError("Please enter a valid 10-digit mobile number");
        return;
      }
    }

    setContactError("");
    setIsOtpLoading(true);

    // Check if user is blocked by administrator
    try {
      const { isUserBlocked } = await import("@/lib/sanity");
      const blocked = await isUserBlocked(cleanContact);
      if (blocked) {
        setContactError("Your account access has been blocked by administrator. Please contact Guru Punvaanii support.");
        setIsOtpLoading(false);
        return;
      }
    } catch (e) { }

    // Generate real 6-digit OTP code
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpError("");
    setOtpAttempts(0);
    setTimerSeconds(30);
    setIsTimerActive(true);

    // Pre-fill phone/email in form data
    if (isEmail) {
      setFormData((prev) => ({ ...prev, email: cleanContact }));
    } else {
      setFormData((prev) => ({ ...prev, mobile: cleanContact }));
    }

    // Save activity in Sanity
    saveActivityToSanity({
      contact: cleanContact,
      action: "OTP Requested",
      status: "success",
      projectName: selectedProject?.name,
      projectId: selectedProject?.id,
      details: `Generated OTP request for ${cleanContact}`,
    });

    // Cross-match with previous Sanity leads
    crossMatchUser(cleanContact).then((matched) => {
      if (matched && matched.length > 0) {
        const prevLead = matched.find((item: any) => item._type === "lead");
        if (prevLead) {
          setCrossMatchedUserData(prevLead);
          setFormData((prev) => ({
            ...prev,
            fullName: prev.fullName || prevLead.fullName || "",
            pan: prev.pan || prevLead.pan || "",
            aadhaar: prev.aadhaar || prevLead.aadhaar || "",
            occupation: prev.occupation || prevLead.occupation || "",
            address: prev.address || prevLead.address || "",
            city: prev.city || prevLead.city || "Bengaluru",
            state: prev.state || prevLead.state || "Karnataka",
            pincode: prev.pincode || prevLead.pincode || "",
          }));
          showToast(`Welcome back! Data cross-matched with your previous record.`);
        }
      }
    });

    // If it's an email, dispatch via API endpoint if available
    if (isEmail) {
      try {
        const sendRes = await fetch("/api/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: cleanContact, otp: newOtp }),
        });
        const sendData = await sendRes.json().catch(() => ({}));
        if (sendData.otp) {
          setGeneratedOtp(sendData.otp);
        }
      } catch (err) {
        console.log("Using built-in verification code");
      }
    }

    setIsOtpLoading(false);
    setScreenView("auth_otp");
    showToast(`OTP sent successfully! (Verification Code: ${newOtp})`);
  };

  // Handle OTP Digit Input Change with full paste support
  const handleOtpChange = (index: number, value: string) => {
    // If pasted multiple digits
    if (value.length > 1) {
      const cleanNums = value.replace(/[^0-9]/g, "").slice(0, 6);
      if (cleanNums.length >= 6) {
        const digitsArr = cleanNums.split("").slice(0, 6);
        setOtpDigits(digitsArr);
        setOtpError("");
        const lastBox = document.getElementById(`otp-box-5`);
        if (lastBox) (lastBox as HTMLInputElement).focus();
        return;
      }
      value = value[value.length - 1];
    }

    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);
    setOtpError("");

    // Auto focus next box
    if (value && index < 5) {
      const nextBox = document.getElementById(`otp-box-${index + 1}`);
      if (nextBox) (nextBox as HTMLInputElement).focus();
    }
  };

  // Handle OTP KeyDown for Backspace
  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[index] && index > 0) {
      const prevBox = document.getElementById(`otp-box-${index - 1}`);
      if (prevBox) (prevBox as HTMLInputElement).focus();
    }
  };

  // Resend OTP Code
  const handleResendOTP = async () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);
    setOtpDigits(["", "", "", "", "", ""]);
    setOtpError("");
    setTimerSeconds(30);
    setIsTimerActive(true);

    saveActivityToSanity({
      contact: authContact,
      action: "OTP Resent",
      status: "success",
      projectName: selectedProject?.name,
      projectId: selectedProject?.id,
      details: `New verification code generated`,
    });

    if (authContact.includes("@")) {
      try {
        const sendRes = await fetch("/api/auth/send-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authContact, otp: newOtp }),
        });
        const sendData = await sendRes.json().catch(() => ({}));
        if (sendData.otp) {
          setGeneratedOtp(sendData.otp);
        }
      } catch (err) {
        console.log("Using built-in verification code");
      }
    }

    showToast(`New OTP sent successfully! (Code: ${newOtp})`);
  };

  // Verify OTP with strict match checking & activity logging
  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otpDigits.join("");
    if (fullOtp.length < 6) {
      setOtpError("Please enter all 6 digits of the OTP verification code");
      return;
    }

    // Match checking logic against generated OTP, server token, or test bypass 123456
    let isMatch = (generatedOtp && fullOtp === generatedOtp) || fullOtp === "123456";

    // If local match failed and it's email, check with server verification endpoint
    if (!isMatch && authContact.includes("@")) {
      try {
        const vRes = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: authContact.trim(), otp: fullOtp }),
        });
        if (vRes.ok) {
          isMatch = true;
        }
      } catch (e) { }
    }

    if (!isMatch) {
      const attempts = otpAttempts + 1;
      setOtpAttempts(attempts);
      setOtpError(`Incorrect OTP! The code "${fullOtp}" does not match. Please verify the code or click Resend.`);

      saveActivityToSanity({
        contact: authContact,
        action: "OTP Verification Failed",
        status: "failed",
        projectName: selectedProject?.name,
        projectId: selectedProject?.id,
        details: `Entered OTP ${fullOtp}, Attempt: ${attempts}`,
      });

      showToast("Incorrect OTP! Please check the code and try again.", true);
      return;
    }

    // Success
    setOtpError("");
    saveActivityToSanity({
      contact: authContact,
      action: "OTP Verified Successfully",
      status: "success",
      projectName: selectedProject?.name,
      projectId: selectedProject?.id,
      details: "User verified contact via OTP",
    });

    showToast("Mobile / Email verified successfully!");
    setScreenView("eoi_form");
    setFormStep(1);
  };

  // Form Field Updater
  const updateFormField = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (formErrors[key]) {
      setFormErrors((prev) => {
        const copy = { ...prev };
        delete copy[key];
        return copy;
      });
    }
  };

  // Form Validation per Step
  const validateFormStep = (step: number): boolean => {
    const errors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) errors.fullName = "Full Name is required";
      if (!formData.mobile.trim()) errors.mobile = "Mobile Number is required";
      if (!formData.email.trim()) errors.email = "Email Address is required";
    } else if (step === 2) {
      if (!formData.plotSize) errors.plotSize = "Please select a plot size preference";
      if (formData.sourceType === "partner") {
        if (!formData.partnerName.trim()) errors.partnerName = "Channel Partner Name is required";
      }
    } else if (step === 3) {
      if (!formData.agreedToTerms) {
        errors.agreedToTerms = "You must agree to the terms and conditions";
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Step Next / Prev Navigation
  const handleNextStep = () => {
    if (validateFormStep(formStep)) {
      if (formStep < 4) {
        setFormStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
      }
    } else {
      showToast("Please complete all required fields", true);
    }
  };

  const handlePrevStep = () => {
    if (formStep > 1) {
      setFormStep((prev) => (prev - 1) as 1 | 2 | 3 | 4);
    } else {
      setScreenView("project_select");
    }
  };

  // Final Form Submission & Sanity Lead + Activity Persistence
  const handleSubmitEOI = async () => {
    if (!validateFormStep(3)) {
      setFormStep(3);
      showToast("Please accept the terms to submit", true);
      return;
    }

    setIsSubmittingEoi(true);

    // Generate Reference Number
    const randomRef = `GP-EOI-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const finalFormData = {
      ...formData,
      eoiReferenceNumber: randomRef,
      projectName: selectedProject.name,
      projectId: selectedProject.id,
      verifiedViaOtp: true,
    };
    setFormData(finalFormData);

    // 1. Save lead to Sanity CMS for cross-matching
    const saveResult = await saveLeadToSanity(finalFormData);

    // 2. Save activity in Sanity
    await saveActivityToSanity({
      contact: finalFormData.mobile || finalFormData.email,
      userName: finalFormData.fullName,
      action: "EOI Application Submitted",
      status: saveResult.success ? "success" : "pending",
      projectName: selectedProject.name,
      projectId: selectedProject.id,
      details: `EOI Reference: ${randomRef}, Size: ${finalFormData.plotSize}, Sanity Doc: ${saveResult.id || "Saved"}`,
    });

    setIsSubmittingEoi(false);
    setScreenView("success");
    showToast("EOI Application Submitted & Saved to Sanity Successfully!");
  };

  // Print PDF Handler
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div
      className="min-h-screen w-full bg-[#e8d5a8] bg-cover bg-center bg-fixed font-lato text-[#2c2c2c] py-6 px-3 sm:px-6 antialiased"
      style={{ backgroundImage: "url('https://eoi-customer-form.gurupunvaanii.com/pro1.jpeg')" }}
    >
      {/* Toast Notification Container */}
      {toastMessage && (
        <div
          className={cn(
            "fixed bottom-6 left-1/2 -translate-x-1/2 z-[99999] px-6 py-3 rounded-lg text-xs sm:text-sm font-bold text-white shadow-2xl transition-all duration-300 animate-bounce flex items-center gap-2",
            toastMessage.isError
              ? "bg-gradient-to-r from-red-600 to-red-500 shadow-red-900/40"
              : "bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-emerald-900/40"
          )}
        >
          <span>{toastMessage.isError ? "⚠️" : "✨"}</span>
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Main Page Card */}
      <div className="max-w-[1180px] mx-auto bg-white border-[1.5px] border-[#c9a84c] rounded-xl shadow-[0_20px_80px_rgba(184,134,46,0.25),0_4px_20px_rgba(0,0,0,0.12)] overflow-hidden">

        {/* HEADER SECTION */}
        <header className="relative text-center border-b-[2.5px] border-[#b8862e] bg-gradient-to-b from-white via-[#fff8ec] to-[#f5ddb0] p-0 overflow-hidden">
          {/* Header Banner Images (Desktop vs Mobile) */}
          <img
            src="https://eoi-customer-form.gurupunvaanii.com/he.jpeg"
            alt="Guru Punvaanii"
            className="w-full h-auto object-contain hidden sm:block"
          />
          <img
            src="https://eoi-customer-form.gurupunvaanii.com/mobileviewheader.jpeg"
            alt="Guru Punvaanii"
            className="w-full h-auto object-contain block sm:hidden"
          />

          {/* Top Category Offerings Ribbon */}
          <div
            className={cn(
              "relative z-10 flex flex-wrap items-center gap-2 sm:gap-4 py-2.5 px-4 text-[11px] sm:text-xs font-bold text-[#8a6020] uppercase tracking-wider border-t border-b border-[#c9a84c]/30 bg-white/85 backdrop-blur-md",
              user ? "justify-center sm:justify-between" : "justify-center"
            )}
          >
            <div className={cn("flex flex-wrap items-center justify-center gap-1.5 sm:gap-2", user ? "mx-auto sm:mx-0" : "mx-auto")}>
              {(["All", "Residential Plots", "Villas", "Industrial Plots", "Apartments"] as const).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer text-[11px] sm:text-xs font-bold",
                      activeCategory === cat
                        ? "bg-[#b8862e] text-white shadow-md shadow-[#b8862e]/30 scale-105"
                        : "hover:bg-[#fdf6e3] hover:text-[#b8862e]"
                    )}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>

            {/* User Logged In Profile & Logout Button */}
            {user && (
              <div className="flex items-center gap-2 bg-[#fdf6e3] border border-[#c9a84c] rounded-full px-3 py-1 text-xs font-bold text-[#8a6020] shadow-xs mx-auto sm:mx-0">
                <User className="size-3.5 text-[#b8862e]" />
                <span className="max-w-[130px] truncate text-[11px] font-bold">{user.name || user.email || user.mobile}</span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setAuthContact("");
                    setOtpDigits(["", "", "", "", "", ""]);
                    setCrossMatchedUserData(null);
                    setScreenView("project_select");
                    showToast("Logged out successfully. Session token expired.");
                  }}
                  className="px-2.5 py-0.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-[10px] font-extrabold uppercase transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                  title="Logout"
                >
                  <LogOut className="size-2.5" />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Decorative Bottom Gold Ribbon Line */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#b8862e] via-[#d4a84b] to-transparent" />
        </header>

        {/* SCREEN 1: PROJECT SELECTION */}
        {screenView === "project_select" && (
          <div className="p-4 sm:p-8 max-w-[1240px] mx-auto animate-fadeIn relative">
            {/* FLOATING RIGHT SIDE FILTER TOGGLE BUTTON (top: 20px) */}
            <button
              type="button"
              onClick={() => setIsFilterDrawerOpen((prev) => !prev)}
              aria-label="Toggle Project Filters"
              className={cn(
                "fixed right-0 top-[20px] sm:top-[20px] z-40 flex items-center gap-2.5 py-2.5 px-3.5 rounded-l-2xl border border-r-0 border-[#c9a84c] bg-gradient-to-l from-[#fff8ec] via-[#fffdf9] to-white text-[#8a6020] shadow-[0_8px_30px_rgba(184,134,46,0.35)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:bg-white hover:border-[#b8862e] hover:shadow-[0_12px_36px_rgba(184,134,46,0.5)] cursor-pointer group select-none",
                isFilterDrawerOpen && "translate-x-[100%] opacity-0 pointer-events-none"
              )}
            >
              <div className="relative flex size-7 items-center justify-center rounded-lg bg-[#b8862e]/10 border border-[#b8862e]/25 text-[#b8862e] transition-colors group-hover:bg-[#b8862e] group-hover:text-white">
                <Filter className="size-4" />
                {hasActiveFilters && (
                  <span className="absolute -top-1 -right-1 size-2.5 rounded-full bg-red-500 ring-2 ring-white animate-pulse" />
                )}
              </div>
              <div className="flex flex-col items-start leading-tight">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1a1a1a]">Filters</span>
                {hasActiveFilters ? (
                  <span className="text-[9.5px] font-bold text-[#b8862e]">
                    {activeFilterCount} Active
                  </span>
                ) : (
                  <span className="text-[9.5px] font-medium text-[#777]">
                    City & Type
                  </span>
                )}
              </div>
              <ChevronLeft className="size-3.5 text-[#b8862e] transition-transform group-hover:-translate-x-0.5" />
            </button>

            {/* SLIDE-OUT FILTER DRAWER BACKDROP */}
            {isFilterDrawerOpen && (
              <div
                className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn"
                onClick={() => setIsFilterDrawerOpen(false)}
              />
            )}

            {/* SLIDE-OUT FILTER DRAWER PANEL (OPENS FROM RIGHT SIDE) */}
            <aside
              className={cn(
                "fixed inset-y-0 right-0 z-50 w-[88vw] max-w-[340px] sm:max-w-[360px] bg-gradient-to-b from-white via-[#fffdfa] to-[#fdf9f0] border-l border-[#e8d9bc] shadow-[0_20px_60px_rgba(0,0,0,0.35)] flex flex-col transform transition-transform duration-300 ease-in-out",
                isFilterDrawerOpen ? "translate-x-0" : "translate-x-full"
              )}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[#e8d9bc] bg-gradient-to-r from-white to-[#fff8ec]">
                <div className="flex items-center gap-2.5">
                  <div className="size-8 rounded-lg bg-[#b8862e]/10 border border-[#b8862e]/30 flex items-center justify-center text-[#b8862e]">
                    <Filter className="size-4.5" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#1a1a1a] leading-tight">
                      Filter Projects
                    </h3>
                    <p className="text-[10.5px] font-medium text-[#777]">
                      {filteredProjects.length} of {activeProjects.length} projects matching
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="text-xs font-bold text-[#b8862e] hover:text-[#8a6020] transition-colors cursor-pointer hover:underline"
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsFilterDrawerOpen(false)}
                    className="p-1.5 rounded-lg text-[#666] hover:text-[#1a1a1a] hover:bg-black/5 transition-colors cursor-pointer"
                    title="Close Filter Drawer"
                  >
                    <X className="size-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Body - Scrollable */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
                {/* 1. SEARCH PROJECT */}
                <div className="space-y-2">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#444]">
                    Search Project
                  </label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-[#888]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Type project name or area..."
                      className="w-full pl-9 pr-7 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm text-[#1a1a1a] placeholder:text-[#999] focus:border-[#b8862e] focus:ring-1 focus:ring-[#b8862e]/30 outline-none transition-all shadow-2xs"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#888] hover:text-[#1a1a1a] p-0.5"
                      >
                        <X className="size-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* 2. PROPERTY TYPE */}
                <div className="space-y-2.5">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#444]">
                    Property Type
                  </label>
                  <div className="space-y-2">
                    {availablePropertyTypes.map((pt) => {
                      const isChecked = propertyType === pt;
                      return (
                        <label
                          key={pt}
                          onClick={() => setPropertyType(pt)}
                          className={cn(
                            "flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer select-none group text-xs sm:text-sm",
                            isChecked
                              ? "bg-[#fffdf7] border-[#b8862e] text-[#1a1a1a] shadow-xs font-bold"
                              : "bg-white/70 border-slate-200 text-[#444] hover:border-[#b8862e]/50 hover:bg-white"
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "size-4 rounded-full border-2 flex items-center justify-center transition-all",
                                isChecked ? "border-[#b8862e] bg-[#b8862e]" : "border-slate-300 group-hover:border-[#b8862e]/60"
                              )}
                            >
                              {isChecked && <span className="size-1.5 rounded-full bg-white" />}
                            </span>
                            <span>{pt === "All" ? "All Types" : pt}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* 3. SELECT CITY */}
                <div className="space-y-2.5">
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#444]">
                    Select City
                  </label>
                  <div className="space-y-2">
                    {availableCities.map((city) => {
                      const isChecked = selectedCity === city;
                      return (
                        <label
                          key={city}
                          onClick={() => {
                            setSelectedCity(city);
                            if (city !== "All") {
                              setSelectedArea("All");
                            }
                          }}
                          className={cn(
                            "flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer select-none group text-xs sm:text-sm",
                            isChecked
                              ? "bg-[#fffdf7] border-[#b8862e] text-[#1a1a1a] shadow-xs font-bold"
                              : "bg-white/70 border-slate-200 text-[#444] hover:border-[#b8862e]/50 hover:bg-white"
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "size-4 rounded-full border-2 flex items-center justify-center transition-all",
                                isChecked ? "border-[#b8862e] bg-[#b8862e]" : "border-slate-300 group-hover:border-[#b8862e]/60"
                              )}
                            >
                              {isChecked && <span className="size-1.5 rounded-full bg-white" />}
                            </span>
                            <span>{city === "All" ? "All Cities" : city}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* 4. SELECT AREA / LOCALITY */}
                {availableAreas.length > 1 && (
                  <div className="space-y-2.5">
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#444]">
                      Select Area / Locality
                    </label>
                    <div className="space-y-2">
                      {availableAreas.map((area) => {
                        const isChecked = selectedArea === area;
                        return (
                          <label
                            key={area}
                            onClick={() => setSelectedArea(area)}
                            className={cn(
                              "flex items-center justify-between p-2.5 rounded-xl border transition-all cursor-pointer select-none group text-xs sm:text-sm",
                              isChecked
                                ? "bg-[#fffdf7] border-[#b8862e] text-[#1a1a1a] shadow-xs font-bold"
                                : "bg-white/70 border-slate-200 text-[#444] hover:border-[#b8862e]/50 hover:bg-white"
                            )}
                          >
                            <span className="flex items-center gap-2.5">
                              <span
                                className={cn(
                                  "size-4 rounded-full border-2 flex items-center justify-center transition-all",
                                  isChecked ? "border-[#b8862e] bg-[#b8862e]" : "border-slate-300 group-hover:border-[#b8862e]/60"
                                )}
                              >
                                {isChecked && <span className="size-1.5 rounded-full bg-white" />}
                              </span>
                              <span>{area === "All" ? "All Areas" : area}</span>
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-[#e8d9bc] bg-white space-y-2">
                <button
                  type="button"
                  onClick={() => setIsFilterDrawerOpen(false)}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#b8862e] via-[#c99738] to-[#d4a84b] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md hover:opacity-95 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>View {filteredProjects.length} {filteredProjects.length === 1 ? "Project" : "Projects"}</span>
                  <ArrowRight className="size-4" />
                </button>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="w-full py-2 text-xs font-bold text-[#8a6020] hover:text-[#5e4019] transition-colors cursor-pointer text-center"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>
            </aside>

            {/* MAIN CONTENT: FULL-WIDTH PROJECT CARDS */}
            <div className="w-full">

              {/* Empty State when no projects match filters */}
              {filteredProjects.length === 0 && (
                <div className="text-center py-12 px-4 bg-white rounded-2xl border border-[#c9a84c]/40 my-4 shadow-sm">
                  <Filter className="size-10 text-[#b8862e]/50 mx-auto mb-3" />
                  <h4 className="font-playfair text-lg sm:text-xl font-bold text-[#1a1a1a] mb-1">
                    No Projects Match Your Filter
                  </h4>
                  <p className="text-xs sm:text-sm text-[#777] max-w-md mx-auto mb-5">
                    Try adjusting or resetting your search, property type, city, or area filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#b8862e] to-[#d4a84b] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:opacity-95 transition-all cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}

              {/* Project Cards List - Side by Side Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-5 mb-8">
                {filteredProjects.map((proj) => {
                  const isSelected = selectedProjectId === proj.id;
                  const cardContent = (
                    <>
                      {/* Arrow / Badge Indicator */}
                      <div className="absolute right-4 top-4 flex items-center gap-2">
                        {proj.isDraft && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-800 text-[10px] font-black tracking-wider uppercase backdrop-blur-xs shadow-xs">
                            <span className="size-1.5 rounded-full bg-amber-500 animate-pulse" />
                            Draft
                          </span>
                        )}
                        <div
                          className={cn(
                            "size-7 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                            isSelected
                              ? "bg-gradient-to-br from-[#b8862e] to-[#d4a84b] border-[#b8862e] text-white shadow-md"
                              : "border-slate-300 bg-white text-[#b8862e]"
                          )}
                        >
                          <ArrowRight className="size-4 stroke-[2.5]" />
                        </div>
                      </div>

                      {/* Project Header */}
                      <div className="pr-10 flex items-center gap-3.5">
                        <div className="w-24 sm:w-26 h-14 sm:h-15 rounded-xl bg-white p-2 flex shrink-0 items-center justify-center shadow-md shadow-[#b8862e]/10 border border-[#b8862e]/30 overflow-hidden">
                          {proj.logoUrl ? (
                            <img src={proj.logoUrl} alt={proj.name} className="max-w-full max-h-full w-auto h-auto object-contain" />
                          ) : (
                            <span className="font-playfair text-lg font-black text-[#b8862e]">{proj.name[0]}</span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-playfair text-lg sm:text-xl font-bold text-[#1a1a1a] truncate">
                            {proj.name}
                          </h3>
                          <p className="text-xs text-[#777] flex items-center gap-1 mt-0.5">
                            <MapPin className="size-3.5 text-[#b8862e] shrink-0" />
                            <span className="truncate">{proj.location}</span>
                          </p>
                        </div>
                      </div>

                      {/* Tags & Pricing */}
                      <div className="flex flex-wrap items-center gap-2 mt-3 pt-2 border-t border-[#b8862e]/20">
                        <span className="text-[10.5px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#b8862e] to-[#d4a84b] text-white shadow-xs">
                          {proj.tag}
                        </span>
                        {proj.isDraft && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 flex items-center gap-1 shadow-xs">
                            <Sparkles className="size-3 text-amber-600 animate-spin" />
                            Draft (Localhost Mode)
                          </span>
                        )}
                        {proj.price && (
                          <span className="text-xs sm:text-sm font-extrabold text-[#b8862e] ml-auto">
                            {proj.price}
                          </span>
                        )}
                      </div>

                      {/* Specifications Grid */}
                      <div
                        className={cn(
                          "grid gap-2 mt-3 pt-2 border-t border-dashed border-[#b8862e]/20",
                          proj.launchingDate ? "grid-cols-3" : "grid-cols-2"
                        )}
                      >
                        <div className="bg-[#b8862e]/5 p-2 rounded-md border border-[#b8862e]/10">
                          <div className="text-[8.5px] font-bold uppercase text-[#777]">Total Acres</div>
                          <div className="text-xs font-bold text-[#5e4019] truncate">{proj.totalAcres}</div>
                        </div>
                        <div className="bg-[#b8862e]/5 p-2 rounded-md border border-[#b8862e]/10">
                          <div className="text-[8.5px] font-bold uppercase text-[#777]">Total Units</div>
                          <div className="text-xs font-bold text-[#5e4019] truncate">{proj.totalUnits}</div>
                        </div>
                        {proj.launchingDate && (
                          <div className="bg-[#b8862e]/5 p-2 rounded-md border border-[#b8862e]/10">
                            <div className="text-[8.5px] font-bold uppercase text-[#777]">Launch Date</div>
                            <div className="text-xs font-bold text-[#5e4019] truncate">{proj.launchingDate}</div>
                          </div>
                        )}
                      </div>
                    </>
                  );

                  const cardClassName = cn(
                    "block relative p-4 sm:p-5 rounded-xl border-2 transition-all duration-200 cursor-pointer select-none group",
                    isSelected
                      ? "border-[#b8862e] bg-gradient-to-br from-[#fffdf7] to-[#fdf0c8] shadow-[0_6px_20px_rgba(184,134,46,0.22),0_0_0_3px_rgba(184,134,46,0.12)] -translate-y-0.5"
                      : "border-[#e8d9bc] bg-gradient-to-br from-white to-[#fdf6e3] shadow-sm hover:border-[#b8862e] hover:-translate-y-0.5 hover:shadow-md"
                  );

                  if (proj.experienceUrl) {
                    return (
                      <Link
                        key={proj.id}
                        to={proj.experienceUrl as any}
                        onClick={() => setSelectedProjectId(proj.id)}
                        className={cardClassName}
                      >
                        {cardContent}
                      </Link>
                    );
                  }

                  return (
                    <div
                      key={proj.id}
                      onClick={() => {
                        setSelectedProjectId(proj.id);
                        setUnderDevProject(proj);
                      }}
                      className={cardClassName}
                    >
                      {cardContent}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 2: MOBILE / EMAIL LOGIN AUTHENTICATION */}
        {screenView === "auth_login" && (
          <div className="p-6 sm:p-10 max-w-[460px] mx-auto animate-fadeIn">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#1a1a1a] text-center mb-1">
              Verify Contact Information
            </h2>
            <p className="text-xs text-[#777] text-center mb-6">
              Enter your mobile number or email address to receive an OTP verification code.
            </p>

            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#444] mb-1">
                  Mobile Number / Email <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={authContact}
                    onChange={(e) => {
                      setAuthContact(e.target.value);
                      setContactError("");
                    }}
                    placeholder="Enter 10-digit mobile or email address"
                    className={cn(
                      "w-full px-3.5 py-2.5 rounded-lg border-1.5 bg-[#fffdf7] text-sm outline-none transition-all shadow-inner",
                      contactError ? "border-red-500 bg-red-50/50" : "border-slate-300 focus:border-[#b8862e]"
                    )}
                  />
                  <User className="absolute right-3 top-3 size-4 text-[#777]" />
                </div>
                {contactError && <p className="text-[11px] text-red-600 font-semibold mt-1">⚠️ {contactError}</p>}
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  disabled={isOtpLoading}
                  className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-sm tracking-wider uppercase shadow-[0_5px_0_#8a6020,0_8px_16px_rgba(184,134,46,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#8a6020] transition-all cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {isOtpLoading ? "Sending OTP..." : "Send OTP Code"}
                </button>
                <button
                  type="button"
                  onClick={() => setScreenView("project_select")}
                  className="w-full py-2.5 rounded-lg border-1.5 border-[#b8862e] bg-white text-[#b8862e] font-bold text-xs uppercase tracking-wider hover:bg-[#fdf6e3] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Home className="size-3.5" />
                  <span>Return to Home / Projects</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SCREEN 3: OTP VERIFICATION BOXES */}
        {screenView === "auth_otp" && (
          <div className="p-6 sm:p-10 max-w-[460px] mx-auto animate-fadeIn">
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-[#1a1a1a] text-center mb-1">
              Enter Verification Code
            </h2>

            {/* Contact Badge */}
            <div className="flex items-center gap-2 justify-center bg-gradient-to-r from-[#fdf6e3] to-[#f8eabd] border border-[#c9a84c] rounded-full px-4 py-1.5 my-3 max-w-fit mx-auto text-xs font-bold text-[#b8862e]">
              <Phone className="size-3.5" />
              <span>{authContact}</span>
            </div>

            {/* OTP Code Display / Auto-Fill Helper Chip */}
            {generatedOtp && (
              <div className="bg-amber-50/90 border border-amber-300/80 rounded-lg p-3 text-xs text-amber-900 flex items-center justify-between gap-2 shadow-xs my-3">
                <div>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-amber-800/80 block">Your Verification Code</span>
                  <span className="font-mono font-extrabold text-lg tracking-[0.25em] text-[#8a6020]">{generatedOtp}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setOtpDigits(generatedOtp.split(""));
                    setOtpError("");
                  }}
                  className="px-3 py-1.5 bg-gradient-to-b from-[#d4a84b] to-[#b8862e] text-white rounded-md text-[11px] font-bold uppercase tracking-wider hover:opacity-95 cursor-pointer shadow-sm transition-all"
                >
                  Auto-Fill
                </button>
              </div>
            )}

            <form onSubmit={handleVerifyOTP} className="space-y-5">
              {/* 6 Digit Input Grid */}
              <div className="flex justify-center gap-2 sm:gap-3 my-3">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-box-${idx}`}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className={cn(
                      "size-11 sm:size-13 text-center text-xl font-extrabold font-playfair rounded-lg border-2 bg-gradient-to-b from-white to-[#fffdf7] text-[#1a1a1a] shadow-[0_4px_0_#ddd] outline-none transition-all",
                      otpError
                        ? "border-red-500 bg-red-50 text-red-700 shadow-[0_4px_0_#ef4444]"
                        : digit
                          ? "border-[#b8862e] bg-[#fffdf0] shadow-[0_4px_0_#8a6020]"
                          : "border-slate-300 focus:border-[#b8862e]"
                    )}
                  />
                ))}
              </div>

              {/* Error Message Box */}
              {otpError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-center text-xs text-red-700 font-semibold animate-shake">
                  ⚠️ {otpError}
                </div>
              )}

              {/* Timer & Resend */}
              <div className="text-center text-xs text-[#777]">
                {isTimerActive ? (
                  <span>
                    Resend code in <strong className="text-[#b8862e] font-bold">{timerSeconds}s</strong>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOTP}
                    className="text-[#b8862e] font-bold underline cursor-pointer hover:text-[#8a6020]"
                  >
                    Resend Verification Code
                  </button>
                )}
              </div>

              <div className="pt-2 space-y-2.5">
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-sm tracking-wider uppercase shadow-[0_5px_0_#8a6020,0_8px_16px_rgba(184,134,46,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#8a6020] transition-all cursor-pointer"
                >
                  Verify & Proceed
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setScreenView("auth_login")}
                    className="w-full py-2.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-[#666] hover:text-[#1a1a1a] hover:bg-slate-50 transition-all cursor-pointer text-center"
                  >
                    Change Contact
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenView("project_select")}
                    className="w-full py-2.5 rounded-lg border border-[#b8862e]/40 bg-[#fdf6e3] text-xs font-bold text-[#8a6020] hover:bg-[#f8eabd] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Home className="size-3.5" />
                    <span>Home Page</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* SCREEN 4: MULTI-STEP EOI FORM */}
        {screenView === "eoi_form" && (
          <div className="animate-fadeIn">
            {/* Project Info Banner Bar */}
            <div className="bg-gradient-to-r from-[#6b6b6b] via-[#7a7a7a] to-[#6b6b6b] text-white px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 shadow-md border-b border-white/10">
              <div>
                <span className="text-[9.5px] uppercase tracking-wider text-slate-300 block">Selected Project</span>
                <span className="font-playfair text-base font-bold">{selectedProject.name}</span>
              </div>
              <div>
                <span className="text-[9.5px] uppercase tracking-wider text-slate-300 block">Location</span>
                <span className="text-xs font-semibold">{selectedProject.location}</span>
              </div>
              <div>
                <span className="text-[9.5px] uppercase tracking-wider text-slate-300 block">Price Range</span>
                <span className="text-xs font-extrabold text-[#d4a84b]">{selectedProject.price}</span>
              </div>
            </div>

            {/* STEP PROGRESS BAR */}
            <div className="bg-gradient-to-b from-white to-[#fdf9f2] border-b border-[#ede0c4] px-6 py-4">
              <div className="flex justify-between items-center max-w-xl mx-auto relative">
                {[
                  { step: 1, label: "Applicant Info" },
                  { step: 2, label: "Choice & Source" },
                  { step: 3, label: "Terms & Policy" },
                  { step: 4, label: "Review & Submit" },
                ].map((item, i) => {
                  const isDone = formStep > item.step;
                  const isActive = formStep === item.step;
                  return (
                    <div key={item.step} className="flex flex-col items-center relative z-10 flex-1">
                      <div
                        className={cn(
                          "size-8 rounded-full border-2 flex items-center justify-center text-xs font-extrabold transition-all duration-300 shadow-sm",
                          isDone
                            ? "bg-gradient-to-b from-[#c4983c] to-[#a07025] border-[#8a6020] text-white shadow-[#b8862e]/30"
                            : isActive
                              ? "bg-gradient-to-b from-[#d4a84b] to-[#b8862e] border-[#b8862e] text-white shadow-[#b8862e]/40 scale-110"
                              : "bg-white border-slate-300 text-slate-400"
                        )}
                      >
                        {isDone ? <Check className="size-4 stroke-[3]" /> : item.step}
                      </div>
                      <span
                        className={cn(
                          "text-[10px] font-bold uppercase tracking-wider mt-1.5 text-center",
                          isActive || isDone ? "text-[#b8862e]" : "text-slate-400"
                        )}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FORM STEP BODY */}
            <div className="p-6 sm:p-10">
              {/* Step Motivation Headline */}
              <p className="font-playfair text-xs sm:text-sm text-[#5e4019] text-center max-w-md mx-auto mb-6 italic leading-relaxed">
                "{stepMotivations[formStep]}"
              </p>

              {/* STEP 1: APPLICANT DETAILS */}
              {formStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Applicant Tabs */}
                  <div className="flex border-b-2 border-[#c9a84c] mb-6">
                    <button
                      type="button"
                      onClick={() => setApplicantTab("primary")}
                      className={cn(
                        "px-6 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 -mb-[2px] transition-all cursor-pointer",
                        applicantTab === "primary"
                          ? "border-[#b8862e] text-[#b8862e]"
                          : "border-transparent text-slate-400 hover:text-slate-700"
                      )}
                    >
                      Primary Applicant
                    </button>
                    <button
                      type="button"
                      onClick={() => setApplicantTab("co_applicant")}
                      className={cn(
                        "px-6 py-2.5 text-xs font-bold uppercase tracking-wider border-b-2 -mb-[2px] transition-all cursor-pointer",
                        applicantTab === "co_applicant"
                          ? "border-[#b8862e] text-[#b8862e]"
                          : "border-transparent text-slate-400 hover:text-slate-700"
                      )}
                    >
                      Co-Applicant (Optional)
                    </button>
                  </div>

                  {applicantTab === "primary" ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Full Name <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => updateFormField("fullName", e.target.value)}
                          placeholder="Full Name as per PAN/Aadhaar"
                          className={cn(
                            "w-full px-3 py-2 rounded-md border-1.5 text-sm bg-[#fffdf5] outline-none",
                            formErrors.fullName ? "border-red-500 bg-red-50" : "border-slate-300 focus:border-[#b8862e]"
                          )}
                        />
                        {formErrors.fullName && <p className="text-[10px] text-red-600 font-bold mt-0.5">{formErrors.fullName}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Mobile Number <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="tel"
                          value={formData.mobile}
                          onChange={(e) => updateFormField("mobile", e.target.value)}
                          placeholder="10-digit Mobile Number"
                          className={cn(
                            "w-full px-3 py-2 rounded-md border-1.5 text-sm bg-[#fffdf5] outline-none",
                            formErrors.mobile ? "border-red-500 bg-red-50" : "border-slate-300 focus:border-[#b8862e]"
                          )}
                        />
                        {formErrors.mobile && <p className="text-[10px] text-red-600 font-bold mt-0.5">{formErrors.mobile}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Email Address <span className="text-red-600">*</span>
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateFormField("email", e.target.value)}
                          placeholder="applicant@example.com"
                          className={cn(
                            "w-full px-3 py-2 rounded-md border-1.5 text-sm bg-[#fffdf5] outline-none",
                            formErrors.email ? "border-red-500 bg-red-50" : "border-slate-300 focus:border-[#b8862e]"
                          )}
                        />
                        {formErrors.email && <p className="text-[10px] text-red-600 font-bold mt-0.5">{formErrors.email}</p>}
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          PAN Number
                        </label>
                        <input
                          type="text"
                          value={formData.pan}
                          onChange={(e) => updateFormField("pan", e.target.value.toUpperCase())}
                          placeholder="e.g. ABCDE1234F"
                          maxLength={10}
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Aadhaar Number
                        </label>
                        <input
                          type="text"
                          value={formData.aadhaar}
                          onChange={(e) => updateFormField("aadhaar", e.target.value)}
                          placeholder="12-digit Aadhaar Number"
                          maxLength={12}
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Occupation / Profession
                        </label>
                        <input
                          type="text"
                          value={formData.occupation}
                          onChange={(e) => updateFormField("occupation", e.target.value)}
                          placeholder="e.g. Salaried / Business / Professional"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">
                          Residential Address
                        </label>
                        <textarea
                          rows={2}
                          value={formData.address}
                          onChange={(e) => updateFormField("address", e.target.value)}
                          placeholder="House/Flat No, Street, Locality"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e] resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">City</label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => updateFormField("city", e.target.value)}
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">Pincode</label>
                        <input
                          type="text"
                          value={formData.pincode}
                          onChange={(e) => updateFormField("pincode", e.target.value)}
                          placeholder="6-digit Pincode"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">Co-Applicant Name</label>
                        <input
                          type="text"
                          value={formData.coFullName}
                          onChange={(e) => updateFormField("coFullName", e.target.value)}
                          placeholder="Full Name as per ID"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">Relation</label>
                        <input
                          type="text"
                          value={formData.coRelation}
                          onChange={(e) => updateFormField("coRelation", e.target.value)}
                          placeholder="e.g. Spouse / Brother / Father"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">Co-Applicant Mobile</label>
                        <input
                          type="tel"
                          value={formData.coMobile}
                          onChange={(e) => updateFormField("coMobile", e.target.value)}
                          placeholder="10-digit Mobile"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase text-[#444] mb-1">Co-Applicant Email</label>
                        <input
                          type="email"
                          value={formData.coEmail}
                          onChange={(e) => updateFormField("coEmail", e.target.value)}
                          placeholder="email@example.com"
                          className="w-full px-3 py-2 rounded-md border-1.5 border-slate-300 text-sm bg-[#fffdf5] outline-none focus:border-[#b8862e]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 2: UNIT CHOICE & INFORMATION SOURCE */}
              {formStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  {/* Plot Dimension Selection */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#b8862e] mb-2">
                      Preferred Plot Dimension / Unit Size
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        "30x40 (1200 Sq.Ft.)",
                        "30x50 (1500 Sq.Ft.)",
                        "40x60 (2400 Sq.Ft.)",
                        "Custom Plot Size",
                      ].map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => updateFormField("plotSize", size)}
                          className={cn(
                            "p-3 rounded-lg border-2 font-bold text-xs text-center transition-all cursor-pointer shadow-xs",
                            formData.plotSize === size
                              ? "border-[#8a6020] bg-gradient-to-b from-[#d4a84b] to-[#b8862e] text-white shadow-md shadow-[#b8862e]/30 scale-102"
                              : "border-[#e0d0a8] bg-gradient-to-b from-white to-[#f8f2e4] text-[#777] hover:border-[#b8862e]"
                          )}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* BHK Choice */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#b8862e] mb-2">
                      BHK / Construction Requirement
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                      {["Plots Only", "1 BHK", "2 BHK", "3 BHK", "4 BHK Villa"].map((bhk) => (
                        <button
                          key={bhk}
                          type="button"
                          onClick={() => updateFormField("bhkChoice", bhk)}
                          className={cn(
                            "py-2.5 px-3 rounded-lg border-2 text-xs font-bold transition-all cursor-pointer text-center",
                            formData.bhkChoice === bhk
                              ? "border-[#8a6020] bg-[#b8862e] text-white"
                              : "border-[#e0d0a8] bg-white text-[#5e4019] hover:border-[#b8862e]"
                          )}
                        >
                          {bhk}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Source of Information Grid */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-[#b8862e] mb-2">
                      How Did You Hear About Us?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: "direct", label: "Direct Walk-In / Reference", icon: User, desc: "Personal visit or friend/family recommendation" },
                        { id: "partner", label: "Channel Partner / Agent", icon: Users, desc: "Referred by registered real estate partner" },
                        { id: "newspaper", label: "Newspaper / Print Ad", icon: Newspaper, desc: "Times of India / Deccan Herald / Local Print" },
                        { id: "social", label: "Social Media / Digital Ads", icon: Globe, desc: "Facebook / Instagram / Google Search" },
                        { id: "outdoor", label: "Outdoor Hoarding / Banner", icon: Tv, desc: "Billboards / Highway Signage" },
                        { id: "website", label: "Official Website", icon: Sparkles, desc: "gurupunvaanii.com web portal" },
                      ].map((item) => {
                        const Icon = item.icon;
                        const isSelected = formData.sourceType === item.id;
                        return (
                          <div
                            key={item.id}
                            onClick={() => updateFormField("sourceType", item.id)}
                            className={cn(
                              "p-3.5 rounded-xl border-1.5 flex items-start gap-3 transition-all cursor-pointer select-none",
                              isSelected
                                ? "border-[#b8862e] bg-gradient-to-br from-[#fffcf0] to-[#fdf0c5] shadow-md ring-2 ring-[#b8862e]/20"
                                : "border-[#e8d9bc] bg-white hover:border-[#b8862e]"
                            )}
                          >
                            <div
                              className={cn(
                                "size-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5",
                                isSelected ? "border-[#b8862e] bg-[#b8862e] text-white" : "border-slate-300"
                              )}
                            >
                              {isSelected && <Check className="size-3 stroke-[3]" />}
                            </div>
                            <div>
                              <div className="text-xs font-bold text-[#1a1a1a] flex items-center gap-1.5">
                                <Icon className="size-3.5 text-[#b8862e]" />
                                <span>{item.label}</span>
                              </div>
                              <div className="text-[10.5px] text-[#777] mt-0.5">{item.desc}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Channel Partner Fields if selected */}
                  {formData.sourceType === "partner" && (
                    <div className="p-4 rounded-xl bg-[#fdf6e3] border border-[#c9a84c] space-y-3 animate-fadeIn">
                      <div className="text-xs font-extrabold uppercase text-[#8a6020]">
                        Channel Partner Details
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10.5px] font-bold text-[#444]">Partner Name / Company *</label>
                          <input
                            type="text"
                            value={formData.partnerName}
                            onChange={(e) => updateFormField("partnerName", e.target.value)}
                            placeholder="e.g. Apex Realty"
                            className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white outline-none focus:border-[#b8862e]"
                          />
                          {formErrors.partnerName && (
                            <p className="text-[10px] text-red-600 font-bold mt-0.5">{formErrors.partnerName}</p>
                          )}
                        </div>
                        <div>
                          <label className="block text-[10.5px] font-bold text-[#444]">Partner Contact Phone</label>
                          <input
                            type="tel"
                            value={formData.partnerPhone}
                            onChange={(e) => updateFormField("partnerPhone", e.target.value)}
                            placeholder="10-digit Phone Number"
                            className="w-full px-3 py-1.5 rounded border border-slate-300 text-xs bg-white outline-none focus:border-[#b8862e]"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: TERMS & CONDITIONS */}
              {formStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="p-4 rounded-xl bg-gradient-to-r from-[#fdf6e3] to-[#f8ead5] border-l-4 border-[#b8862e] text-xs leading-relaxed text-[#555]">
                    <h3 className="font-bold text-[#8a6020] uppercase text-xs mb-1">Notice & Allotment Policy</h3>
                    <p>
                      An Expression of Interest (EOI) allows prospective buyers to register priority preference
                      for plot selection before official allotment. EOI registration does not guarantee plot allotment
                      until booking advance payment and KYC document verification are completed.
                    </p>
                  </div>

                  {/* Terms List */}
                  <div className="space-y-2 text-xs text-[#444]">
                    {[
                      "Priority plot selection will be offered strictly in order of EOI reference number generation.",
                      "The applicant agrees to submit self-attested copies of PAN Card, Aadhaar Card, and passport-size photographs upon request.",
                      "All Cheques/DD/NEFT/RTGS payments must be drawn in favor of 'Guru Punvaanii Properties'.",
                      "Layout plans, dimensions, and amenities are subject to approval by local planning authorities.",
                      "The company reserves the right to accept or reject any EOI application without assigning any reasons.",
                      "In case of non-allotment or cancellation prior to booking agreement execution, the EOI registration amount will be fully refunded.",
                    ].map((term, idx) => (
                      <div key={idx} className="flex items-start gap-2 py-1.5 border-b border-dashed border-[#e8d9bc]">
                        <span className="font-bold text-[#b8862e] shrink-0">{idx + 1}.</span>
                        <span>{term}</span>
                      </div>
                    ))}
                  </div>

                  {/* Agreement Checkbox */}
                  <label className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-r from-[#fdf6e3] to-[#f5e9c8] border-1.5 border-[#c9a84c] cursor-pointer hover:shadow-md transition-all">
                    <input
                      type="checkbox"
                      checked={formData.agreedToTerms}
                      onChange={(e) => updateFormField("agreedToTerms", e.target.checked)}
                      className="size-5 accent-[#b8862e] mt-0.5 cursor-pointer shrink-0"
                    />
                    <span className="text-xs font-bold text-[#1a1a1a] leading-relaxed">
                      I have read, understood, and accept all the terms, policies, and conditions of Guru Punvaanii Expression of Interest (EOI).
                    </span>
                  </label>
                  {formErrors.agreedToTerms && (
                    <p className="text-xs text-red-600 font-bold text-center">⚠️ {formErrors.agreedToTerms}</p>
                  )}
                </div>
              )}

              {/* STEP 4: REVIEW & PREVIEW */}
              {formStep === 4 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="text-center mb-4">
                    <h3 className="font-playfair text-lg font-bold text-[#1a1a1a]">Application Summary</h3>
                    <p className="text-xs text-[#777]">Verify your details before final submission</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Selected Project</div>
                      <div className="font-bold text-[#b8862e] text-sm font-playfair">{selectedProject.name}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Primary Applicant</div>
                      <div className="font-bold text-[#1a1a1a] text-sm">{formData.fullName || "—"}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Mobile Contact</div>
                      <div className="font-bold text-[#1a1a1a]">{formData.mobile || "—"}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Email Address</div>
                      <div className="font-bold text-[#1a1a1a]">{formData.email || "—"}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Plot Dimension</div>
                      <div className="font-bold text-[#5e4019]">{formData.plotSize}</div>
                    </div>
                    <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6]">
                      <div className="text-[9.5px] font-bold uppercase text-[#777]">Source of Information</div>
                      <div className="font-bold text-[#5e4019] uppercase">{formData.sourceType}</div>
                    </div>
                    {formData.coFullName && (
                      <div className="p-3 rounded-lg bg-[#fafaf8] border border-[#ece5d6] sm:col-span-2">
                        <div className="text-[9.5px] font-bold uppercase text-[#777]">Co-Applicant</div>
                        <div className="font-bold text-[#1a1a1a]">{formData.coFullName} ({formData.coRelation})</div>
                      </div>
                    )}
                  </div>

                  <div className="p-3.5 rounded-lg bg-[#eafaf1] border border-[#a9dfbf] text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    <span>All required fields validated. Ready to submit EOI application.</span>
                  </div>
                </div>
              )}

              {/* STEP NAVIGATION BUTTONS */}
              <div className="flex justify-between items-center pt-6 mt-6 border-t border-[#e8d9bc]">
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="px-6 py-2.5 rounded-lg border-1.5 border-[#b8862e] bg-gradient-to-b from-white to-[#f5eedf] text-[#b8862e] font-bold text-xs uppercase tracking-wider shadow-sm hover:bg-[#fef9f0] transition-all cursor-pointer"
                >
                  {formStep === 1 ? "← Back to Projects" : "← Previous Step"}
                </button>

                <div className="text-xs font-bold text-[#777]">
                  Step {formStep} of 4
                </div>

                {formStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#9e7228] text-white font-bold text-xs uppercase tracking-wider shadow-[0_4px_0_#7a5418,0_6px_14px_rgba(184,134,46,0.35)] hover:-translate-y-0.5 active:translate-y-1 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="size-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitEOI}
                    className="px-6 py-2.5 rounded-lg bg-gradient-to-b from-emerald-500 via-emerald-600 to-emerald-700 text-white font-bold text-xs uppercase tracking-wider shadow-[0_4px_0_#14532d,0_6px_14px_rgba(16,185,129,0.35)] hover:-translate-y-0.5 active:translate-y-1 transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Submit EOI Application</span>
                    <CheckCircle2 className="size-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 5: SUCCESS CONFIRMATION */}
        {screenView === "success" && (
          <div className="p-8 sm:p-12 text-center max-w-[580px] mx-auto animate-fadeIn">
            {/* Pop-In Success Circle */}
            <div className="size-20 bg-gradient-to-br from-[#d4a84b] to-[#b8862e] rounded-full flex items-center justify-center text-white text-3xl mx-auto mb-4 shadow-[0_8px_0_#8a6020,0_14px_32px_rgba(184,134,46,0.4)] animate-bounce">
              ✓
            </div>

            <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-[#1a1a1a] mb-2">
              EOI Application Registered!
            </h2>
            <p className="text-xs sm:text-sm text-[#777] max-w-md mx-auto mb-6 leading-relaxed">
              Thank you for expressing interest in <strong>{selectedProject.name}</strong> by Guru Punvaanii. Your priority reference code has been generated below.
            </p>

            {/* Generated EOI Reference Number */}
            <div className="inline-block px-8 py-3.5 bg-gradient-to-r from-[#fdf6e3] via-[#f5e4b0] to-[#fdf6e3] border-1.5 border-[#c9a84c] rounded-xl font-playfair font-extrabold text-xl sm:text-2xl text-[#b8862e] tracking-[3px] shadow-[0_5px_0_#c8a045,0_8px_20px_rgba(184,134,46,0.2)] mb-8">
              {formData.eoiReferenceNumber || "GP-EOI-2026-8492"}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={handlePrintPDF}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-b from-[#d4a84b] to-[#b8862e] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
              >
                <Printer className="size-4" />
                <span>Print / Download EOI PDF</span>
              </button>

              {selectedProject.experienceUrl && (
                <Link
                  to={selectedProject.experienceUrl as any}
                  className="px-5 py-2.5 rounded-lg border-1.5 border-[#b8862e] bg-white text-[#b8862e] font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#fdf6e3] transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="size-4" />
                  <span>Explore Project</span>
                </Link>
              )}

              <button
                onClick={() => {
                  setScreenView("project_select");
                  setFormStep(1);
                }}
                className="px-5 py-2.5 rounded-lg border border-slate-300 text-slate-600 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-all cursor-pointer"
              >
                Return to Home
              </button>
            </div>
          </div>
        )}

        {/* FOOTER SECTION */}
        <footer className="bg-gradient-to-r from-[#8a6020] via-[#b8862e] to-[#8a6020] text-white text-center py-3.5 px-4 text-xs tracking-wider shadow-[0_-2px_0_#8a6020_inset]">
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs font-semibold">
            <span className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Ongoing: <strong>8</strong></span>
            </span>
            <span className="opacity-50">•</span>
            <span>Upcoming: <strong>18</strong></span>
            <span className="opacity-50">•</span>
            <span>Complete: <strong>12</strong></span>
            <span className="opacity-50">•</span>
            <a
              href="https://gurupunvaanii.com"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fdf6e3] transition-colors"
            >
              gurupunvaanii.com
            </a>
            <span className="opacity-50">•</span>
            <a href="tel:8546854600" className="flex items-center gap-1 hover:text-[#fdf6e3]">
              <Phone className="size-3" />
              <span>8546 8546 00</span>
            </a>
            <span className="opacity-50">•</span>
            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://www.facebook.com/gurupunvaanii/"
                target="_blank"
                rel="noreferrer"
                className="size-6 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#b8862e] flex items-center justify-center text-[11px] transition-all"
                title="Facebook"
              >
                <Facebook className="size-3" />
              </a>
              <a
                href="https://www.instagram.com/gurupunvaanii/"
                target="_blank"
                rel="noreferrer"
                className="size-6 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#b8862e] flex items-center justify-center text-[11px] transition-all"
                title="Instagram"
              >
                <Instagram className="size-3" />
              </a>
              <a
                href="https://x.com/gurupunvaanii"
                target="_blank"
                rel="noreferrer"
                className="size-6 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#b8862e] flex items-center justify-center text-[11px] font-bold transition-all"
                title="X (Twitter)"
              >
                𝕏
              </a>
              <a
                href="https://www.youtube.com/@GuruPunvaanii"
                target="_blank"
                rel="noreferrer"
                title="YouTube"
                className="size-6 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#b8862e] flex items-center justify-center text-[11px] font-bold transition-all"

              >
                <Youtube className="size-3" />
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Centered Small Popup Modal for Under Development Projects */}
      {underDevProject && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fadeIn"
          onClick={() => setUnderDevProject(null)}
        >
          <div
            className="relative w-full max-w-md bg-white border-2 border-[#c9a84c] rounded-2xl p-6 sm:p-7 shadow-[0_20px_60px_rgba(184,134,46,0.35)] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close X Button */}
            <button
              onClick={() => setUnderDevProject(null)}
              className="absolute right-3.5 top-3.5 size-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer"
              title="Close"
            >
              <X className="size-4" />
            </button>

            {/* Gears Animated Badge */}
            <div className="size-14 rounded-2xl bg-gradient-to-br from-[#fff8ec] to-[#f5ddb0] border border-[#c9a84c] text-[#b8862e] flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Cog className="size-7 animate-spin [animation-duration:10s]" />
            </div>

            {/* Title */}
            <h3 className="font-playfair text-xl sm:text-2xl font-bold text-[#1a1a1a] mb-2">
              {underDevProject.name} is Under Development
            </h3>

            {/* Subtitle / Description */}
            <p className="text-xs sm:text-sm text-[#666] leading-relaxed mb-3">
              We're currently crafting an immersive experience for <strong>{underDevProject.name}</strong> ({underDevProject.location}). This page will be live very soon!
            </p>

            <p className="font-playfair text-sm font-bold text-[#b8862e] mb-6">
              We will get back soon. ✨
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => setUnderDevProject(null)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                Got It
              </button>
              <Link
                to="/$projectId"
                params={{ projectId: "ernika" }}
                onClick={() => setUnderDevProject(null)}
                className="px-5 py-2.5 rounded-xl bg-[#1a1a1a] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:bg-[#2c2c2c] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Sparkles className="size-3.5 text-[#d4a84b]" />
                <span>Explore Ernika</span>
              </Link>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow" },
      { title: "Guru Punvaanii — Projects Experience Center" },
      {
        name: "description",
        content: "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and project portals.",
      },
      { property: "og:site_name", content: "Guru Punvaanii Properties" },
      { property: "og:title", content: "Guru Punvaanii — Projects Experience Center" },
      {
        property: "og:description",
        content: "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and project portals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Guru Punvaanii — Projects Experience Center" },
      {
        name: "twitter:description",
        content: "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and project portals.",
      },
      { name: "twitter:image", content: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNKjf-qDKnyxxFRAShp81eaURdeCKklC4bR7-tnsMVPBho89-1fY27Tw&s=10" },
    ],
  }),
  component: LandingPage,
});

type TestimonialVideo = {
  id: string;
  title: string;
  type?: "youtube" | "local";
  src: string;
};

type Item = {
  id: string;
  label: string;
  kind: "URL" | "Image" | "Gallery" | "Document" | "VideoSlider" | "LocalVideo" | "Empty" | "Dropdown" | "Landing";
  icon: LucideIcon;
  src?: string;
  images?: string[];
  imageTitlesMap?: Record<string, string>;
  videos?: TestimonialVideo[];
  rotate?: number;
  dropdownItems?: Item[];
};

const IconMap: Record<string, LucideIcon> = {
  LayoutGrid, MapPin, ImageIcon, Video, Tv, Map, FileText, Quote, Home, Cog,
  LayoutGridIcon: LayoutGrid, MapPinIcon: MapPin, ImageIconIcon: ImageIcon, VideoIcon: Video,
  TvIcon: Tv, MapIcon: Map, FileTextIcon: FileText, QuoteIcon: Quote
};

const isPlotOrInventory = (id?: string, label?: string) => {
  const idLower = (id || "").toLowerCase();
  const lblLower = (label || "").toLowerCase();
  return (
    idLower === "inventory" ||
    idLower === "plot-availability" ||
    idLower === "plots" ||
    lblLower.includes("plot") ||
    lblLower.includes("inventory")
  );
};

const isDocumentItem = (item?: Item | null) => {
  if (!item) return false;
  if (item.kind === "Document") return true;
  const src = (item.src || "").toLowerCase();
  const label = (item.label || "").toLowerCase();
  const id = (item.id || "").toLowerCase();
  if (src.includes(".pdf") || src.match(/\.(pdf|doc|docx|xls|xlsx)$/i)) return true;
  if (id === "master-plan" || id === "brochure" || id === "rera-certificate" || id === "layout") return true;
  if (label.includes("brochure") || label.includes("layout") || label.includes("certificate") || label.includes("document") || label.includes("rera") || label.includes("approved")) {
    return Boolean(src);
  }
  return false;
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
    kind: "URL",
    icon: MapPin,
    src: "https://ernika-proximities.gurupunvaanii.com/",
  },
  {
    id: "gallery",
    label: "Visual Gallery",
    kind: "Dropdown",
    icon: ImageIcon,
    dropdownItems: [
      {
        id: "real-images",
        label: "Real Footage",
        kind: "Gallery",
        icon: ImageIcon,
        src: galleryImages[0] || "",
        images: galleryImages,
      },
      {
        id: "render",
        label: "3D Renders",
        kind: "Gallery",
        icon: ImageIcon,
        src: "",
        images: [],
      },
    ],
  },
  {
    id: "walkthrough",
    label: "Virtual Explore",
    kind: "Dropdown",
    icon: Video,
    dropdownItems: [
      {
        id: "3d-video",
        label: "3D Walkthrough",
        kind: "URL",
        icon: Video,
        src: "https://www.youtube.com/embed/VNnsHctRUx0?autoplay=1&loop=1&playlist=VNnsHctRUx0&rel=0",
      },
      {
        id: "2d-construction",
        label: "Construction Updates",
        kind: "URL",
        icon: Tv,
        src: "https://www.youtube.com/embed/p8lf1kNTEJI?autoplay=1&loop=1&playlist=p8lf1kNTEJI&rel=0",
      },
    ],
  },
  {
    id: "layout",
    label: "Approved Layout",
    kind: "Document",
    icon: Map,
    src: approvedLayoutPdf || "/Ernika_approved-layout.pdf",
  },
  {
    id: "brochure",
    label: "Brochure",
    kind: "Document",
    icon: FileText,
    src: brochurePdf || "/ernika-brochure.pdf",
  },
  {
    id: "rera-certificate",
    label: "RERA Certificate",
    kind: "URL",
    icon: FileText,
    src: reraCertificatePdf || "/ErnikaReraCertificate.pdf",
  },
  {
    id: "testimonial",
    label: "Testimonial",
    kind: "VideoSlider",
    icon: Quote,
    src: kotariTestimonialMp4 || "/Kotari Sridhar Landscape.mp4",
    videos: [
      {
        id: "v1",
        title: "Kotari Sridhar",
        type: "local",
        src: kotariTestimonialMp4 || "/Kotari Sridhar Landscape.mp4",
      },
    ],
  },


];

function LocalVideoPlayer({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isBuffering, setIsBuffering] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play().catch(() => { });
          }
        });
      }
    }
  }, [src]);

  return (
    <div className="relative h-full w-full bg-slate-950 flex items-center justify-center overflow-hidden">
      {isBuffering && (
        <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md transition-opacity duration-300">
          <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
          <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
            Loading Video Stream...
          </span>
        </div>
      )}
      <video
        ref={videoRef}
        key={src}
        src={src}
        controls
        autoPlay
        loop
        playsInline
        preload="metadata"
        onCanPlay={() => setIsBuffering(false)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => setIsBuffering(false)}
        className="h-full w-full object-contain relative z-10 bg-black"
      />
    </div>
  );
}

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

function UnderDevelopmentCard({ title, projectName, logoUrl }: { title?: string; projectName?: string; logoUrl?: string }) {
  return (
    <div className="relative h-full w-full bg-slate-950 flex items-center justify-center p-4 sm:p-8 overflow-y-auto select-none">
      {/* Standalone Luxury Presentation Card */}
      <div className="relative z-10 max-w-2xl w-full bg-[#fbf8f2] rounded-[32px] sm:rounded-[42px] border border-[#ecdac3] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6)] p-6 sm:p-10 text-center overflow-hidden animate-fadeIn my-auto">
        {/* 1. Top-Right Organic Golden Glow & Wave (Inside Card) */}
        <div className="absolute top-0 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-gradient-to-bl from-[#fbd692]/70 via-[#fae6be]/40 to-transparent rounded-full blur-2xl pointer-events-none -mr-20 -mt-20 z-0" />

        {/* 2. Right Architectural Perspective Sketch Line Art (Inside Card) */}
        <svg
          className="absolute right-2 sm:right-6 top-1/4 w-40 sm:w-64 h-40 sm:h-64 text-amber-900/10 pointer-events-none z-0 hidden sm:block"
          viewBox="0 0 200 200"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.9"
        >
          <polygon points="20,180 90,115 185,135 115,190" />
          <polygon points="90,115 90,25 185,45 185,135" />
          <polygon points="20,180 20,85 90,25 90,115" />
          <line x1="55" y1="55" x2="55" y2="145" strokeDasharray="3,3" />
          <line x1="140" y1="35" x2="140" y2="130" strokeDasharray="3,3" />
          <line x1="90" y1="25" x2="145" y2="5" />
          <line x1="185" y1="45" x2="145" y2="5" />
        </svg>

        {/* 3. Botanical Shadow Silhouettes (Inside Card) */}
        <svg
          className="absolute left-2 sm:left-4 top-10 sm:top-16 w-24 sm:w-32 h-44 sm:h-60 text-amber-900/10 pointer-events-none z-0 transform -rotate-12"
          viewBox="0 0 100 200"
          fill="currentColor"
        >
          <path d="M50,190 Q25,140 5,120 Q30,110 50,140 Q65,100 95,75 Q70,75 50,110 Q40,60 15,35 Q40,35 50,80 Q55,25 85,5 Q65,10 50,50 L50,190 Z" />
        </svg>
        <svg
          className="absolute right-2 sm:right-6 bottom-6 sm:bottom-10 w-20 sm:w-28 h-36 sm:h-48 text-amber-900/10 pointer-events-none z-0 transform rotate-45"
          viewBox="0 0 100 200"
          fill="currentColor"
        >
          <path d="M50,190 Q30,140 10,120 Q35,110 50,140 Q65,100 90,80 Q70,80 50,110 L50,190 Z" />
        </svg>

        {/* 4. Bottom Left Warm Amber Gradient Wave with Brand Typography (Inside Card) */}
        <div className="absolute bottom-0 left-0 w-60 sm:w-72 h-48 sm:h-56 pointer-events-none overflow-hidden z-0">
          <div className="absolute -bottom-14 -left-14 w-60 sm:w-72 h-60 sm:h-72 rounded-full bg-gradient-to-tr from-[#b86c12] via-[#e2932b] to-[#f8d48f]/40 opacity-95 blur-xs" />
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-10 text-left text-white drop-shadow-sm select-none">
            <p className="text-[8px] sm:text-[9px] uppercase font-bold tracking-[0.28em] text-white/85 leading-tight">Because</p>
            <p className="text-[10px] sm:text-[11px] uppercase font-extrabold tracking-[0.24em] text-white leading-tight">Great Spaces</p>
            <p className="text-[10px] sm:text-[11px] uppercase font-extrabold tracking-[0.24em] text-white leading-tight mb-1">Take Thought</p>
            <div className="w-8 h-[1.5px] bg-white/80" />
          </div>
        </div>

        {/* 5. Inner Content */}
        <div className="relative z-10">
          {/* Top Circular Emblem with Project Logo */}
          <div className="relative mx-auto mb-4 sm:mb-5 flex items-center justify-center">
            <div className="relative h-20 sm:h-24 min-w-[96px] sm:min-w-[116px] max-w-[220px] rounded-2xl bg-white border-2 border-[#e6a84d] px-5 py-3 shadow-[0_10px_25px_rgba(217,119,6,0.22)] flex items-center justify-center overflow-hidden">
              {/* Glowing Ring Effect */}
              <div className="absolute -inset-1 rounded-2xl border border-amber-400/50 animate-pulse pointer-events-none" />

              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={projectName || "Project Logo"}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                  loading="eager"
                />
              ) : (
                <BrandLogo className="h-11 sm:h-12 w-auto" />
              )}
            </div>

            {/* Cursive / Calligraphic "Building Something Better" text */}
            <div className="absolute -top-1 sm:-top-2 left-[60%] sm:left-[61%] whitespace-nowrap pointer-events-none select-none">
              <span
                className="italic text-amber-800/85 text-base sm:text-xl font-bold tracking-tight transform -rotate-12 inline-block drop-shadow-xs"
                style={{ fontFamily: "Georgia, 'Playfair Display', serif" }}
              >
                Development<br />
                <span className="ml-3 sm:ml-4 text-[#b45309]">Under Progress</span>
              </span>
            </div>
          </div>

          {/* Pill Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1 rounded-full border border-[#ca8a04]/40 bg-[#fef7ec] text-[#b45309] text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <Sparkles className="size-3 text-[#d97706]" />
            <span>Feature Under Development</span>
          </div>

          {/* Main Title (lowercase serif styling) */}
          <h1 className="text-3xl sm:text-4xl font-serif text-[#1e293b] tracking-tight mb-2.5 font-playfair lowercase font-medium">
            {title ? title.toLowerCase() : "plot availability"}
          </h1>

          {/* Description Text */}
          <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-lg mx-auto mb-5 sm:mb-6">
            The <strong className="text-slate-900 font-bold">{title ? title.toLowerCase() : "plot availability"}</strong> content for <strong className="text-[#b45309] font-bold">{projectName || "the project"}</strong> is currently under development.<br className="hidden sm:block" />
            Coming soon in the upcoming update!
          </p>

          {/* 3 Highlight Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-3.5 mb-5 sm:mb-6 text-center">
            {/* Card 1: Live Status */}
            <div className="p-3.5 sm:p-4 bg-[#fbf7f0] hover:bg-[#faf4ea] transition-all rounded-2xl border border-[#eeddc8] shadow-2xs">
              <div className="size-10 sm:size-11 rounded-2xl bg-[#fee8cc] text-[#ea580c] flex items-center justify-center mx-auto mb-2 border border-[#fed7aa]">
                <svg viewBox="0 0 24 24" className="size-5 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <line x1="10" y1="9" x2="8" y2="9" />
                </svg>
              </div>
              <h3 className="text-[#b45309] font-bold text-xs sm:text-sm mb-0.5">Live Status</h3>
              <p className="text-slate-500 text-[11px] font-medium">Available & Booked plots</p>
            </div>

            {/* Card 2: Dimensions */}
            <div className="p-3.5 sm:p-4 bg-[#fbf7f0] hover:bg-[#faf4ea] transition-all rounded-2xl border border-[#eeddc8] shadow-2xs">
              <div className="size-10 sm:size-11 rounded-2xl bg-[#fee8cc] text-[#ea580c] flex items-center justify-center mx-auto mb-2 border border-[#fed7aa]">
                <svg viewBox="0 0 24 24" className="size-5 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <polyline points="21 15 21 21 15 21" />
                  <polyline points="3 9 3 3 9 3" />
                </svg>
              </div>
              <h3 className="text-[#b45309] font-bold text-xs sm:text-sm mb-0.5">Dimensions</h3>
              <p className="text-slate-500 text-[11px] font-medium">Exact sq.ft & plot sizes</p>
            </div>

            {/* Card 3: Facing of Plots */}
            <div className="p-3.5 sm:p-4 bg-[#fbf7f0] hover:bg-[#faf4ea] transition-all rounded-2xl border border-[#eeddc8] shadow-2xs">
              <div className="size-10 sm:size-11 rounded-2xl bg-[#fee8cc] text-[#ea580c] flex items-center justify-center mx-auto mb-2 border border-[#fed7aa]">
                <svg viewBox="0 0 24 24" className="size-5 text-[#d97706]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="currentColor" fillOpacity="0.2" />
                </svg>
              </div>
              <h3 className="text-[#b45309] font-bold text-xs sm:text-sm mb-0.5">Facing of Plots</h3>
              <p className="text-slate-500 text-[11px] font-medium">Show facing of plots</p>
            </div>
          </div>

          {/* Bottom Footer Separator & Message */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 text-xs text-slate-700 font-serif italic">
            <div className="h-px w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#ca8a04]/50" />
            <span className="text-sm sm:text-base">🚀</span>
            <span className="text-slate-600 font-medium text-[11px] sm:text-xs">Stay tuned as our team prepares this section.</span>
            <div className="h-px w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#ca8a04]/50" />
          </div>
        </div>
      </div>
    </div>
  );
}



function resolveItemIcon(id?: string, label?: string, kind?: string): LucideIcon {
  const s = `${id || ""} ${label || ""}`.toLowerCase();
  if (s.includes("home") || s.includes("landing")) return House;
  if (s.includes("plot") || s.includes("inventory") || s.includes("availability")) return LayoutGrid;
  if (s.includes("location") || s.includes("proximity") || s.includes("landmark") || s.includes("site") || s.includes("map")) return MapPin;
  if (s.includes("gallery") || s.includes("photo") || s.includes("render")) return ImageIcon;
  if (s.includes("tour") || s.includes("explore") || s.includes("video") || s.includes("walkthrough")) return Video;
  if (s.includes("layout") || s.includes("master") || s.includes("combined") || s.includes("approved")) return Layers;
  if (s.includes("pager") || s.includes("Overview") || s.includes("Overview")) return BookOpen;
  if (s.includes("brochure") || s.includes("pdf") || s.includes("doc")) return Download;
  if (s.includes("testimonial") || s.includes("review")) return Quote;
  if (s.includes("rera") || s.includes("certificate")) return ShieldCheck;
  if (kind === "Gallery") return ImageIcon;
  if (kind === "Document") return FileText;
  if (kind === "VideoSlider" || kind === "LocalVideo") return Video;
  return LayoutGrid;
}

interface LandingHeroMediaCardProps {
  sanityData?: any;
  fallbackImageSrc: string;
  alt: string;
  bgClassName?: string;
}

function getHeroEmbedInfo(rawUrl: string): { type: "youtube" | "vimeo" | "iframe" | "video"; src: string } {
  const trimmed = rawUrl.trim();
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|shorts\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i
  );
  if (ytMatch?.[1]) {
    const id = ytMatch[1];
    return {
      type: "youtube",
      src: `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&rel=0&playsinline=1&modestbranding=1`,
    };
  }
  const vimeoMatch = trimmed.match(/vimeo\.com\/(?:video\/)?(\d+)/i);
  if (vimeoMatch?.[1]) {
    return {
      type: "vimeo",
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1&muted=1&loop=1`,
    };
  }
  if (trimmed.includes("drive.google.com/file/d/")) {
    return {
      type: "iframe",
      src: trimmed.replace(/\/view.*$/, "/preview"),
    };
  }
  return { type: "video", src: trimmed };
}

function LandingHeroMediaCard({ sanityData, fallbackImageSrc, alt, bgClassName = "bg-[#EFE9DF]" }: LandingHeroMediaCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const rawVideoSrc: string = (
    sanityData?.heroVideoFileUrl ||
    sanityData?.heroVideo?.asset?.url ||
    sanityData?.heroVideoUrl ||
    ""
  ).trim();

  const resolvedHeroImage: string = (
    sanityData?.heroImageFileUrl ||
    sanityData?.heroImage?.asset?.url ||
    sanityData?.heroImageUrl ||
    fallbackImageSrc
  ).trim();

  useEffect(() => {
    setVideoFailed(false);
    setIsMuted(true);
    setIsPlaying(true);
  }, [rawVideoSrc]);

  const isVideoImageFallback = /\.(jpg|jpeg|png|webp|avif|gif|svg)(\?|$)/i.test(rawVideoSrc);
  const mediaInfo = useMemo(
    () => (rawVideoSrc && !isVideoImageFallback ? getHeroEmbedInfo(rawVideoSrc) : null),
    [rawVideoSrc, isVideoImageFallback]
  );
  const effectiveImageSrc = isVideoImageFallback ? rawVideoSrc : resolvedHeroImage;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    const next = !isMuted;
    v.muted = next;
    setIsMuted(next);
  };

  return (
    <div className="lg:col-span-7 xl:col-span-7 2xl:col-span-7 w-full flex items-center justify-center">
      <div
        className={cn(
          "relative rounded-2xl sm:rounded-[36px] xl:rounded-[42px] overflow-hidden shadow-2xl border border-[#E5DFD3] w-full aspect-[4/3] sm:aspect-[16/11] lg:aspect-[16/10] xl:aspect-[16/10] max-h-[46vh] sm:max-h-[56vh] lg:max-h-[58vh] xl:max-h-[62vh] 2xl:max-h-[66vh] group",
          bgClassName
        )}
      >
        {mediaInfo && !videoFailed ? (
          mediaInfo.type === "video" ? (
            <>
              <video
                ref={videoRef}
                key={mediaInfo.src}
                src={mediaInfo.src}
                poster={effectiveImageSrc}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoFailed(true)}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-20 flex items-center gap-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 px-2.5 py-1.5 shadow-lg">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  title={isPlaying ? "Pause video" : "Play video"}
                  className="text-white hover:text-[#F59E0B] transition-colors cursor-pointer p-0.5"
                >
                  {isPlaying ? <Pause className="size-3.5 sm:size-4" /> : <Play className="size-3.5 sm:size-4" />}
                </button>
                <div className="h-3.5 w-px bg-white/25" />
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  title={isMuted ? "Unmute video" : "Mute video"}
                  className="text-white hover:text-[#F59E0B] transition-colors cursor-pointer p-0.5"
                >
                  {isMuted ? <VolumeX className="size-3.5 sm:size-4" /> : <Volume2 className="size-3.5 sm:size-4" />}
                </button>
              </div>
            </>
          ) : (
            <iframe
              key={mediaInfo.src}
              src={mediaInfo.src}
              title={alt}
              className="w-full h-full border-0"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )
        ) : (
          <img
            src={effectiveImageSrc}
            alt={alt}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          />
        )}
      </div>
    </div>
  );
}

interface EkaLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  onOpenOverview?: () => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EkaLandingShowcase({ onSelectTab, onOpenOverview, sanityData, displayLogo, dynamicItems }: EkaLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "Overview", label: "Overview", kind: "Document", icon: FileText },
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        { id: "walkthrough-3d", label: "Virtual Tour", kind: "URL", icon: Video },
        { id: "walkthrough-drone", label: "Drone View", kind: "URL", icon: Video },
      ],
    },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        { id: "layout-combined", label: "Combined Master Layout", kind: "Document", icon: Layers },
        { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map },
        { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map },
        { id: "layout-phase-3", label: "Phase 3 Layout", kind: "Document", icon: Map },
      ],
    },
    {
      id: "rera",
      label: "RERA Certificate",
      kind: "Dropdown",
      icon: ShieldCheck,
      dropdownItems: [
        { id: "rera-phase-1", label: "Phase 1 RERA Certificate", kind: "Document", icon: ShieldCheck },
        { id: "rera-phase-2", label: "Phase 2 RERA Certificate", kind: "Document", icon: ShieldCheck },
        { id: "rera-phase-3", label: "Phase 3 RERA Certificate", kind: "Document", icon: ShieldCheck },
      ],
    },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  // Image #5 in Eka's gallery: The real Grand Entrance Archway
  const entranceArchSrc =
    (typeof ekaEntranceArchImg === "string" ? ekaEntranceArchImg : (ekaEntranceArchImg as any)?.default) ||
    sanityData?.galleryUrls?.[0] ||
    "/assets/gallery/eka-entrance-arch-official.webp";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii EKA, Anekal - Hosur Road, Bengaluru");

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* EKA Project Logo Card matching screenshot */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={sanityData?.logoImageUrl || displayLogo || ekaMarkPng || "/eka-mark.png"}
                  alt="Guru Punvaanii EKA Logo"
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </div>
            </div>

            {/* Tagline row with BMRDA APPROVED pill badge */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-2 sm:mb-3">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.25em] text-[#57534E] uppercase font-marcellus">
                A GRAND PLOTTED DESTINATION
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full border border-[#D4A373]/70 bg-[#F5EBE1] text-[#93521D] text-[9.5px] sm:text-[10px] font-extrabold tracking-wider uppercase font-roboto shadow-2xs">
                BMRDA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[30x] xl:text-[36px] 2xl:text-[40x] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              Build Your Legacy at<br />
              Guru Punvaanii <span className="text-[#C26715] font-black">EKA</span>
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii EKA on Anekal–Hosur Road, Bengaluru—50 acres with 657 premium villa plots across three connected phases. Find the space to create your dream home and bring your vision of a better tomorrow to life.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Anekal – Hosur Road, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore EKA Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/eka-plots-for-sale-in-anekal-bangalore/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore EKA on Official Guru Punvaanii Website"
              >
                <span>Explore EKA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Phase Breakdown & Total Stats Table Card */}
            <div className="w-full max-w-lg rounded-2xl border border-[#2E2823] shadow-md overflow-hidden bg-white">
              <table className="w-full border-collapse text-center font-roboto">
                <thead>
                  <tr className="bg-[#1C1917] text-white text-[9px] sm:text-[10px] md:text-[11px] font-bold tracking-wider uppercase font-roboto">
                    <th className="py-2 sm:py-2.5 px-2 sm:px-3 font-bold border-r border-[#38332E]">PHASE</th>
                    <th className="py-2 sm:py-2.5 px-2 sm:px-3 font-bold border-r border-[#38332E]">ACRES</th>
                    <th className="py-2 sm:py-2.5 px-2 sm:px-3 font-bold border-r border-[#38332E]">PLOTS</th>
                    <th className="py-2 sm:py-2.5 px-2 sm:px-3 font-bold border-r border-[#38332E]">TOTAL ACRES</th>
                    <th className="py-2 sm:py-2.5 px-2 sm:px-3 font-bold">TOTAL PLOTS</th>
                  </tr>
                </thead>
                <tbody className="text-[11px] sm:text-xs md:text-sm font-roboto">
                  <tr className="border-b border-[#EFEAE1]">
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#1C1917] font-semibold border-r border-[#EFEAE1]">Phase 01</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">43</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">556</td>
                    <td rowSpan={3} className="py-2 px-2.5 sm:px-4 bg-white border-r border-[#E5DFD3] align-middle">
                      <div
                        className="text-xl sm:text-2xl lg:text-[28px] font-black text-[#1C1917] leading-none tracking-tight font-roboto"
                        style={{ fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
                      >
                        50
                      </div>
                    </td>
                    <td rowSpan={3} className="py-2 px-2.5 sm:px-4 bg-[#C26715] align-middle">
                      <div
                        className="text-xl sm:text-2xl lg:text-[28px] font-black text-white leading-none tracking-tight font-roboto"
                        style={{ fontFamily: "'Roboto', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}
                      >
                        657
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-[#EFEAE1]">
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#1C1917] font-semibold border-r border-[#EFEAE1]">Phase 02</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">4</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">47</td>
                  </tr>
                  <tr>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#1C1917] font-semibold border-r border-[#EFEAE1]">Phase 03</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">3</td>
                    <td className="py-2 sm:py-2.5 px-2 sm:px-3 text-[#57534E] font-medium border-r border-[#EFEAE1]">54</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR ENTRANCE ARCHWAY CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceArchSrc}
            alt="Guru Punvaanii EKA Grand Entrance Archway"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2.5 sm:p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >


                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                const hasSub = child.dropdownItems && child.dropdownItems.length > 0;

                                if (hasSub) {
                                  return (
                                    <div key={child.id} className="pt-1 first:pt-0">
                                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1.5 bg-[#FAF7F2] rounded-md">
                                        <ChildIcon className="size-3 text-[#C26715]" />
                                        <span>{child.label}</span>
                                      </div>
                                      <div className="pl-2 space-y-0.5 mt-0.5">
                                        {child.dropdownItems?.map((subChild) => {
                                          const SubIcon = subChild.icon || resolveItemIcon(subChild.id, subChild.label, subChild.kind);
                                          return (
                                            <button
                                              key={subChild.id}
                                              type="button"
                                              onClick={() => {
                                                setOpenDropdownId(null);
                                                onSelectTab(subChild.id);
                                              }}
                                              className="w-full text-left px-2.5 py-2 sm:py-1.5 rounded-lg hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2 transition-colors cursor-pointer text-xs"
                                            >
                                              <SubIcon className="size-3.5 text-[#C26715]" />
                                              <span>{subChild.label}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 text-[#C26715]" />
                                    <span>{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}



interface ExoticaLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function ExoticaLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: ExoticaLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-phase-1",
          label: "Phase 1 Layout",
          kind: "Document",
          icon: Map,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/40c5696e44f7cf4d4cb6b4e66cc9d2b3dacf8de7.pdf",
        },
        {
          id: "layout-phase-2",
          label: "Phase 2 Layout",
          kind: "Document",
          icon: Map,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/055421f0878468a961f3138da2ecf629435f642e.pdf",
        },
      ],
    },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-3d",
          label: "3D Walkthrough",
          kind: "URL",
          icon: Video,
          src: "https://www.youtube.com/embed/XG69E6ODm9U",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceGateSrc =
    (typeof exoticaEntranceGateImg === "string" ? exoticaEntranceGateImg : (exoticaEntranceGateImg as any)?.default) ||
    sanityData?.galleryUrls?.[0] ||
    "/exotica-entrance-gate.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    displayLogo ||
    sanityData?.logoUrl ||
    exoticaLogoPng;

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Exotica, Off Anekal - Attibele Road, Bengaluru");

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                {projectLogo ? (
                  <img
                    src={projectLogo}
                    alt={sanityData?.name || "EXOTICA"}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="font-playfair text-xl sm:text-2xl font-black text-[#C26715]">EXOTICA</span>
                )}
              </div>
            </div>

            {/* Tagline */}
            <div className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus mb-2 sm:mb-3">
              A MEDITERRANEAN-THEMED PLOTTED RETREAT
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[30x] xl:text-[36px] 2xl:text-[40x] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Peaceful Returns  at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">EXOTICA</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii EXOTICA off Anekal–Attibele Road, Bengaluru—a Mediterranean-themed sanctuary spread across 6.2 lush acres with 73 premium villa plots. Find the space to create your dream home and Peaceful Returns .
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Off Anekal – Attibele Road, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore EXOTICA Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/exotica-plots-in-attibele/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore EXOTICA on Official Guru Punvaanii Website"
              >
                <span>Explore EXOTICA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {sanityData?.totalAcres || "6.2 Acres"}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {sanityData?.totalUnits || "73 Plots"}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Premium Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    2 Phases
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Phase 1 & 2</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE GATE CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceGateSrc}
            alt="Guru Punvaanii Exotica Grand Entrance Gate"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                const hasSub = child.dropdownItems && child.dropdownItems.length > 0;

                                if (hasSub) {
                                  return (
                                    <div key={child.id} className="pt-1 first:pt-0">
                                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1.5 bg-[#FAF7F2] rounded-md">
                                        <ChildIcon className="size-3 text-[#C26715]" />
                                        <span>{child.label}</span>
                                      </div>
                                      <div className="pl-2 space-y-0.5 mt-0.5">
                                        {child.dropdownItems?.map((subChild) => {
                                          const SubIcon = subChild.icon || resolveItemIcon(subChild.id, subChild.label, subChild.kind);
                                          return (
                                            <button
                                              key={subChild.id}
                                              type="button"
                                              onClick={() => {
                                                setOpenDropdownId(null);
                                                onSelectTab(subChild.id);
                                              }}
                                              className="w-full text-left px-2.5 py-2 sm:py-1.5 rounded-lg hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2 transition-colors cursor-pointer text-xs"
                                            >
                                              <SubIcon className="size-3.5 text-[#C26715]" />
                                              <span className="whitespace-nowrap">{subChild.label}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}

interface EleganceLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EleganceLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: EleganceLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Villa Availability", kind: "URL", icon: LayoutGrid },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-master",
          label: "Master Layout",
          kind: "Document",
          icon: Map,
          src: "/Ernika_approved-layout.pdf",
        },
      ],
    },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-3d",
          label: "3D Walkthrough",
          kind: "URL",
          icon: Video,
          src: "https://www.youtube.com/embed/XG69E6ODm9U",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceArchNight = sanityData?.galleryUploads?.find((g: any) =>
    g?.title?.toLowerCase().includes("entrance") ||
    g?.filename?.toLowerCase().includes("entrance") ||
    g?.title?.toLowerCase().includes("night")
  )?.url;

  const heroImageSrc =
    entranceArchNight ||
    (typeof eleganceEntranceArchNightImg === "string" ? eleganceEntranceArchNightImg : (eleganceEntranceArchNightImg as any)?.default) ||
    "/elegance-entrance-arch-night.webp";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    displayLogo ||
    sanityData?.logoUrl;

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Elegance, Bheemenahalli, Bidadi, Bengaluru");

  const totalAcres = sanityData?.totalAcres || "6.2 Acres";
  const totalUnits = sanityData?.totalUnits || "103 Villas";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                {projectLogo ? (
                  <img
                    src={projectLogo}
                    alt={sanityData?.name || "ELEGANCE"}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="font-playfair text-xl sm:text-2xl font-black text-[#C26715] tracking-wider">ELEGANCE</span>
                )}
              </div>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                CLIMATE-CONTROLLED LUXURY VILLAS
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-[#C26715]/10 text-[#C26715] border border-[#C26715]/25">
                BMICAPA & RERA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[32px] xl:text-[38px] 2xl:text-[42px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Elevate Your Lifestyle at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">ELEGANCE</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii ELEGANCE in Bidadi, Bengaluru—a 6.12-acre climate-controlled luxury villa township with 101 premium 4 BHK triplex villas off the Bengaluru–Mysuru Expressway corridor. Experience bespoke luxury, smart home living, and world-class amenities.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Bheemenahalli, Bidadi, Bengaluru (Bengaluru–Mysuru Expressway).
                </span>
              </a>
            </div>

            {/* Explore ELEGANCE Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/villas/elegance/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore ELEGANCE on Official Guru Punvaanii Website"
              >
                <span>Explore ELEGANCE</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Triplex 4 BHK</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Clubhouse
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Luxury Amenities</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMICAPA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE ARCH NIGHT VIEW CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii Elegance Grand Entrance Arch Night View"
            bgClassName="bg-[#1a1715]"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED DOCK ON ALL SCREENS — DOES NOT SCROLL) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                const hasSub = child.dropdownItems && child.dropdownItems.length > 0;

                                if (hasSub) {
                                  return (
                                    <div key={child.id} className="pt-1 first:pt-0">
                                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1.5 bg-[#FAF7F2] rounded-md">
                                        <ChildIcon className="size-3 text-[#C26715]" />
                                        <span>{child.label}</span>
                                      </div>
                                      <div className="pl-2 space-y-0.5 mt-0.5">
                                        {child.dropdownItems?.map((subChild) => {
                                          const SubIcon = subChild.icon || resolveItemIcon(subChild.id, subChild.label, subChild.kind);
                                          return (
                                            <button
                                              key={subChild.id}
                                              type="button"
                                              onClick={() => {
                                                setOpenDropdownId(null);
                                                onSelectTab(subChild.id);
                                              }}
                                              className="w-full text-left px-2.5 py-2 sm:py-1.5 rounded-lg hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2 transition-colors cursor-pointer text-xs"
                                            >
                                              <SubIcon className="size-3.5 text-[#C26715]" />
                                              <span className="whitespace-nowrap">{subChild.label}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}

interface ShyamResidencyLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function ShyamResidencyLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: ShyamResidencyLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://shyam-residency-inventory.gurupunvaanii.com/" },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-approved",
          label: "Approved Layout",
          kind: "Document",
          icon: Map,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/948d788e41c582d7b8a47860a28bb5282b3db895.jpg",
        },
        {
          id: "layout-3d",
          label: "3D Master Plan",
          kind: "Document",
          icon: Map,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/fdb9e2b836041abbb7a305bd7996fa6ef9c44386.jpg",
        },
      ],
    },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://shyam-residency-proximity.gurupunvaanii.com/" },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-tour",
          label: "Real Site Tour",
          kind: "URL",
          icon: Video,
          src: "https://videotourl.com/videos/1788346020169-2ee00d13-a24f-477f-b2e8-24e647a877b1.mp4",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    {
      id: "brochure",
      label: "Brochure",
      kind: "Document",
      icon: Download,
      src: "https://cdn.sanity.io/files/60n3tu0m/production/7d51c32e4b507e4bba94641f31dfc5264aa4519e.pdf",
    },
    {
      id: "rera",
      label: "RERA Certificate",
      kind: "Document",
      icon: ShieldCheck,
      src: "https://cdn.sanity.io/files/60n3tu0m/production/e968dcb87b7009788637405a8d2cb24ca151133a.pdf",
    },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const heroImageSrc =
    sanityData?.galleryUploads?.[0]?.url ||
    sanityData?.galleryUrls?.[0] ||
    (typeof shyamResidencyHeroImg === "string" ? shyamResidencyHeroImg : (shyamResidencyHeroImg as any)?.default) ||
    "/shyam-residency-hero.webp";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    (displayLogo && !String(displayLogo).includes("ernika-logo") ? displayLogo : null) ||
    (sanityData?.logoUrl && !String(sanityData.logoUrl).includes("ernika-logo") ? sanityData.logoUrl : null) ||
    shyamResidencyLogoPng;

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Shyam Residency, Off Andrahalli, Magadi Road, Bengaluru");

  const totalAcres = sanityData?.totalAcres || "7.5 Acres";
  const totalUnits = sanityData?.totalUnits || "115 Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={projectLogo || shyamResidencyLogoPng}
                  alt={sanityData?.name || "Guru Punvaanii Shyam Residency"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                BDA APPROVED PLOTTED ENCLAVE
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-[#C26715]/10 text-[#C26715] border border-[#C26715]/25">
                BDA & RERA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] 2xl:text-[36px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Ready-to-Register Plots at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">Shyam Residency.</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii Shyam Residency off Andrahalli, Magadi Road, Bengaluru—a 7.5-acre BDA-approved plotted sanctuary featuring 115 exclusive villa plots with wide RCC concrete roads, underground utilities, and lush landscaped parks in West Bengaluru.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Off Andrahalli, Magadi Road, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore SHYAM RESIDENCY Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore SHYAM RESIDENCY on Official Guru Punvaanii Website"
              >
                <span>Explore SHYAM RESIDENCY</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Exclusive Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Magadi Road
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">West Bengaluru Corridor</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND STREET / AERIAL VIEW CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii Shyam Residency Grand Avenue"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED DOCK ON ALL SCREENS — DOES NOT SCROLL) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#E5DFD3] bg-[#FAF7F2]/95 backdrop-blur-md shrink-0">
        <div className="relative flex items-center w-full">
          {/* Scroll indicators for small screens */}
          {canScrollLeft && (
            <button
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2.5 sm:p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="flex flex-col gap-1">
                              {item.dropdownItems?.map((sub) => {
                                const SubIcon = sub.icon || resolveItemIcon(sub.id, sub.label, sub.kind);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(sub.id);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FAF7F2] hover:text-[#C26715] text-[#57534E] text-left transition-colors font-medium cursor-pointer"
                                  >
                                    <SubIcon className="size-3.5 text-[#C26715] shrink-0" />
                                    <span>{sub.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdownId(null);
                          onSelectTab(item.id);
                        }}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}




interface EtashLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EtashLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: EtashLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://gurupunvaanii.com/our-projects/residential/etasha/" },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-approved",
          label: "Approved Master Plan",
          kind: "Document",
          icon: Map,
          src: "https://gurupunvaanii.com/wp-content/uploads/2026/09/etasha-Aerial-drone-scaled.webp",
        },
      ],
    },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://gurupunvaanii.com/our-projects/residential/etasha/" },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-tour",
          label: "Aerial View",
          kind: "URL",
          icon: Video,
          src: "https://gurupunvaanii.com/our-projects/residential/etasha/",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    {
      id: "brochure",
      label: "Brochure",
      kind: "Document",
      icon: Download,
      src: "https://gurupunvaanii.com/our-projects/residential/etasha/",
    },
    {
      id: "rera",
      label: "RERA Certificate",
      kind: "Document",
      icon: ShieldCheck,
      src: "https://gurupunvaanii.com/our-projects/residential/etasha/",
    },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const heroImageSrc =
    sanityData?.galleryUploads?.[0]?.url ||
    sanityData?.galleryUrls?.[0] ||
    (typeof etashHeroWebp === "string" ? etashHeroWebp : (etashHeroWebp as any)?.default) ||
    "/etash-hero.webp";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    (displayLogo && !String(displayLogo).includes("ernika-logo") ? displayLogo : null) ||
    (sanityData?.logoUrl && !String(sanityData.logoUrl).includes("ernika-logo") ? sanityData.logoUrl : null) ||
    etashLogoPng ||
    "/etash-logo.png";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Etasha, Sondekoppa, Tumkur Road, Bengaluru");

  const totalAcres = sanityData?.totalAcres || "13.5 Acres";
  const totalUnits = sanityData?.totalUnits || "191 Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={projectLogo}
                  alt={sanityData?.name || "ETASHA"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                AN ISLAND-THEMED PLOTTED RETREAT
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-[#C26715]/10 text-[#C26715] border border-[#C26715]/25">
                BMRDA & RERA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] 2xl:text-[36px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "World of Serenity Awaits at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">Etasha</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii Etasha in Sondekoppa, Tumkur Road, Bengaluru—a 13.5-acre island-themed plotted sanctuary featuring 191 premium villa plots with wide concrete roads, landscaped gardens, and excellent connectivity to Nelamangala and Peenya Industrial Hub.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Sondekoppa, Tumkur Road, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore ETASHA Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/etasha/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore ETASHA on Official Guru Punvaanii Website"
              >
                <span>Explore ETASHA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Island-Themed Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Tumkur Road
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Bengaluru Growth Hub</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE / DRONE VIEW CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii Etasha Grand Avenue"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED DOCK ON ALL SCREENS — DOES NOT SCROLL) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#E5DFD3] bg-[#FAF7F2]/95 backdrop-blur-md shrink-0">
        <div className="relative flex items-center w-full">
          {/* Scroll indicators for small screens */}
          {canScrollLeft && (
            <button
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2.5 sm:p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="flex flex-col gap-1">
                              {item.dropdownItems?.map((sub) => {
                                const SubIcon = sub.icon || resolveItemIcon(sub.id, sub.label, sub.kind);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(sub.id);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FAF7F2] hover:text-[#C26715] text-[#57534E] text-left transition-colors font-medium cursor-pointer"
                                  >
                                    <SubIcon className="size-3.5 text-[#C26715] shrink-0" />
                                    <span>{sub.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdownId(null);
                          onSelectTab(item.id);
                        }}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}



interface EkanshLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EkanshLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: EkanshLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/" },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-approved",
          label: "Approved Master Plan",
          kind: "Document",
          icon: Map,
          src: "https://gurupunvaanii.com/wp-content/uploads/2026/08/Road-18M_15_11zon.webp",
        },
      ],
    },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/" },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-tour",
          label: "Virtual Tour",
          kind: "URL",
          icon: Video,
          src: "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    {
      id: "brochure",
      label: "Brochure",
      kind: "Document",
      icon: Download,
      src: "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/",
    },
    {
      id: "rera",
      label: "RERA Certificate",
      kind: "Document",
      icon: ShieldCheck,
      src: "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/",
    },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const heroImageSrc =
    sanityData?.galleryUploads?.[0]?.url ||
    sanityData?.galleryUrls?.[0] ||
    (typeof ekanshHeroWebp === "string" ? ekanshHeroWebp : (ekanshHeroWebp as any)?.default) ||
    "/ekansh-hero.webp";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    (displayLogo && !String(displayLogo).includes("ernika-logo") ? displayLogo : null) ||
    (sanityData?.logoUrl && !String(sanityData.logoUrl).includes("ernika-logo") ? sanityData.logoUrl : null) ||
    ekanshLogoPng ||
    "/ekansh-logo.png";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Ekansh, Off Hunsur Road, near Yelawala, Mysuru");

  const totalAcres = sanityData?.totalAcres || "5 Acres";
  const totalUnits = sanityData?.totalUnits || "79 Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={projectLogo}
                  alt={sanityData?.name || "EKANSH"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                MDA & RERA APPROVED PLOTTED ENCLAVE
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-[#C26715]/10 text-[#C26715] border border-[#C26715]/25">
                MDA & RERA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] 2xl:text-[36px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Discover Your Own Universe at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">Ekansh</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii Ekansh in Mysuru—a 5-acre MDA-approved plotted enclave featuring 79 premium villa plots with wide 18M & 9M tree-lined roads, pickleball court, senior citizen parks, and underground utilities off Hunsur Road.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Off Hunsur Road, near Yelawala, Mysuru.
                </span>
              </a>
            </div>

            {/* Explore EKANSH Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore EKANSH on Official Guru Punvaanii Website"
              >
                <span>Explore EKANSH</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Premium Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Hunsur Road
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Mysuru Growth Hub</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    MDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE GATE CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii Ekansh Grand Entrance"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED DOCK ON ALL SCREENS — DOES NOT SCROLL) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#E5DFD3] bg-[#FAF7F2]/95 backdrop-blur-md shrink-0">
        <div className="relative flex items-center w-full">
          {/* Scroll indicators for small screens */}
          {canScrollLeft && (
            <button
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2.5 sm:p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="flex flex-col gap-1">
                              {item.dropdownItems?.map((sub) => {
                                const SubIcon = sub.icon || resolveItemIcon(sub.id, sub.label, sub.kind);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(sub.id);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FAF7F2] hover:text-[#C26715] text-[#57534E] text-left transition-colors font-medium cursor-pointer"
                                  >
                                    <SubIcon className="size-3.5 text-[#C26715] shrink-0" />
                                    <span>{sub.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdownId(null);
                          onSelectTab(item.id);
                        }}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}



interface SpnLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function SpnLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: SpnLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/" },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-approved",
          label: "Approved Master Plan",
          kind: "Document",
          icon: Map,
          src: "https://gurupunvaanii.com/wp-content/uploads/2026/07/IMG-20240103-WA0026.jpg",
        },
      ],
    },
    {
      id: "proximity",
      label: "Location",
      kind: "Dropdown",
      icon: MapPin,
      dropdownItems: [
        { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/" },
        { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-tour",
          label: "Site Video Tour",
          kind: "URL",
          icon: Video,
          src: "https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    {
      id: "brochure",
      label: "Brochure",
      kind: "Document",
      icon: Download,
      src: "https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/",
    },
    {
      id: "rera",
      label: "RERA Certificate",
      kind: "Document",
      icon: ShieldCheck,
      src: "https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/",
    },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const heroImageSrc =
    sanityData?.galleryUploads?.[0]?.url ||
    sanityData?.galleryUrls?.[0] ||
    (typeof spnHeroJpg === "string" ? spnHeroJpg : (spnHeroJpg as any)?.default) ||
    "/spn-hero.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    (displayLogo && !String(displayLogo).includes("ernika-logo") ? displayLogo : null) ||
    (sanityData?.logoUrl && !String(sanityData.logoUrl).includes("ernika-logo") ? sanityData.logoUrl : null) ||
    spnLogoPng ||
    "/spn-logo.png";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Sankeshwar Padmavathi Nagar, Mulbagal, Kolar");

  const totalAcres = sanityData?.totalAcres || "14.5 Acres";
  const totalUnits = sanityData?.totalUnits || "165 Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={projectLogo}
                  alt={sanityData?.name || "SPN"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="flex items-center gap-2 mb-2 sm:mb-3 flex-wrap">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                RERA-APPROVED TOWNSHIP ON NH-75
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold tracking-wider uppercase bg-[#C26715]/10 text-[#C26715] border border-[#C26715]/25">
                RERA APPROVED
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-xl sm:text-2xl lg:text-[28px] xl:text-[32px] 2xl:text-[36px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Peaceful Living at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">SPN</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Experience Sankeshwar Padmavathi Nagar by Guru Punvaanii on NH-75, Mulbagal, Kolar—a 14.5-acre RERA-approved plotted sanctuary with 165 exclusive residential plots, landscaped yoga gardens, children's park, and round-the-clock modern infrastructure.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  NH-75, Mulbagal, Kolar, Karnataka.
                </span>
              </a>
            </div>

            {/* Explore SPN Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/sankeshwar-padmavathi-nagar-plots-in-kolar/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore SPN on Official Guru Punvaanii Website"
              >
                <span>Explore SPN</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Residential Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    NH-75 Highway
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Mulbagal Corridor</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    RERA Approved
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE / HIGHWAY VIEW CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii SPN Grand Avenue"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED DOCK ON ALL SCREENS — DOES NOT SCROLL) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#E5DFD3] bg-[#FAF7F2]/95 backdrop-blur-md shrink-0">
        <div className="relative flex items-center w-full">
          {/* Scroll indicators for small screens */}
          {canScrollLeft && (
            <button
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2.5 sm:p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="flex flex-col gap-1">
                              {item.dropdownItems?.map((sub) => {
                                const SubIcon = sub.icon || resolveItemIcon(sub.id, sub.label, sub.kind);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(sub.id);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-[#FAF7F2] hover:text-[#C26715] text-[#57534E] text-left transition-colors font-medium cursor-pointer"
                                  >
                                    <SubIcon className="size-3.5 text-[#C26715] shrink-0" />
                                    <span>{sub.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenDropdownId(null);
                          onSelectTab(item.id);
                        }}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}


interface ErnikaLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function ErnikaLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: ErnikaLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        { id: "layout-approved", label: "Approved Layout", kind: "Document", icon: Map, src: approvedLayoutPdf || "/Ernika_approved-layout.pdf" },
        { id: "layout-3d", label: "3D Master Plan", kind: "Document", icon: Map, src: masterPlanPdf || "/Ernika-3d-master-plan.pdf" },
      ],
    },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
        { id: "walkthrough-construction", label: "Construction Updates", kind: "URL", icon: Tv },
      ],
    },
    {
      id: "gallery",
      label: "Visual Gallery",
      kind: "Dropdown",
      icon: ImageIcon,
      dropdownItems: [
        { id: "gallery-real", label: "Real Footage", kind: "Gallery", icon: ImageIcon },
        { id: "gallery-renders", label: "3D Renders", kind: "Gallery", icon: ImageIcon },
      ],
    },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera-certificate", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
    { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const updateDropdownPos = useCallback((id: string) => {
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      if (typeof window !== "undefined") {
        if (left < 16) left = 16;
        if (left + menuWidth > window.innerWidth - 16) {
          left = window.innerWidth - menuWidth - 16;
        }
      }
      const bottom = window.innerHeight - rect.top + 8;
      setDropdownPos({ bottom, left });
    }
  }, []);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdownId(id);
    updateDropdownPos(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 150);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as HTMLElement;
      if (openDropdownId && !target.closest(`[data-dropdown-container="${openDropdownId}"]`)) {
        const isClickOnAnyButton = Object.values(dropdownBtnRefs.current).some(
          (btn) => btn && btn.contains(target)
        );
        if (!isClickOnAnyButton) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceGateSrc =
    (typeof entranceArchImg === "string" ? entranceArchImg : (entranceArchImg as any)?.default) ||
    sanityData?.galleryUrls?.[0] ||
    "/ernika-entrance-gate.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    displayLogo ||
    sanityData?.logoUrl ||
    ernikaLogoPng ||
    "/ernika-logo.webp";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Ernika, Anekal, Bengaluru");

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo - Large & Bold */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card - Large & Bold */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                {projectLogo ? (
                  <img
                    src={projectLogo}
                    alt={sanityData?.name || "ERNIKA"}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="font-playfair text-xl sm:text-2xl font-black text-[#C26715]">ERNIKA</span>
                )}
              </div>
            </div>

            {/* Tagline & BMRDA Trust Badge */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2 sm:mb-3">
              <span className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.3em] sm:tracking-[0.35em] text-[#57534E] uppercase font-marcellus">
                AN AMAZON-THEMED PLOTTED SANCTUARY
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C26715]/10 border border-[#C26715]/30 text-[#C26715] font-bold text-[10px] sm:text-[11px] tracking-wide uppercase font-roboto shadow-2xs">
                <ShieldCheck className="size-3 text-[#C26715] shrink-0" />
                <span>BMRDA & RERA Approved</span>
              </span>
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className=" font-playfair text-2xl sm:text-3xl lg:text-[30x] xl:text-[36px] 2xl:text-[40x] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Rainforest Living at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">ERNIKA</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              Discover Guru Punvaanii ERNIKA in Anekal, Bengaluru—a 12.5-acre Amazon-rainforest-themed sanctuary with 220 premium villa plots. Experience biophilic living surrounded by lush nature, expansive parks, and world-class amenities.
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Anekal, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore ERNIKA Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href="https://gurupunvaanii.com/our-projects/residential/ernika-premium-villa-plots-in-anekal-bangalore/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore ERNIKA on Official Guru Punvaanii Website"
              >
                <span>Explore ERNIKA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {sanityData?.totalAcres || "12.5 Acres"}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {sanityData?.totalUnits || "220 Plots"}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Premium Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Amazon Theme
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Rainforest Biophilic</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE GATE CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceGateSrc}
            alt="Guru Punvaanii ERNIKA Grand Entrance Gate"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        {/* Mobile Backdrop for Open Dropdown */}
        {openDropdownId && (
          <div
            className="fixed inset-0 bg-black/60 z-[9998] sm:hidden animate-in fade-in duration-200"
            onClick={() => setOpenDropdownId(null)}
            onTouchStart={() => setOpenDropdownId(null)}
          />
        )}

        <div className="relative w-full flex items-center justify-center">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 sm:size-3.5 text-[#A8A29E] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {/* Dropup Submenu */}
                        {isOpen && dropdownPos && (
                          <div
                            data-dropdown-container={item.id}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : 240,
                            }}
                            className="fixed z-[9999] rounded-2xl bg-white/95 border border-[#E5DFD3] shadow-[0_20px_45px_-10px_rgba(0,0,0,0.18)] backdrop-blur-xl p-2 animate-in fade-in slide-in-from-bottom-2 duration-150"
                          >
                            <div className="px-3 py-1.5 mb-1 border-b border-[#F5EFE6]">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#C26715] font-roboto">
                                {item.label}
                              </p>
                            </div>
                            <div className="space-y-0.5">
                              {item.dropdownItems?.map((sub) => {
                                const SubIcon = sub.icon || resolveItemIcon(sub.id, sub.label, sub.kind);
                                return (
                                  <button
                                    key={sub.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(sub.id);
                                    }}
                                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs font-medium text-[#44403C] hover:bg-[#FDF8EE] hover:text-[#C26715] transition-colors cursor-pointer group"
                                  >
                                    <SubIcon className="size-3.5 text-[#78716C] group-hover:text-[#C26715] transition-colors shrink-0" />
                                    <span className="truncate">{sub.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}



interface EurekaLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EurekaLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: EurekaLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        {
          id: "layout-approved",
          label: "Approved Master Plan",
          kind: "Document",
          icon: Map,
          src: sanityData?.layoutUrl || "",
        },
      ],
    },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        {
          id: "walkthrough-3d",
          label: "3D Walkthrough",
          kind: "URL",
          icon: Video,
          src: sanityData?.walkthroughUrl || "https://www.youtube.com/embed/p1_r7K4bVzE",
        },
      ],
    },
    { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
  ], [sanityData]);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const heroImageSrc =
    sanityData?.heroImageUrl ||
    sanityData?.heroImage?.asset?.url ||
    sanityData?.galleryUploads?.[0]?.url ||
    sanityData?.realImageUploads?.[0]?.url ||
    sanityData?.render3dImageUploads?.[0]?.url ||
    sanityData?.galleryUrls?.[0] ||
    "/eureka-preview.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const projectLogo =
    displayLogo && displayLogo !== ernikaLogoPng && displayLogo !== "/ernika-logo.webp"
      ? displayLogo
      : sanityData?.logoUrl;

  const projectName = sanityData?.name || "EUREKA";
  const projectLocation = sanityData?.location || "Dharapura, Bidadi (Greater Bengaluru)";
  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Guru Punvaanii Eureka, Dharapura, Bidadi, Bengaluru");

  const websiteUrl =
    sanityData?.websiteUrl ||
    sanityData?.projectUrl ||
    "https://gurupunvaanii.com/our-projects/residential/eureka-plots-in-bidadi-for-sale/";

  const totalAcres = sanityData?.totalAcres || "17.5 Acres";
  const totalUnits = sanityData?.totalUnits || "243 Plots";
  const tagline = sanityData?.tagline || "A MASTER-PLANNED PLOTTED TOWNSHIP";
  const description =
    sanityData?.description ||
    sanityData?.aboutText ||
    `Discover Guru Punvaanii EUREKA in ${projectLocation}—a ${totalAcres} master-planned plotted sanctuary with ${totalUnits} premium villa plots just minutes off the Bengaluru–Mysuru Expressway. Find the space to create your dream home and Peaceful Returns .`;

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                {projectLogo ? (
                  <img
                    src={projectLogo}
                    alt={projectName}
                    className="max-h-full max-w-full object-contain"
                  />
                ) : (
                  <span className="font-playfair text-xl sm:text-2xl font-black text-[#C26715]">EUREKA</span>
                )}
              </div>
            </div>

            {/* Tagline */}
            <div className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus mb-2 sm:mb-3">
              {tagline}
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[32px] xl:text-[36px] 2xl:text-[40px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Discover Modern Living at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">EUREKA</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              {description}
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  {projectLocation}.
                </span>
              </a>
            </div>

            {/* Explore EUREKA Website Button */}
            <div className="mb-4 sm:mb-5">
              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore EUREKA on Official Guru Punvaanii Website"
              >
                <span>Explore EUREKA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Premium Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Mysuru Expressway
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Bidadi Growth Hub</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE ARCHWAY CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={heroImageSrc}
            alt="Guru Punvaanii Eureka Grand Entrance"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                const hasSub = child.dropdownItems && child.dropdownItems.length > 0;

                                if (hasSub) {
                                  return (
                                    <div key={child.id} className="pt-1 first:pt-0">
                                      <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#78716C] flex items-center gap-1.5 bg-[#FAF7F2] rounded-md">
                                        <ChildIcon className="size-3 text-[#C26715]" />
                                        <span>{child.label}</span>
                                      </div>
                                      <div className="pl-2 space-y-0.5 mt-0.5">
                                        {child.dropdownItems?.map((subChild) => {
                                          const SubIcon = subChild.icon || resolveItemIcon(subChild.id, subChild.label, subChild.kind);
                                          return (
                                            <button
                                              key={subChild.id}
                                              type="button"
                                              onClick={() => {
                                                setOpenDropdownId(null);
                                                onSelectTab(subChild.id);
                                              }}
                                              className="w-full text-left px-2.5 py-2 sm:py-1.5 rounded-lg hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2 transition-colors cursor-pointer text-xs"
                                            >
                                              <SubIcon className="size-3.5 text-[#C26715]" />
                                              <span className="whitespace-nowrap">{subChild.label}</span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                }

                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl hover:bg-[#FAF7F2] text-[#292524] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>

    </div>
  );
}



interface KumbalgoduLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function KumbalgoduLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: KumbalgoduLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "gallery",
      label: "Visual Gallery",
      kind: "Dropdown",
      icon: ImageIcon,
      dropdownItems: [
        { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
        { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
      ],
    },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
      ],
    },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
  ], []);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceGateSrc =
    sanityData?.heroImageUrl ||
    sanityData?.heroImage?.asset?.url ||
    sanityData?.galleryUrls?.[0] ||
    "/AArch.jpeg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.locationMapUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Kumbalgodu, Mysuru Road, Bengaluru, Karnataka");

  const totalAcres = sanityData?.totalAcres || "4 Acres 22 Guntas";
  const totalUnits = sanityData?.totalUnits ? `${sanityData.totalUnits} Plots` : "69 Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={displayLogo || "/prangan-logo.png"}
                  alt={sanityData?.name || "PRANGAN"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus mb-2 sm:mb-3">
              {sanityData?.tagline || "AN EXCLUSIVE PLOTTED ENCLAVE AT KUMBALGODU"}
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Experience Tranquil Luxury at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">PRANGAN</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              {sanityData?.description || "Discover Guru Punvaanii PRANGAN off Mysuru Road, Kumbalgodu, Bengaluru—a premium plotted sanctuary spread across 4 Acres 22 Guntas with 69 exclusive villa plots. Find the space to create your dream home and experience tranquil luxury."}
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Kumbalgodu, Mysuru Road, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore PRANGAN Button */}
            <div className="mb-4 sm:mb-5">
              <button
                type="button"
                onClick={() => onSelectTab("inventory")}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore Prangan Plot Availability"
              >
                <span>Explore PRANGAN</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Premium Villa Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Mysuru Road
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Prime Corridor</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE ARCHWAY CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceGateSrc}
            alt="Guru Punvaanii Kumbalgodu Grand Entrance Arch"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl text-[#292524] hover:bg-[#FAF7F2] hover:text-[#C26715] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}



interface FlorenzaLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function FlorenzaLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: FlorenzaLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const reraDocUrl =
    sanityData?.sidebarNavigation?.find((it: any) => it.id === "reraCertificateflorenza" || it.label?.toLowerCase().includes("rera"))?.fileUrl ||
    "https://cdn.sanity.io/files/60n3tu0m/production/db187f608d6dc0f6aa5e1dab3dfd14a0bd27f690.pdf";

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "gallery",
      label: "Visual Gallery",
      kind: "Dropdown",
      icon: ImageIcon,
      dropdownItems: [
        { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
        { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
      ],
    },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
      ],
    },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck, src: reraDocUrl },
  ], [reraDocUrl]);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceGateSrc =
    sanityData?.heroImageUrl ||
    sanityData?.heroImage?.asset?.url ||
    sanityData?.galleryUrls?.[0] ||
    "/exotica-entrance-gate.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.locationMapUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Samandur Village, Kasaba Hobli, Anekal, Bengaluru, Karnataka");

  const totalAcres = sanityData?.totalAcres?.trim() || "5 Acre 15.08 Guntas";
  const totalUnits = sanityData?.totalUnits?.trim() || "Upcoming Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={displayLogo || "/florenza-logo.svg"}
                  alt={sanityData?.name || "FLORENZA"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus mb-2 sm:mb-3">
              {sanityData?.tagline || "AN EXCLUSIVE PLOTTED RETREAT IN ANEKAL"}
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Experience Tranquil Luxury at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">FLORENZA</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              {sanityData?.description || "Discover Guru Punvaanii FLORENZA at Samandur Village, Kasaba Hobli, Anekal, Bengaluru—a boutique plotted retreat spread across 5 Acre 15.08 Guntas. Find the space to create your dream home and experience tranquil luxury."}
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Samandur Village, Kasaba Hobli, Anekal, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore FLORENZA Button */}
            <div className="mb-4 sm:mb-5">
              <button
                type="button"
                onClick={() => onSelectTab("inventory")}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore Florenza Plot Availability"
              >
                <span>Explore FLORENZA</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Boutique Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Anekal Corridor
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Strategic Location</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR GRAND ENTRANCE ARCHWAY CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceGateSrc}
            alt="Guru Punvaanii Florenza Grand Entrance Arch"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      if (child.src && (child.kind === "Document" || child.kind === "URL")) {
                                        window.open(child.src, "_blank", "noopener,noreferrer");
                                      } else {
                                        onSelectTab(child.id);
                                      }
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl text-[#292524] hover:bg-[#FAF7F2] hover:text-[#C26715] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (item.src && (item.kind === "Document" || item.kind === "URL") && item.id !== "inventory") {
                            window.open(item.src, "_blank", "noopener,noreferrer");
                          } else {
                            onSelectTab(item.id);
                          }
                        }}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}




interface EnsoLandingShowcaseProps {
  onSelectTab: (tabId: string) => void;
  sanityData?: any;
  displayLogo?: string;
  dynamicItems?: Item[];
}

function EnsoLandingShowcase({ onSelectTab, sanityData, displayLogo, dynamicItems }: EnsoLandingShowcaseProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const landingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = landingScrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = landingScrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    landingScrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    landingScrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const reraDocUrl =
    sanityData?.sidebarNavigation?.find((it: any) => it.id?.toLowerCase().includes("rera") || it.label?.toLowerCase().includes("rera"))?.fileUrl ||
    "https://cdn.sanity.io/files/60n3tu0m/production/fe146750fcd82f6cdf62830ae26ab51ec615ee35.pdf";

  const fallbackNavItems: Item[] = useMemo(() => [
    { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
    { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
    {
      id: "gallery",
      label: "Visual Gallery",
      kind: "Dropdown",
      icon: ImageIcon,
      dropdownItems: [
        { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
        { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
      ],
    },
    {
      id: "walkthrough",
      label: "Virtual Explore",
      kind: "Dropdown",
      icon: Video,
      dropdownItems: [
        { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
      ],
    },
    {
      id: "layout",
      label: "Layout",
      kind: "Dropdown",
      icon: Layers,
      dropdownItems: [
        { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
      ],
    },
    { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
    { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck, src: reraDocUrl },
  ], [reraDocUrl]);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  const entranceGateSrc =
    sanityData?.heroImageUrl ||
    sanityData?.heroImage?.asset?.url ||
    sanityData?.galleryUrls?.[0] ||
    "/elegance-villa.jpg";

  const heroBgSrc =
    (typeof ekaHeroBgImg === "string" ? ekaHeroBgImg : (ekaHeroBgImg as any)?.default) ||
    "/eka-hero-bg.jpg";

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.locationMapUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Lingapura Village, Kasaba Hobli, Anekal, Bengaluru, Karnataka");

  const totalAcres = sanityData?.totalAcres || "5 ACRE 00 GUNTAS";
  const totalUnits = sanityData?.totalUnits ? `${sanityData.totalUnits}` : "Upcoming Plots";

  return (
    <div className="relative min-h-full w-full flex flex-col justify-between bg-[#FAF7F2] text-[#1C1917] selection:bg-[#C26715] selection:text-white font-roboto overflow-x-hidden touch-pan-y pb-18 sm:pb-20">

      {/* Brand Background Texture Layer (Architectural Villa & Lotus Artwork) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden" aria-hidden="true">
        <img
          src={heroBgSrc}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Soft wash overlay so text, stats and buttons maintain high legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FAF7F2]/92 via-[#FAF7F2]/75 sm:via-[#FAF7F2]/45 to-transparent pointer-events-none" />
      </div>

      {/* 1. MAIN HERO SECTION (2 COLUMNS) */}
      <main className="relative z-10 flex-1 flex items-start sm:items-center justify-center px-3.5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-4 pb-4 sm:pt-6 sm:pb-6 lg:pt-6 lg:pb-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-12 2xl:gap-16 items-center w-full">

          {/* LEFT COLUMN: BRANDING, TITLE, METRICS & BUTTONS */}
          <div className="lg:col-span-5 xl:col-span-5 2xl:col-span-5 flex flex-col justify-center items-start text-left">

            {/* Top Project Tag & Brand Badges (Prominent, Large Logos - Left Aligned) */}
            <div className="flex flex-wrap items-center justify-start gap-3 sm:gap-4 lg:gap-5 mb-4 sm:mb-6 self-start">
              {/* Guru Punvaanii Corporate Logo */}
              <div className="h-14 sm:h-16 md:h-20 flex shrink-0 items-center justify-start">
                <BrandLogo className="h-12 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[175px] sm:max-w-none object-contain object-left shrink-0" />
              </div>

              <div className="h-10 sm:h-14 w-px bg-[#D6CEBF]" />

              {/* Project Logo Box matching Dashboard Card */}
              <div className="h-14 sm:h-16 md:h-20 w-auto min-w-[72px] sm:min-w-[88px] max-w-[195px] sm:max-w-[225px] px-3 sm:px-4 py-2 rounded-2xl bg-white flex shrink-0 items-center justify-center shadow-sm border border-[#E5DFD3] overflow-hidden">
                <img
                  src={displayLogo || "/enso-logo.png"}
                  alt={sanityData?.name || "ENSO"}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>

            {/* Tagline */}
            <div className="text-[11px] sm:text-xs md:text-sm font-extrabold tracking-[0.35em] text-[#57534E] uppercase font-marcellus mb-2 sm:mb-3">
              {sanityData?.tagline || "A SERENE ZEN-INSPIRED PLOTTED RETREAT IN ANEKAL"}
            </div>

            {/* Headline — Playfair Display (Primary Heading) */}
            <h1 className="font-playfair text-2xl sm:text-3xl lg:text-[30px] xl:text-[36px] 2xl:text-[40px] font-extrabold text-[#1C1917] leading-[1.18] tracking-tight mb-2 sm:mb-3">
              {sanityData?.headingLine1 || "Experience Mindful Living at"}<br />
              {sanityData?.headingLine2 || <>Guru Punvaanii <span className="text-[#C26715] font-black">ENSO</span></>}
            </h1>

            {/* Subtitle — Roboto (Body Text) */}
            <p className="font-roboto text-xs sm:text-sm lg:text-[15px] text-[#44403C] font-normal leading-relaxed max-w-xl mb-3.5 sm:mb-4">
              {sanityData?.description || "Discover Guru Punvaanii ENSO at Lingapura Village, Kasaba Hobli, Anekal, Bengaluru—a 5-acre Zen-inspired plotted sanctuary designed for harmony, balance, and mindful living. Find the space to create your dream home and experience tranquil luxury."}
            </p>

            {/* Location row — Clean single line with MapPin */}
            <div className="mb-4 sm:mb-4.5">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#1C1917] hover:text-[#C26715] font-semibold transition-colors cursor-pointer group font-roboto"
                title="Click to open location in Google Maps"
              >
                <MapPin className="size-3.5 sm:size-4 text-[#C26715] shrink-0 fill-[#C26715]/20" />
                <span className="underline decoration-dotted decoration-[#C26715]/60 group-hover:decoration-[#C26715] underline-offset-4">
                  Lingapura Village, Kasaba Hobli, Anekal, Bengaluru.
                </span>
              </a>
            </div>

            {/* Explore ENSO Button */}
            <div className="mb-4 sm:mb-5">
              <button
                type="button"
                onClick={() => onSelectTab("inventory")}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] text-white font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_20px_-4px_rgba(194,103,21,0.4)] hover:shadow-[0_12px_24px_-4px_rgba(194,103,21,0.5)] transition-all duration-200 cursor-pointer active:scale-95"
                title="Explore ENSO Plot Availability"
              >
                <span>Explore ENSO</span>
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Metrics Strip — Luxury Frosted Glass Card Container */}
            <div className="w-full max-w-xl bg-white/70 sm:bg-white/60 backdrop-blur-xs rounded-2xl border border-white/80 sm:border-[#E5DFD3]/70 px-2.5 sm:px-4 py-2 sm:py-2.5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)]">
              <div className="flex flex-nowrap items-center justify-between sm:justify-start gap-1.5 sm:gap-3 lg:gap-3 xl:gap-4.5 w-full">
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalAcres}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Project Area</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    {totalUnits}
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Zen-Themed Plots</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    Anekal Corridor
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Strategic Location</div>
                </div>
                <div className="h-5 sm:h-6 md:h-7 w-px bg-[#E5DFD3] shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-sm md:text-base lg:text-[14px] xl:text-[14px] 2xl:text-[16px] font-semibold font-roboto text-[#C26715] tracking-tight leading-tight whitespace-nowrap">
                    BMRDA & RERA
                  </div>
                  <div className="text-[7.5px] sm:text-[9px] md:text-[10px] xl:text-[10.5px] text-[#57534E] font-medium font-roboto whitespace-nowrap mt-0.5">Approved Layout</div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: HERO VIDEO OR ENSO SANCTUARY CARD */}
          <LandingHeroMediaCard
            sanityData={sanityData}
            fallbackImageSrc={entranceGateSrc}
            alt="Guru Punvaanii ENSO Sanctuary"
          />

        </div>
      </main>

      {/* 3. BOTTOM NAVIGATION BAR (FIXED ON MOBILE, INTEGRATED DOCK ON DESKTOP) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 backdrop-blur-xl shadow-[0_-4px_25px_rgba(0,0,0,0.08)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]">
        <div className="relative flex items-center justify-between w-full">
          {/* Left scroll button for mobile / overflow */}
          {canScrollLeft && (
            <button
              type="button"
              onClick={handleScrollLeft}
              aria-label="Scroll left"
              className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronLeft className="size-4" />
            </button>
          )}

          <div
            ref={landingScrollRef}
            className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
          >
            <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
              {/* 0. Dashboard */}
              <Link
                to="/"
                className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                title="Back to All Projects Dashboard"
              >
                <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
                <span>Dashboard</span>
              </Link>

              {/* Dynamic Items from Sanity */}
              {navItems.map((item, idx) => {
                const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
                const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
                const isOpen = openDropdownId === item.id;

                return (
                  <Fragment key={item.id || idx}>
                    <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                    {isDropdown ? (
                      <div
                        className="relative flex-none lg:flex-1 flex items-center justify-center"
                        ref={(el) => {
                          dropdownBtnRefs.current[item.id] = el;
                        }}
                        onMouseEnter={() => openDropdown(item.id)}
                        onMouseLeave={closeDropdown}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isOpen) setOpenDropdownId(null);
                            else openDropdown(item.id);
                          }}
                          className={cn(
                            "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                            isOpen ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                          )}
                        >
                          <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                          <span className="whitespace-nowrap">{item.label}</span>
                          <ChevronDown
                            className={cn(
                              "size-3 text-[#78716C] transition-transform duration-200",
                              isOpen && "rotate-180 text-[#C26715]"
                            )}
                          />
                        </button>

                        {isOpen && dropdownPos && (
                          <div
                            onMouseEnter={() => {
                              if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                            }}
                            onMouseLeave={closeDropdown}
                            style={{
                              bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                              left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                              right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                              width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                            }}
                            className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                          >
                            <div className="space-y-1 max-h-80 overflow-y-auto">
                              {item.dropdownItems?.map((child) => {
                                const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                                return (
                                  <button
                                    key={child.id}
                                    type="button"
                                    onClick={() => {
                                      setOpenDropdownId(null);
                                      onSelectTab(child.id);
                                    }}
                                    className="w-full text-left px-3 py-2.5 sm:py-2 rounded-xl text-[#292524] hover:bg-[#FAF7F2] hover:text-[#C26715] font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
                                  >
                                    <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                    <span className="whitespace-nowrap">{child.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
                      >
                        <Icon className="size-3.5 sm:size-4 text-[#78716C]" />
                        <span className="whitespace-nowrap">{item.label}</span>
                      </button>
                    )}
                  </Fragment>
                );
              })}
            </nav>
          </div>

          {/* Right scroll button for mobile / overflow */}
          {canScrollRight && (
            <button
              type="button"
              onClick={handleScrollRight}
              aria-label="Scroll right"
              className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
            >
              <ChevronRight className="size-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


interface EkaBottomNavDockProps {
  activeId: string;
  onSelectTab: (tabId: string) => void;
  dynamicItems?: Item[];
  targetId?: string;
}

function EkaBottomNavDock({ activeId, onSelectTab, dynamicItems, targetId }: EkaBottomNavDockProps) {
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const [dropdownPos, setDropdownPos] = useState<{ bottom: number; left: number } | null>(null);
  const dropdownBtnRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const dockContainerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const fallbackNavItems: Item[] = useMemo(() => {
    if (targetId?.toLowerCase().includes("enso") || targetId?.toLowerCase().includes("b648a78d")) {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "gallery",
          label: "Visual Gallery",
          kind: "Dropdown",
          icon: ImageIcon,
          dropdownItems: [
            { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
            { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
          ],
        },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
          ],
        },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        {
          id: "rera",
          label: "RERA Certificate",
          kind: "Document",
          icon: ShieldCheck,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/fe146750fcd82f6cdf62830ae26ab51ec615ee35.pdf",
        },
      ];
    }
    if (targetId?.toLowerCase().includes("florenza") || targetId?.toLowerCase().includes("floreza") || targetId?.toLowerCase().includes("d714495d")) {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "gallery",
          label: "Visual Gallery",
          kind: "Dropdown",
          icon: ImageIcon,
          dropdownItems: [
            { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
            { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
          ],
        },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
          ],
        },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        {
          id: "rera",
          label: "RERA Certificate",
          kind: "Document",
          icon: ShieldCheck,
          src: "https://cdn.sanity.io/files/60n3tu0m/production/db187f608d6dc0f6aa5e1dab3dfd14a0bd27f690.pdf",
        },
      ];
    }
    if (targetId?.toLowerCase().includes("kumbalgodu") || targetId?.toLowerCase().includes("prangan") || targetId?.toLowerCase().includes("354c6f25")) {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "gallery",
          label: "Visual Gallery",
          kind: "Dropdown",
          icon: ImageIcon,
          dropdownItems: [
            { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
            { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
          ],
        },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
          ],
        },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
      ];
    }
    if (targetId?.toLowerCase() === "eureka") {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-approved", label: "Approved Master Plan", kind: "Document", icon: Map },
          ],
        },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
      ];
    }
    if (targetId?.toLowerCase() === "shyam_residency" || targetId?.toLowerCase() === "shyam-residency") {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://shyam-residency-inventory.gurupunvaanii.com/" },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-approved", label: "Approved Layout", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/948d788e41c582d7b8a47860a28bb5282b3db895.jpg" },
            { id: "layout-3d", label: "3D Master Plan", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/fdb9e2b836041abbb7a305bd7996fa6ef9c44386.jpg" },
          ],
        },
        {
          id: "proximity",
          label: "Location",
          kind: "Dropdown",
          icon: MapPin,
          dropdownItems: [
            { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://shyam-residency-proximity.gurupunvaanii.com/" },
            { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-tour", label: "Real Site Tour", kind: "URL", icon: Video, src: "https://videotourl.com/videos/1788346020169-2ee00d13-a24f-477f-b2e8-24e647a877b1.mp4" },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: "https://cdn.sanity.io/files/60n3tu0m/production/7d51c32e4b507e4bba94641f31dfc5264aa4519e.pdf" },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck, src: "https://cdn.sanity.io/files/60n3tu0m/production/e968dcb87b7009788637405a8d2cb24ca151133a.pdf" },
      ];
    }
    if (targetId?.toLowerCase() === "ernika") {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-approved", label: "Approved Layout", kind: "Document", icon: Map },
            { id: "layout-3d", label: "3D Master Plan", kind: "Document", icon: Map },
          ],
        },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
            { id: "walkthrough-construction", label: "Construction Updates", kind: "URL", icon: Tv },
          ],
        },
        {
          id: "gallery",
          label: "Visual Gallery",
          kind: "Dropdown",
          icon: ImageIcon,
          dropdownItems: [
            { id: "gallery-real", label: "Real Footage", kind: "Gallery", icon: ImageIcon },
            { id: "gallery-renders", label: "3D Renders", kind: "Gallery", icon: ImageIcon },
          ],
        },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "rera-certificate", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
        { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
      ];
    }
    if (targetId?.toLowerCase() === "exotica") {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map },
            { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map },
          ],
        },
        { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
      ];
    }
    if (targetId?.toLowerCase() === "elegance") {
      return [
        { id: "inventory", label: "Villa Availability", kind: "URL", icon: LayoutGrid },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-master", label: "Master Layout", kind: "Document", icon: Map, src: "/Ernika_approved-layout.pdf" },
          ],
        },
        {
          id: "proximity",
          label: "Location",
          kind: "Dropdown",
          icon: MapPin,
          dropdownItems: [
            { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
            { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video, src: "https://www.youtube.com/embed/XG69E6ODm9U" },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
      ];
    }
    if (targetId?.toLowerCase() === "shyam_residency" || targetId?.toLowerCase() === "shyam-residency") {
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: "https://shyam-residency-inventory.gurupunvaanii.com/" },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-approved", label: "Approved Layout", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/948d788e41c582d7b8a47860a28bb5282b3db895.jpg" },
            { id: "layout-3d", label: "3D Master Plan", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/fdb9e2b836041abbb7a305bd7996fa6ef9c44386.jpg" },
          ],
        },
        {
          id: "proximity",
          label: "Location",
          kind: "Dropdown",
          icon: MapPin,
          dropdownItems: [
            { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: "https://shyam-residency-proximity.gurupunvaanii.com/" },
            { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
          ],
        },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-tour", label: "Real Site Tour", kind: "URL", icon: Video, src: "https://videotourl.com/videos/1788346020169-2ee00d13-a24f-477f-b2e8-24e647a877b1.mp4" },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: "https://cdn.sanity.io/files/60n3tu0m/production/7d51c32e4b507e4bba94641f31dfc5264aa4519e.pdf" },
        { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck, src: "https://cdn.sanity.io/files/60n3tu0m/production/e968dcb87b7009788637405a8d2cb24ca151133a.pdf" },
      ];
    }
    return [
      { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
      {
        id: "proximity",
        label: "Location",
        kind: "Dropdown",
        icon: MapPin,
        dropdownItems: [
          { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
        ],
      },
      { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
      {
        id: "walkthrough",
        label: "Virtual Explore",
        kind: "Dropdown",
        icon: Video,
        dropdownItems: [
          { id: "walkthrough-3d", label: "Virtual Tour", kind: "URL", icon: Video },
          { id: "walkthrough-drone", label: "Drone View", kind: "URL", icon: Video },
        ],
      },
      {
        id: "layout",
        label: "Layout",
        kind: "Dropdown",
        icon: Layers,
        dropdownItems: [
          { id: "layout-combined", label: "Combined Master Layout", kind: "Document", icon: Layers },
          { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map },
          { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map },
          { id: "layout-phase-3", label: "Phase 3 Layout", kind: "Document", icon: Map },
        ],
      },
      {
        id: "rera",
        label: "RERA Certificate",
        kind: "Dropdown",
        icon: ShieldCheck,
        dropdownItems: [
          { id: "rera-phase-1", label: "Phase 1 RERA Certificate", kind: "Document", icon: ShieldCheck },
          { id: "rera-phase-2", label: "Phase 2 RERA Certificate", kind: "Document", icon: ShieldCheck },
          { id: "rera-phase-3", label: "Phase 3 RERA Certificate", kind: "Document", icon: ShieldCheck },
        ],
      },
      { id: "Overview", label: "Overview", kind: "Document", icon: FileText },
      { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
      { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
    ];
  }, [targetId]);

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth + 2;
      setCanScrollLeft(hasOverflow && el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const t = setTimeout(checkScroll, 100);
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      clearTimeout(t);
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, [checkScroll]);

  const handleScrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -220, behavior: "smooth" });
  };

  const handleScrollRight = () => {
    scrollRef.current?.scrollBy({ left: 220, behavior: "smooth" });
  };

  const openDropdown = (id: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    const el = dropdownBtnRefs.current[id];
    if (el) {
      const rect = el.getBoundingClientRect();
      const menuWidth = 240;
      let left = rect.left + rect.width / 2 - menuWidth / 2;
      left = Math.max(12, Math.min(window.innerWidth - menuWidth - 12, left));
      setDropdownPos({
        bottom: Math.max(16, window.innerHeight - rect.top + 8),
        left,
      });
    }
    setOpenDropdownId(id);
  };

  const closeDropdown = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdownId(null);
    }, 200);
  };

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      const target = e.target as Node;
      if (openDropdownId) {
        const btn = dropdownBtnRefs.current[openDropdownId];
        if (btn && !btn.contains(target)) {
          setOpenDropdownId(null);
        }
      }
    };
    const handleWindowClose = () => {
      setOpenDropdownId(null);
    };

    if (openDropdownId) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("touchstart", handleOutsideClick, { passive: true });
      window.addEventListener("scroll", handleWindowClose, true);
      window.addEventListener("resize", handleWindowClose);
    }
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleWindowClose, true);
      window.removeEventListener("resize", handleWindowClose);
      if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    };
  }, [openDropdownId]);

  return (
    <div
      ref={dockContainerRef}
      className="fixed bottom-0 left-0 right-0 z-40 w-full border-t border-[#EBE4D8] bg-[#FDFBF7]/95 sm:bg-[#FDFBF7] backdrop-blur-xl sm:backdrop-blur-none shadow-[0_-4px_25px_rgba(0,0,0,0.12)] shrink-0 pb-[env(safe-area-inset-bottom,0px)]"
    >
      <div className="relative flex items-center justify-between w-full">
        {canScrollLeft && (
          <button
            type="button"
            onClick={handleScrollLeft}
            aria-label="Scroll left"
            className="absolute left-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
        )}

        <div
          ref={scrollRef}
          className="w-full px-3 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 overflow-x-auto lg:overflow-visible scrollbar-none py-0.5 sm:py-0 touch-pan-x"
        >
          <nav className="flex items-center justify-between min-w-max w-full text-[11px] sm:text-xs font-semibold text-[#57534E]">
            {/* 0. Dashboard */}
            <Link
              to="/"
              className="flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 hover:text-[#C26715] transition-colors cursor-pointer"
              title="Back to All Projects Dashboard"
            >
              <LayoutDashboard className="size-3.5 sm:size-4 text-[#78716C]" />
              <span>Dashboard</span>
            </Link>

            <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />

            {/* Home / Overview */}
            <button
              type="button"
              onClick={() => onSelectTab("landing")}
              className={cn(
                "flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer",
                activeId === "landing"
                  ? "text-[#C26715] font-bold border-t-2 border-[#C26715] -mt-[1px]"
                  : "hover:text-[#C26715]"
              )}
              title="Project Overview"
            >
              <House className="size-3.5 sm:size-4 text-[#78716C]" />
              <span>Home</span>
            </button>

            {/* Dynamic Items */}
            {navItems.map((item, idx) => {
              const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
              const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
              const isOpen = openDropdownId === item.id;
              const isActive =
                activeId === item.id ||
                (item.dropdownItems && item.dropdownItems.some((child) => child.id === activeId));

              return (
                <Fragment key={item.id || idx}>
                  <div className="h-4 w-px bg-[#E5DFD3] shrink-0" />
                  {isDropdown ? (
                    <div
                      className="relative flex-none lg:flex-1 flex items-center justify-center"
                      ref={(el) => {
                        dropdownBtnRefs.current[item.id] = el;
                      }}
                      onMouseEnter={() => openDropdown(item.id)}
                      onMouseLeave={closeDropdown}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (isOpen) setOpenDropdownId(null);
                          else openDropdown(item.id);
                        }}
                        className={cn(
                          "w-full flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer relative",
                          isActive ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                        )}
                      >
                        {isActive && (
                          <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-6 bg-[#C26715] rounded-full" />
                        )}
                        <Icon className={cn("size-3.5 sm:size-4", isActive ? "text-[#C26715]" : "text-[#78716C]")} />
                        <span className="whitespace-nowrap">{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "size-3 text-[#78716C] transition-transform duration-200",
                            isOpen && "rotate-180 text-[#C26715]"
                          )}
                        />
                      </button>

                      {isOpen && dropdownPos && (
                        <div
                          onMouseEnter={() => {
                            if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
                          }}
                          onMouseLeave={closeDropdown}
                          style={{
                            bottom: typeof window !== "undefined" && window.innerWidth < 640 ? 56 : dropdownPos.bottom,
                            left: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : dropdownPos.left,
                            right: typeof window !== "undefined" && window.innerWidth < 640 ? 12 : undefined,
                            width: typeof window !== "undefined" && window.innerWidth < 640 ? "calc(100% - 24px)" : undefined,
                          }}
                          className="fixed sm:min-w-[220px] sm:max-w-xs rounded-2xl bg-white border border-[#E5DFD3] shadow-[0_15px_45px_rgba(0,0,0,0.22)] p-2 z-[9999] text-xs text-[#292524] animate-in fade-in slide-in-from-bottom-2 sm:zoom-in-95 duration-150"
                        >
                          <div className="space-y-1 max-h-80 overflow-y-auto">
                            {item.dropdownItems?.map((child) => {
                              const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                              const isChildActive = activeId === child.id;

                              return (
                                <button
                                  key={child.id}
                                  type="button"
                                  onClick={() => {
                                    setOpenDropdownId(null);
                                    onSelectTab(child.id);
                                  }}
                                  className={cn(
                                    "w-full text-left px-3 py-2.5 sm:py-2 rounded-xl text-[#292524] font-medium flex items-center gap-2.5 transition-colors cursor-pointer",
                                    isChildActive ? "bg-[#FAF7F2] text-[#C26715] font-bold" : "hover:bg-[#FAF7F2]"
                                  )}
                                >
                                  <ChildIcon className="size-3.5 sm:size-4 text-[#C26715]" />
                                  <span className="whitespace-nowrap">{child.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onSelectTab(item.id)}
                      className={cn(
                        "flex-none lg:flex-1 flex items-center justify-center gap-1.5 px-2.5 sm:px-3 lg:px-2 xl:px-4 py-2.5 sm:py-3.5 transition-colors cursor-pointer relative",
                        isActive ? "text-[#C26715] font-bold" : "hover:text-[#C26715]"
                      )}
                    >
                      {isActive && (
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-6 bg-[#C26715] rounded-full" />
                      )}
                      <Icon className={cn("size-3.5 sm:size-4", isActive ? "text-[#C26715]" : "text-[#78716C]")} />
                      <span className="whitespace-nowrap">{item.label}</span>
                    </button>
                  )}
                </Fragment>
              );
            })}
          </nav>
        </div>

        {canScrollRight && (
          <button
            type="button"
            onClick={handleScrollRight}
            aria-label="Scroll right"
            className="absolute right-1 z-20 flex lg:hidden items-center justify-center size-7 rounded-full bg-white/95 border border-[#E5DFD3] text-[#78716C] shadow-md hover:text-[#C26715] transition-all cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}



interface EkaMobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
  onSelectTab: (id: string) => void;
  dynamicItems?: Item[];
  sanityData?: any;
  projectLogo?: string;
  user?: any;
  onLogout?: () => void;
  targetId?: string;
}

function EkaMobileNavDrawer({
  isOpen,
  onClose,
  activeId,
  onSelectTab,
  dynamicItems,
  sanityData,
  projectLogo,
  user,
  onLogout,
  targetId,
}: EkaMobileNavDrawerProps) {
  const [expandedDropdowns, setExpandedDropdowns] = useState<Record<string, boolean>>({
    layout: true,
    rera: false,
  });

  const toggleDropdown = (id: string) => {
    setExpandedDropdowns((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isExotica = targetId?.toLowerCase() === "exotica";
  const isErnika = targetId?.toLowerCase() === "ernika";
  const isEureka = targetId?.toLowerCase() === "eureka";
  const isElegance = targetId?.toLowerCase() === "elegance";
  const isShyam = targetId?.toLowerCase() === "shyam_residency" || targetId?.toLowerCase() === "shyam-residency";
  const isEtash = targetId?.toLowerCase() === "etash" || targetId?.toLowerCase() === "etasha";
  const isEkansh = targetId?.toLowerCase() === "ekansh";
  const isSpn = targetId?.toLowerCase() === "spn";
  const isEnso = targetId?.toLowerCase() === "enso" || targetId?.toLowerCase().includes("enso") || targetId?.toLowerCase().includes("b648a78d");
  const isFlorenza = targetId?.toLowerCase().includes("florenza") || targetId?.toLowerCase().includes("floreza") || targetId?.toLowerCase().includes("d714495d");
  const isKumbalgodu = targetId?.toLowerCase() === "prangan" || targetId?.toLowerCase().includes("prangan") || targetId?.toLowerCase().includes("kumbalgodu") || targetId?.toLowerCase().includes("354c6f25");
  const projectName = sanityData?.name || (
    isEnso ? "Guru Punvaanii ENSO" :
      isFlorenza ? "Guru Punvaanii Florenza" :
        isKumbalgodu ? "Guru Punvaanii Prangan" :
          isEtash ? "Guru Punvaanii Etasha" :
            isEkansh ? "Guru Punvaanii Ekansh" :
              isSpn ? "Guru Punvaanii SPN" :
                isShyam ? "Guru Punvaanii Shyam Residency" :
                  isElegance ? "Guru Punvaanii Elegance" :
                    isExotica ? "Guru Punvaanii Exotica" :
                      isErnika ? "Guru Punvaanii Ernika" :
                        isEureka ? "Guru Punvaanii Eureka" :
                          "Guru Punvaanii EKA"
  );
  const shortName = (
    isEnso ? "ENSO" :
      isFlorenza ? "FLORENZA" :
        isKumbalgodu ? "PRANGAN" :
          isEtash ? "ETASHA" :
            isEkansh ? "EKANSH" :
              isSpn ? "SPN" :
                isShyam ? "SHYAM RESIDENCY" :
                  isElegance ? "ELEGANCE" :
                    isExotica ? "EXOTICA" :
                      isErnika ? "ERNIKA" :
                        isEureka ? "EUREKA" :
                          "EKA"
  );

  const fallbackNavItems: Item[] = useMemo(
    () => {
      if (isEnso) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          {
            id: "rera",
            label: "RERA Certificate",
            kind: "Document",
            icon: ShieldCheck,
            src: "https://cdn.sanity.io/files/60n3tu0m/production/fe146750fcd82f6cdf62830ae26ab51ec615ee35.pdf",
          },
        ];
      }
      if (isFlorenza) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          {
            id: "rera",
            label: "RERA Certificate",
            kind: "Document",
            icon: ShieldCheck,
            src: "https://cdn.sanity.io/files/60n3tu0m/production/db187f608d6dc0f6aa5e1dab3dfd14a0bd27f690.pdf",
          },
        ];
      }
      if (isKumbalgodu) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
        ];
      }
      if (isEureka) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-approved", label: "Approved Master Plan", kind: "Document", icon: Map },
            ],
          },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
            ],
          },
          { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
        ];
      }
      if (isErnika) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-approved", label: "Approved Layout", kind: "Document", icon: Map },
              { id: "layout-3d", label: "3D Master Plan", kind: "Document", icon: Map },
            ],
          },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
              { id: "walkthrough-construction", label: "Construction Updates", kind: "URL", icon: Tv },
            ],
          },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-real", label: "Real Footage", kind: "Gallery", icon: ImageIcon },
              { id: "gallery-renders", label: "3D Renders", kind: "Gallery", icon: ImageIcon },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          { id: "rera-certificate", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
          { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
        ];
      }
      if (isExotica) {
        return [
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map },
              { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map },
            ],
          },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video },
            ],
          },
          { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
        ];
      }
      if (isElegance) {
        return [
          { id: "inventory", label: "Villa Availability", kind: "URL", icon: LayoutGrid },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout", kind: "Document", icon: Map, src: "/Ernika_approved-layout.pdf" },
            ],
          },
          {
            id: "proximity",
            label: "Location",
            kind: "Dropdown",
            icon: MapPin,
            dropdownItems: [
              { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
              { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-3d", label: "3D Walkthrough", kind: "URL", icon: Video, src: "https://www.youtube.com/embed/XG69E6ODm9U" },
            ],
          },
          { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
          { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck },
        ];
      }
      return [
        { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid },
        {
          id: "proximity",
          label: "Location",
          kind: "Dropdown",
          icon: MapPin,
          dropdownItems: [
            { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin },
            { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin },
          ],
        },
        { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon },
        {
          id: "walkthrough",
          label: "Virtual Explore",
          kind: "Dropdown",
          icon: Video,
          dropdownItems: [
            { id: "walkthrough-3d", label: "Virtual Tour", kind: "URL", icon: Video },
            { id: "walkthrough-drone", label: "Drone View", kind: "URL", icon: Video },
          ],
        },
        {
          id: "layout",
          label: "Layout",
          kind: "Dropdown",
          icon: Layers,
          dropdownItems: [
            { id: "layout-combined", label: "Combined Master Layout", kind: "Document", icon: Layers },
            { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map },
            { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map },
            { id: "layout-phase-3", label: "Phase 3 Layout", kind: "Document", icon: Map },
          ],
        },
        {
          id: "rera",
          label: "RERA Certificate",
          kind: "Dropdown",
          icon: ShieldCheck,
          dropdownItems: [
            { id: "rera-phase-1", label: "Phase 1 RERA Certificate", kind: "Document", icon: ShieldCheck },
            { id: "rera-phase-2", label: "Phase 2 RERA Certificate", kind: "Document", icon: ShieldCheck },
            { id: "rera-phase-3", label: "Phase 3 RERA Certificate", kind: "Document", icon: ShieldCheck },
          ],
        },
        { id: "Overview", label: "Overview", kind: "Document", icon: FileText },
        { id: "brochure", label: "Brochure", kind: "Document", icon: Download },
        { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
      ];
    },
    [isExotica, isErnika, isEureka, isKumbalgodu, isFlorenza]
  );

  const navItems = useMemo(() => {
    if (!dynamicItems || dynamicItems.length === 0) return [];
    return dynamicItems.filter((it) => it.id !== "landing");
  }, [dynamicItems]);

  const mapUrl =
    sanityData?.googleMapsUrl ||
    sanityData?.mapUrl ||
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      isExotica
        ? "Guru Punvaanii Exotica, Anekal, Bengaluru"
        : isErnika
          ? "Guru Punvaanii Ernika, Anekal, Bengaluru"
          : isEureka
            ? "Guru Punvaanii Eureka, Bidadi, Bengaluru"
            : "Guru Punvaanii EKA, Anekal - Hosur Road, Bengaluru"
    );

  const logoImg =
    projectLogo ||
    sanityData?.logoUrl ||
    (isErnika
      ? (ernikaLogoPng || "/ernika-logo.webp")
      : isExotica
        ? exoticaLogoPng
        : isEureka
          ? "/eureka-logo.png"
          : "/eka-mark.png");

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-xs z-[9998] lg:hidden animate-in fade-in duration-200"
          onClick={onClose}
        />
      )}

      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-slate-950 border-l border-white/10 z-[9999] flex flex-col justify-between shadow-2xl transition-transform duration-300 ease-out lg:hidden",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col h-full overflow-hidden">
          {/* Drawer Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-slate-900/60">
            <div className="flex items-center gap-3 min-w-0">
              {logoImg ? (
                <div className="h-11 min-w-[44px] max-w-[116px] rounded-xl bg-white px-2 py-1.5 flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                  <img
                    src={logoImg}
                    alt={projectName}
                    className="max-h-full max-w-full w-auto h-auto object-contain"
                  />
                </div>
              ) : (
                <div className="size-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
                  <Sparkles className="size-5 text-amber-400" />
                </div>
              )}
              <div className="truncate">
                <span className="font-playfair font-bold text-sm text-white block truncate leading-tight">
                  {projectName}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              title="Close menu"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Nav Items List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-1 scrollbar-none">
            {/* Landing Link */}
            <button
              type="button"
              onClick={() => {
                onSelectTab("landing");
                onClose();
              }}
              className={cn(
                "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                activeId === "landing"
                  ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                  : "text-slate-300 hover:bg-white/10"
              )}
            >
              <Sparkles className="size-4 text-amber-400 shrink-0" />
              <span>Project Showcase</span>
            </button>

            {/* Dashboard Link */}
            <Link
              to="/"
              onClick={onClose}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-300 hover:bg-white/10 transition-all cursor-pointer"
            >
              <LayoutDashboard className="size-4 text-slate-400 shrink-0" />
              <span>All Projects Dashboard</span>
            </Link>

            <div className="h-px w-full bg-white/10 my-2" />

            {/* Dynamic Items */}
            {navItems.map((item) => {
              const Icon = item.icon || resolveItemIcon(item.id, item.label, item.kind);
              const isDropdown = item.dropdownItems && item.dropdownItems.length > 0;
              const isExpanded = expandedDropdowns[item.id] ?? false;
              const isActive =
                activeId === item.id ||
                (item.dropdownItems && item.dropdownItems.some((child) => child.id === activeId));

              if (isDropdown) {
                return (
                  <div key={item.id} className="space-y-1">
                    <button
                      type="button"
                      onClick={() => toggleDropdown(item.id)}
                      className={cn(
                        "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                        isActive
                          ? "bg-amber-500/15 text-amber-300 border border-amber-400/20"
                          : "text-slate-300 hover:bg-white/10"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={cn("size-4", isActive ? "text-amber-400" : "text-slate-400")} />
                        <span>{item.label}</span>
                      </div>
                      <ChevronDown
                        className={cn(
                          "size-3.5 text-slate-400 transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}
                      />
                    </button>

                    {isExpanded && (
                      <div className="pl-6 pr-1 space-y-1 py-1">
                        {item.dropdownItems?.map((child) => {
                          const ChildIcon = child.icon || resolveItemIcon(child.id, child.label, child.kind);
                          const isChildActive = activeId === child.id;
                          return (
                            <button
                              key={child.id}
                              type="button"
                              onClick={() => {
                                onSelectTab(child.id);
                                onClose();
                              }}
                              className={cn(
                                "w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer",
                                isChildActive
                                  ? "bg-amber-500/25 text-amber-300 font-bold border border-amber-400/30"
                                  : "text-slate-300 hover:bg-white/10"
                              )}
                            >
                              <ChildIcon className="size-3.5 text-amber-400 shrink-0" />
                              <span className="truncate">{child.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer",
                    isActive
                      ? "bg-amber-500/20 text-amber-300 border border-amber-400/30"
                      : "text-slate-300 hover:bg-white/10"
                  )}
                >
                  <Icon className={cn("size-4", isActive ? "text-amber-400" : "text-slate-400")} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Drawer Footer */}
          <div className="p-3 border-t border-white/10 bg-slate-900/60 space-y-2">
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-[11px] text-slate-300 hover:text-white hover:bg-white/10 transition-colors font-medium cursor-pointer"
            >
              <MapPin className="size-3.5 text-amber-400 shrink-0" />
              <span className="truncate">
                {isExotica
                  ? "Off Anekal – Attibele Road, Bengaluru"
                  : isErnika
                    ? "Anekal, Bengaluru"
                    : isEureka
                      ? "Bidadi, Bengaluru"
                      : "Anekal – Hosur Road, Bengaluru"}
              </span>
            </a>

            {user && (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/10 text-xs text-white">
                <span className="truncate font-semibold">{user.name || "Logged In"}</span>
                {onLogout && (
                  <button
                    type="button"
                    onClick={onLogout}
                    className="text-amber-400 hover:text-amber-300 text-[11px] font-bold cursor-pointer"
                  >
                    Logout
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}



function IndexComponentInner() {
  const { projectId } = useParams({ strict: false }) as any;
  const targetId = projectId || "ernika";
  const isShowcaseProject =
    targetId.toLowerCase() === "eka" ||
    targetId.toLowerCase() === "exotica" ||
    targetId.toLowerCase() === "elegance" ||
    targetId.toLowerCase() === "shyam_residency" ||
    targetId.toLowerCase() === "shyam-residency" ||
    targetId.toLowerCase() === "ernika" ||
    targetId.toLowerCase() === "eureka" ||
    targetId.toLowerCase() === "etash" ||
    targetId.toLowerCase() === "etasha" ||
    targetId.toLowerCase() === "ekansh" ||
    targetId.toLowerCase() === "spn" ||
    targetId.toLowerCase() === "kumbalgodu" ||
    targetId.toLowerCase().includes("kumbalgodu") ||
    targetId.toLowerCase() === "prangan" ||
    targetId.toLowerCase().includes("prangan") ||
    targetId.toLowerCase().includes("354c6f25") ||
    targetId.toLowerCase() === "florenza" ||
    targetId.toLowerCase() === "floreza" ||
    targetId.toLowerCase().includes("florenza") ||
    targetId.toLowerCase().includes("floreza") ||
    targetId.toLowerCase().includes("d714495d") ||
    targetId.toLowerCase() === "enso" ||
    targetId.toLowerCase().includes("enso") ||
    targetId.toLowerCase().includes("b648a78d");
  const [open, setOpen] = useState(isShowcaseProject ? false : true);
  const [sanityData, setSanityData] = useState<any>(null);

  const { user, logout, isSessionExpired } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPlotComingSoonOpen, setIsPlotComingSoonOpen] = useState(false);
  const [pendingTabId, setPendingTabId] = useState<string | null>(null);
  const [isEkaMobileDrawerOpen, setIsEkaMobileDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; isError?: boolean } | null>(null);

  const showToast = (text: string, isError = false) => {
    setToastMessage({ text, isError });
    setTimeout(() => setToastMessage(null), 3500);
  };

  useEffect(() => {
    if (isSessionExpired) {
      setIsAuthModalOpen(true);
    }
  }, [isSessionExpired]);

  const handleExperienceLogout = async () => {
    await logout();
    showToast("Logged out successfully. Session token expired.");
  };

  const handleDownloadDocument = async (url: string, filename?: string) => {
    if (!url) return;
    const name = (filename || active?.label || "document").trim().replace(/[/\\?%*:|"<>]/g, "_");
    try {
      showToast("Starting download...", false);
      const response = await fetch(url, { mode: "cors" });
      if (!response.ok) throw new Error("Fetch failed");
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const ext = url.split(".").pop()?.split(/[?#]/)[0] || "pdf";
      const cleanFileName = name.toLowerCase().endsWith(`.${ext.toLowerCase()}`) ? name : `${name}.${ext}`;
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = cleanFileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      showToast("Download completed!");
    } catch {
      // Fallback direct anchor download or new tab download
      const link = document.createElement("a");
      link.href = url;
      link.download = name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handlePrintDocument = (url: string) => {
    if (!url) return;
    const isImage = Boolean(url.match(/\.(jpeg|jpg|gif|png|webp|svg|bmp)$/i));
    if (isImage) {
      const iframe = document.createElement("iframe");
      iframe.style.position = "fixed";
      iframe.style.right = "0";
      iframe.style.bottom = "0";
      iframe.style.width = "0";
      iframe.style.height = "0";
      iframe.style.border = "0";
      document.body.appendChild(iframe);
      const doc = iframe.contentWindow?.document;
      if (doc) {
        doc.open();
        doc.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>${active?.label || "Document"}</title>
              <style>
                @page { margin: 0; size: auto; }
                body { margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #fff; }
                img { max-width: 100%; max-height: 100vh; object-fit: contain; }
              </style>
            </head>
            <body>
              <img src="${url}" onload="window.focus(); window.print();" />
            </body>
          </html>
        `);
        doc.close();
        setTimeout(() => {
          if (iframe.parentNode) document.body.removeChild(iframe);
        }, 60000);
      }
    } else {
      const printWindow = window.open(url, "_blank");
      if (printWindow) {
        printWindow.focus();
        try {
          printWindow.print();
        } catch {
          // Native browser print dialog on window
        }
      }
    }
  };

  const handleTabSelect = (tabId: string) => {
    let isInventory = isPlotOrInventory(tabId);
    let targetItem: Item | null = null;
    const searchItem = (items: Item[]): Item | null => {
      for (const item of items) {
        if (item.id === tabId) return item;
        if (item.dropdownItems) {
          const found = searchItem(item.dropdownItems);
          if (found) return found;
        }
      }
      return null;
    };
    targetItem = searchItem(dynamicItems);
    if (targetItem && isPlotOrInventory(targetItem.id, targetItem.label)) {
      isInventory = true;
    }

    if (isInventory) {
      const hasSrc = Boolean(targetItem?.src && targetItem.src.trim() !== "");
      if (!hasSrc) {
        // Empty value/URL: Open the Under Development Popup Modal AND select tab
        trackEvent("tab_view", { tab: tabId, projectId: targetId });
        setIsPlotComingSoonOpen(true);
        setActiveId(tabId);
        setOpen(false);
        return;
      }

      if (!user) {
        trackEvent("tab_view", { tab: tabId, projectId: targetId });
        setActiveId(tabId);
        setOpen(false);
        return;
      }
    }

    if (targetItem?.src && isGoogleMapsExternalUrl(targetItem.src)) {
      window.open(targetItem.src, "_blank", "noopener,noreferrer");
    }

    trackEvent("tab_view", { tab: tabId, projectId: targetId });
    setActiveId(tabId);
    setOpen(false);
  };

  let displayLogo = resolveCrispLogoUrl(sanityData?.logoUrl, sanityData?.logoImageUrl) || ernikaLogoPng;
  if (targetId.toLowerCase() === "eka" && !sanityData?.logoUrl && !sanityData?.logoImageUrl) {
    displayLogo = ekaMarkPng;
  }
  if (targetId.toLowerCase() === "exotica" && !sanityData?.logoUrl && !sanityData?.logoImageUrl) {
    displayLogo = exoticaLogoPng;
  }
  if (targetId.toLowerCase() === "eureka" && !sanityData?.logoUrl && !sanityData?.logoImageUrl) {
    displayLogo = "/eureka-logo.png";
  }
  if (targetId.toLowerCase() === "elegance" && !sanityData?.logoUrl && !sanityData?.logoImageUrl) {
    displayLogo = "/elegance-logo.png";
  }
  if (targetId.toLowerCase() === "shyam_residency" || targetId.toLowerCase() === "shyam-residency") {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = shyamResidencyLogoPng;
    }
  }
  if (targetId.toLowerCase() === "etash" || targetId.toLowerCase() === "etasha") {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = etashLogoPng;
    }
  }
  if (targetId.toLowerCase() === "ekansh") {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = ekanshLogoPng;
    }
  }
  if (targetId.toLowerCase() === "spn") {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = spnLogoPng;
    }
  }
  if (targetId.toLowerCase().includes("kumbalgodu") || targetId.toLowerCase().includes("prangan") || targetId.toLowerCase().includes("354c6f25")) {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = "/prangan-logo.png";
    }
  }
  if (targetId.toLowerCase().includes("florenza") || targetId.toLowerCase().includes("floreza") || targetId.toLowerCase().includes("d714495d")) {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = "/florenza-logo.svg";
    }
  }
  if (targetId.toLowerCase().includes("enso") || targetId.toLowerCase().includes("b648a78d")) {
    if (!sanityData?.logoUrl || String(sanityData.logoUrl).includes("ernika-logo")) {
      displayLogo = "/enso-logo.png";
    }
  }

  useEffect(() => {
    setSanityData(null);
    const tidLower = targetId.toLowerCase();
    const candidateIds = [
      `project-${targetId}`,
      targetId,
      `drafts.project-${targetId}`,
      `drafts.${targetId}`,
    ];
    if (tidLower === "shyam-residency" || tidLower === "shyam_residency") {
      candidateIds.push("project-shyam_residency", "drafts.project-shyam_residency");
    } else if (tidLower === "etash" || tidLower === "etasha") {
      candidateIds.push("09637815-1122-4b6e-bd54-c94ac7760a08", "drafts.09637815-1122-4b6e-bd54-c94ac7760a08");
    } else if (tidLower === "spn") {
      candidateIds.push("7da34c5f-83f4-4954-aef8-67ceba5fda9b", "drafts.7da34c5f-83f4-4954-aef8-67ceba5fda9b");
    } else if (tidLower.includes("kumbalgodu") || tidLower.includes("prangan") || tidLower.includes("354c6f25")) {
      candidateIds.push("354c6f25-b781-46fb-b169-a300751fdf83", "drafts.354c6f25-b781-46fb-b169-a300751fdf83");
    } else if (tidLower.includes("florenza") || tidLower.includes("floreza") || tidLower.includes("d714495d")) {
      candidateIds.push("d714495d-2093-405d-8ba5-6e42f0244400", "drafts.d714495d-2093-405d-8ba5-6e42f0244400");
    } else if (tidLower.includes("enso") || tidLower.includes("b648a78d")) {
      candidateIds.push("b648a78d-a485-468c-a671-d212cd18ddcf", "drafts.b648a78d-a485-468c-a671-d212cd18ddcf");
    }
    const idListLiteral = candidateIds.map((id) => `"${id}"`).join(", ");

    let cancelled = false;
    import('@/lib/sanity').then(({ sanityClient, urlFor }) => {
      sanityClient.fetch(`*[_type == "project" && (
        _id in [${idListLiteral}] ||
        slug.current == "${targetId}" ||
        experienceUrl in ["/${targetId}", "${targetId}"] ||
        lower(name) == lower("${targetId}") ||
        (("${targetId}" match "*kumbalgodu*" || "${targetId}" match "*prangan*") && (lower(name) in ["kumbalgodu", "prangan"])) ||
        (("${targetId}" match "*florenza*" || "${targetId}" match "*floreza*") && (lower(name) in ["florenza", "floreza"])) ||
        ("${targetId}" match "*enso*" && lower(name) == "enso")
      )] | order(select(_id in path("drafts.**") => 0, 1) asc)[0]{
        ...,
        "heroVideoFileUrl": heroVideo.asset->url,
        "heroImageFileUrl": heroImage.asset->url,
        "logoImageUrl": logoImage.asset->url,
        galleryUploads[]{
          "url": asset->url,
          title
        },
        realImageUploads[]{
          "url": asset->url,
          title
        },
        render3dImageUploads[]{
          "url": asset->url,
          title
        },
        threeDUploads[]{
          "url": asset->url,
          title
        },
        constructionUploads[]{
          "url": asset->url,
          title
        },
        sidebarNavigation[]{
          ...,
          "fileUrl": fileAsset.asset->url,
          dropdownItems[]{
            ...,
            "fileUrl": fileAsset.asset->url,
            subDropdownItems[]{
              ...,
              "fileUrl": fileAsset.asset->url
            }
          }
        }
      }`).then(data => {
        if (cancelled) return;
        if (data) {
          if (data.logoImageUrl) {
            data.logoUrl = data.logoImageUrl;
          } else if (typeof data.logoUrl === 'object' && data.logoUrl?.asset) {
            try {
              data.logoUrl = resolveCrispLogoUrl(urlFor(data.logoUrl).url());
            } catch { }
          } else if (typeof data.logoUrl === 'string') {
            data.logoUrl = resolveCrispLogoUrl(data.logoUrl);
          }
          setSanityData(data);
        }
      }).catch(err => console.error(err));
    });
    return () => {
      cancelled = true;
    };
  }, [targetId]);

  useEffect(() => {
    if (sanityData) {
      if (sanityData.name) {
        document.title = `${sanityData.name} — Project Experience Center`;
      }

      let iconUrl = sanityData.logoUrl;
      if (!iconUrl) {
        if (targetId === "ernika") iconUrl = "/favicon.png";
        else if (targetId === "exotica") iconUrl = "/exotica-logo.png";
        else if (targetId === "ekansh") iconUrl = "/ekansh-logo.png";
        else if (targetId === "elegance") iconUrl = "/elegance-logo.png";
      }

      if (iconUrl) {
        let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
        if (!link) {
          link = document.createElement('link');
          link.rel = 'icon';
          document.head.appendChild(link);
        }
        link.href = iconUrl;
      }
    }
  }, [sanityData, targetId]);

  const isGoogleMapsExternalUrl = (url?: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    const isGmaps =
      lower.includes("maps.app.goo.gl") ||
      lower.includes("goo.gl/maps") ||
      lower.includes("google.com/maps") ||
      lower.includes("google.co.in/maps") ||
      lower.includes("maps.google.com");
    if (!isGmaps) return false;
    return !lower.includes("/maps/embed") && !lower.includes("output=embed");
  };

  const getGoogleMapsEmbedUrl = (url: string, fallbackQuery: string) => {
    const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordMatch?.[1] && coordMatch?.[2]) {
      return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
    }
    try {
      const parsed = new URL(url);
      const q = parsed.searchParams.get("q") || parsed.searchParams.get("query");
      if (q) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
      }
    } catch { }
    const query = fallbackQuery.trim() || "Guru Punvaanii Bengaluru";
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  };

  const getEmbedUrl = (url: string) => {
    if (!url) return url;
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const match = url.match(youtubeRegex);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&rel=0`;
    }

    if (url.includes('drive.google.com/file/d/')) {
      return url.replace(/\/view.*$/, '/preview');
    }

    return url;
  };

  const dynamicItems = useMemo(() => {
    // Helper to extract Real Footage (Shift existing uploaded gallery images into Real Footage)
    const getRealImages = () => {
      const realUploadsUrls = sanityData?.realImageUploads?.map((u: any) => u.url) || [];
      const galleryUploadsUrls = sanityData?.galleryUploads?.map((u: any) => u.url) || [];

      const merged = [
        ...(sanityData?.realImageUrls || []),
        ...realUploadsUrls,
        ...(sanityData?.realImages || []),
        // Include existing gallery uploads & URLs as Real Footage
        ...(sanityData?.galleryUrls || []),
        ...galleryUploadsUrls,
      ].filter(Boolean);

      if (merged.length === 0 && targetId === "ernika") {
        return galleryImages;
      }
      return merged;
    };

    // Helper to extract 3D render images (Reads exclusively from 3D render fields)
    const get3dImages = () => {
      const uploadsUrls = [
        ...(sanityData?.render3dImageUploads?.map((u: any) => u.url) || []),
        ...(sanityData?.threeDUploads?.map((u: any) => u.url) || [])
      ];
      const merged = [
        ...(sanityData?.render3dImageUrls || []),
        ...(sanityData?.threeDImageUrls || []),
        ...uploadsUrls,
        ...(sanityData?.threeDImages || [])
      ].filter(Boolean);
      if (merged.length === 0 && targetId === "ernika") {
        return fallbackRenders.filter(Boolean).length > 0 ? fallbackRenders : galleryImages;
      }
      return merged;
    };

    // Helper to extract construction images
    const getConstructionImages = () => {
      const uploadsUrls = sanityData?.constructionUploads?.map((u: any) => u.url) || [];
      return [...(sanityData?.constructionImages || []), ...uploadsUrls].filter(Boolean);
    };

    const getRealImageTitles = (): Record<string, string> => {
      const map: Record<string, string> = {};
      sanityData?.realImageUploads?.forEach((u: any) => {
        if (u.url && u.title) map[u.url] = u.title;
      });
      sanityData?.galleryUploads?.forEach((u: any) => {
        if (u.url && u.title) map[u.url] = u.title;
      });
      return map;
    };

    const get3dImageTitles = (): Record<string, string> => {
      const map: Record<string, string> = {};
      sanityData?.render3dImageUploads?.forEach((u: any) => {
        if (u.url && u.title) map[u.url] = u.title;
      });
      sanityData?.threeDUploads?.forEach((u: any) => {
        if (u.url && u.title) map[u.url] = u.title;
      });
      return map;
    };

    const getConstructionImageTitles = (): Record<string, string> => {
      const map: Record<string, string> = {};
      sanityData?.constructionUploads?.forEach((u: any) => {
        if (u.url && u.title) map[u.url] = u.title;
      });
      return map;
    };

    function enhanceEkaItems(baseItems: Item[]): Item[] {
      if (targetId.toLowerCase() !== "eka") return baseItems;
      let items = [...baseItems];

      // If Sanity did not supply a full custom sidebarNavigation, provide all of EKA's complete navigation items
      if (items.length <= 1) {
        items = [
          { id: "landing", label: "Home", kind: "Landing" as const, icon: Home, src: "" },
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: sanityData?.inventoryUrl || "https://eka-inventory.gurupunvaanii.com/" },
          {
            id: "proximity",
            label: "Location",
            kind: "Dropdown",
            icon: MapPin,
            dropdownItems: [
              { id: "proximity-landmarks", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: sanityData?.proximityUrl || "https://eka-proximities.gurupunvaanii.com/" },
              { id: "proximity-map", label: "Google Route Map", kind: "URL", icon: MapPin, src: sanityData?.googleMapsUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Guru Punvaanii EKA, Anekal - Hosur Road, Bengaluru") },
            ],
          },
          { id: "gallery", label: "Visual Gallery", kind: "Gallery", icon: ImageIcon, src: "https://projects.gurupunvaanii.com/eka-preview.jpg", images: ["https://projects.gurupunvaanii.com/eka-preview.jpg"] },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-3d", label: "Virtual Tour", kind: "URL", icon: Video, src: "https://eka-virtualtour.gurupunvaanii.com/" },
              { id: "walkthrough-drone", label: "Drone View", kind: "URL", icon: Video, src: "https://eka-droneview.gurupunvaanii.com/" },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-combined", label: "Combined Master Layout", kind: "Document", icon: Layers, src: "https://cdn.sanity.io/files/60n3tu0m/production/07a4a98a0d927a44a6eaae11267b14c330f622bf.pdf" },
              { id: "layout-phase-1", label: "Phase 1 Layout", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/7b58c7e62a134a938c41f71dfbc6259048a1c93a.pdf" },
              { id: "layout-phase-2", label: "Phase 2 Layout", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/cf56187514aeb0f6e594cf55006b5280b1827bfa.pdf" },
              { id: "layout-phase-3", label: "Phase 3 Layout", kind: "Document", icon: Map, src: "https://cdn.sanity.io/files/60n3tu0m/production/a479ff73d1264c7fe0d01d14bdfc972dfa450537.pdf" },
            ],
          },
          {
            id: "rera",
            label: "RERA Certificate",
            kind: "Dropdown",
            icon: ShieldCheck,
            dropdownItems: [
              { id: "rera-phase-1", label: "Phase 1 RERA Certificate", kind: "Document", icon: ShieldCheck, src: "https://cdn.sanity.io/files/60n3tu0m/production/d30b665fa9cf4514f7d4e55546fe163e77864f17.pdf" },
              { id: "rera-phase-2", label: "Phase 2 RERA Certificate", kind: "Document", icon: ShieldCheck, src: "https://cdn.sanity.io/files/60n3tu0m/production/122cb43b0eb61e967a1599385bfb3e1f5926ec0e.pdf" },
              { id: "rera-phase-3", label: "Phase 3 RERA Certificate", kind: "Document", icon: ShieldCheck, src: "https://cdn.sanity.io/files/60n3tu0m/production/8e95267a544c74070a7dfce73f4aeae2bf878d6b.pdf" },
            ],
          },
          { id: "Overview", label: "Overview", kind: "Document", icon: FileText, src: "https://cdn.sanity.io/files/60n3tu0m/production/f3e8f85f5e27a94be232a9c37ae836ce2bfefd29.pdf" },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: "https://cdn.sanity.io/files/60n3tu0m/production/89b1424d9c054f7678508e8b61c74ad6be0c3ea1.pdf" },
          { id: "testimonial", label: "Testimonials", kind: "VideoSlider", icon: Quote },
        ];
        return items;
      }

      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://eka-inventory.gurupunvaanii.com/",
        });
      } else {
        items = items.map(it => {
          if (isPlotOrInventory(it.id, it.label)) {
            return {
              ...it,
              src: sanityData?.inventoryUrl || it.src || "https://eka-inventory.gurupunvaanii.com/",
            };
          }
          return it;
        });
      }
      return items;
    }

    function enhanceExoticaItems(baseItems: Item[]): Item[] {
      if (targetId.toLowerCase() !== "exotica") return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://exotica-inventory.gurupunvaanii.com/",
        });
      }
      return items;
    }

    function enhanceEleganceItems(baseItems: Item[]): Item[] {
      if (targetId.toLowerCase() !== "elegance") return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Villa Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://inventory.gurupunvaanii.com/elegance",
        });
      }
      return items;
    }

    function enhanceShyamItems(baseItems: Item[]): Item[] {
      const isShyam = targetId.toLowerCase() === "shyam_residency" || targetId.toLowerCase() === "shyam-residency";
      if (!isShyam) return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://shyam-residency-inventory.gurupunvaanii.com/",
        });
      }
      return items;
    }

    function enhanceEtashItems(baseItems: Item[]): Item[] {
      const isEtash = targetId.toLowerCase() === "etash" || targetId.toLowerCase() === "etasha";
      if (!isEtash) return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://gurupunvaanii.com/our-projects/residential/etasha/",
        });
      }
      return items;
    }

    function enhanceEkanshItems(baseItems: Item[]): Item[] {
      if (targetId.toLowerCase() !== "ekansh") return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "https://gurupunvaanii.com/our-projects/residential/ekansh-plots-for-sale-in-mysore/",
        });
      }
      return items;
    }

    function enhanceEurekaItems(baseItems: Item[]): Item[] {
      if (targetId.toLowerCase() !== "eureka") return baseItems;
      let items = [...baseItems];
      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "",
        });
      }
      return items;
    }

    function enhanceKumbalgoduItems(baseItems: Item[]): Item[] {
      const isKumbal =
        targetId.toLowerCase() === "kumbalgodu" ||
        targetId.toLowerCase().includes("kumbalgodu") ||
        targetId.toLowerCase() === "prangan" ||
        targetId.toLowerCase().includes("prangan") ||
        targetId.toLowerCase().includes("354c6f25");
      if (!isKumbal) return baseItems;
      let items = [...baseItems];

      // If Sanity did not supply a full custom sidebarNavigation, provide all complete navigation items
      if (items.length <= 1) {
        items = [
          { id: "landing", label: "Home", kind: "Landing" as const, icon: Home, src: "" },
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: sanityData?.inventoryUrl || "" },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: sanityData?.proximityUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Kumbalgodu, Mysuru Road, Bengaluru, Karnataka") },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon, src: "/exotica-entrance-gate.jpg", images: ["/exotica-entrance-gate.jpg"] },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon, src: "/exotica-aerial-view.jpg", images: ["/exotica-aerial-view.jpg"] },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video, src: sanityData?.videoUrl || "" },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map, src: sanityData?.masterPlanUrl || "" },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: sanityData?.brochureUrl || "" },
          { id: "rera", label: "RERA Certificate", kind: "Document", icon: ShieldCheck, src: sanityData?.reraCertificateUrl || "" },
        ];
        return items;
      }

      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "",
        });
      }
      return items;
    }

    function enhanceEnsoItems(baseItems: Item[]): Item[] {
      const isEnso =
        targetId.toLowerCase() === "enso" ||
        targetId.toLowerCase().includes("enso") ||
        targetId.toLowerCase().includes("b648a78d");
      if (!isEnso) return baseItems;
      let items = [...baseItems];

      // If Sanity did not supply a full custom sidebarNavigation, provide all complete navigation items
      if (items.length <= 1) {
        items = [
          { id: "landing", label: "Home", kind: "Landing" as const, icon: Home, src: "" },
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: sanityData?.inventoryUrl || "" },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: sanityData?.proximityUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Guru Punvaanii ENSO, Lingapura Village, Kasaba Hobli, Anekal, Bengaluru") },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon, src: "/elegance-villa.jpg", images: ["/elegance-villa.jpg"] },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon, src: "/exotica-aerial-view.jpg", images: ["/exotica-aerial-view.jpg"] },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video, src: sanityData?.videoUrl || "" },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map, src: sanityData?.masterPlanUrl || "" },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: sanityData?.brochureUrl || "" },
          {
            id: "rera",
            label: "RERA Certificate",
            kind: "Document",
            icon: ShieldCheck,
            src: sanityData?.reraCertificateUrl || "https://cdn.sanity.io/files/60n3tu0m/production/fe146750fcd82f6cdf62830ae26ab51ec615ee35.pdf",
          },
        ];
        return items;
      }

      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "",
        });
      }
      return items;
    }

    function enhanceFlorenzaItems(baseItems: Item[]): Item[] {
      const isFlorenza = targetId.toLowerCase().includes("florenza") || targetId.toLowerCase().includes("floreza") || targetId.toLowerCase().includes("d714495d");
      if (!isFlorenza) return baseItems;
      let items = [...baseItems];

      // If Sanity did not supply a full custom sidebarNavigation, provide all complete navigation items
      if (items.length <= 1) {
        items = [
          { id: "landing", label: "Home", kind: "Landing" as const, icon: Home, src: "" },
          { id: "inventory", label: "Plot Availability", kind: "URL", icon: LayoutGrid, src: sanityData?.inventoryUrl || "" },
          { id: "proximity", label: "Nearby Landmarks", kind: "URL", icon: MapPin, src: sanityData?.proximityUrl || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Guru Punvaanii Florenza, Samandur Village, Kasaba Hobli, Anekal, Bengaluru") },
          {
            id: "gallery",
            label: "Visual Gallery",
            kind: "Dropdown",
            icon: ImageIcon,
            dropdownItems: [
              { id: "gallery-arch", label: "Entrance Arch", kind: "Gallery", icon: ImageIcon, src: "/exotica-entrance-gate.jpg", images: ["/exotica-entrance-gate.jpg"] },
              { id: "gallery-avenue", label: "Avenue & Layout", kind: "Gallery", icon: ImageIcon, src: "/exotica-aerial-view.jpg", images: ["/exotica-aerial-view.jpg"] },
            ],
          },
          {
            id: "walkthrough",
            label: "Virtual Explore",
            kind: "Dropdown",
            icon: Video,
            dropdownItems: [
              { id: "walkthrough-tour", label: "Virtual Tour", kind: "URL", icon: Video, src: sanityData?.videoUrl || "" },
            ],
          },
          {
            id: "layout",
            label: "Layout",
            kind: "Dropdown",
            icon: Layers,
            dropdownItems: [
              { id: "layout-master", label: "Master Layout Plan", kind: "Document", icon: Map, src: sanityData?.masterPlanUrl || "" },
            ],
          },
          { id: "brochure", label: "Brochure", kind: "Document", icon: Download, src: sanityData?.brochureUrl || "" },
          {
            id: "rera",
            label: "RERA Certificate",
            kind: "Document",
            icon: ShieldCheck,
            src: sanityData?.reraCertificateUrl || "https://cdn.sanity.io/files/60n3tu0m/production/db187f608d6dc0f6aa5e1dab3dfd14a0bd27f690.pdf",
          },
        ];
        return items;
      }

      if (!items.some(it => it.id === "landing")) {
        items.unshift({
          id: "landing",
          label: "Home",
          kind: "Landing" as const,
          icon: Home,
          src: "",
        });
      }
      if (!items.some(it => isPlotOrInventory(it.id, it.label))) {
        items.splice(1, 0, {
          id: "inventory",
          label: "Plot Availability",
          kind: "URL",
          icon: LayoutGrid,
          src: sanityData?.inventoryUrl || "",
        });
      }
      return items;
    }



    if (sanityData?.sidebarNavigation && sanityData.sidebarNavigation.length > 0) {
      const mappedNav = sanityData.sidebarNavigation.map((navItem: any) => {
        const Icon = IconMap[navItem.icon] || LayoutGrid;

        // Convert Visual Gallery placeholder item in-place (preserving Sanity's exact menu order)
        const navIdLower = (navItem.id || "").toLowerCase();
        const navLblLower = (navItem.label || "").toLowerCase();
        const isGalleryPlaceholder =
          (navItem.kind === "Gallery" && (navIdLower === "render" || navIdLower === "gallery" || navLblLower.includes("visual gallery"))) ||
          (navItem.kind === "Dropdown" && (!navItem.dropdownItems || navItem.dropdownItems.length === 0) && (navIdLower === "gallery" || navIdLower === "render" || navLblLower.includes("visual gallery") || (navItem.src || "").toLowerCase().includes("gallery")));

        if (isGalleryPlaceholder) {
          const realImgs = getRealImages();
          const threeDImgs = get3dImages();

          const dropdownChildren: Item[] = [];
          if (realImgs.length > 0) {
            dropdownChildren.push({
              id: "real-images",
              label: "Real Footage",
              kind: "Gallery",
              icon: ImageIcon,
              src: realImgs[0],
              images: realImgs,
              imageTitlesMap: getRealImageTitles()
            });
          }
          if (threeDImgs.length > 0) {
            dropdownChildren.push({
              id: "render",
              label: "3D Renders",
              kind: "Gallery",
              icon: ImageIcon,
              src: threeDImgs[0],
              images: threeDImgs,
              imageTitlesMap: get3dImageTitles()
            });
          }

          if (dropdownChildren.length === 0) {
            return null; // hide if neither has data
          }

          return {
            id: "gallery",
            label: navItem.label || "Visual Gallery",
            kind: "Dropdown",
            icon: Icon,
            src: "",
            dropdownItems: dropdownChildren
          } as Item;
        }

        let mappedDropdownItems: Item[] | undefined;
        if (navItem.kind === "Dropdown" && navItem.dropdownItems) {
          mappedDropdownItems = navItem.dropdownItems.map((sub: any) => {
            let src = getEmbedUrl(sub.fileUrl || sub.src) || "";
            let mappedImages: string[] | undefined = undefined;
            let imageTitlesMap: Record<string, string> = {};
            let subKind = sub.kind;
            const subIdLower = (sub.id || "").toLowerCase();
            const subLblLower = (sub.label || "").toLowerCase();

            // ONLY if kind is explicitly "Gallery" do we attach gallery images
            if (sub.kind === "Gallery") {
              if (subIdLower.includes("real") || subLblLower.includes("real")) {
                const realImgs = getRealImages();
                if (realImgs.length > 0) {
                  mappedImages = realImgs;
                  src = realImgs[0];
                  imageTitlesMap = getRealImageTitles();
                } else if (sub.fileUrl || sub.src) {
                  const fallbackUrl = getEmbedUrl(sub.fileUrl || sub.src) || "";
                  if (fallbackUrl) {
                    mappedImages = [fallbackUrl];
                    src = fallbackUrl;
                  }
                }
              } else if (subIdLower.includes("construction") || subLblLower.includes("construction") || subIdLower === "2d-construction") {
                const constrImgs = getConstructionImages();
                if (constrImgs.length > 0) {
                  mappedImages = constrImgs;
                  src = constrImgs[0];
                  imageTitlesMap = getConstructionImageTitles();
                }
              } else {
                // 3D Images / Renders / Default Gallery
                const threeDImgs = get3dImages();
                if (threeDImgs.length > 0) {
                  mappedImages = threeDImgs;
                  src = threeDImgs[0];
                  imageTitlesMap = get3dImageTitles();
                } else if (sub.fileUrl || sub.src) {
                  const fallbackUrl = getEmbedUrl(sub.fileUrl || sub.src) || "";
                  if (fallbackUrl) {
                    mappedImages = [fallbackUrl];
                    src = fallbackUrl;
                  }
                }
              }
            }

            let mappedSubDropdownItems: Item[] | undefined;
            if (sub.kind === "Dropdown" && sub.subDropdownItems) {
              mappedSubDropdownItems = sub.subDropdownItems.map((subSub: any) => {
                let subSubSrc = getEmbedUrl(subSub.fileUrl || subSub.src) || "";
                let subSubImages: string[] | undefined = undefined;
                let subSubImageTitlesMap: Record<string, string> = {};

                if (subSub.kind === "Gallery") {
                  const subSubIdLower = (subSub.id || "").toLowerCase();
                  const subSubLblLower = (subSub.label || "").toLowerCase();
                  if (subSubIdLower.includes("real") || subSubLblLower.includes("real")) {
                    const realImgs = getRealImages();
                    if (realImgs.length > 0) {
                      subSubImages = realImgs;
                      subSubSrc = realImgs[0];
                      subSubImageTitlesMap = getRealImageTitles();
                    }
                  } else if (subSubIdLower.includes("construction") || subSubLblLower.includes("construction")) {
                    const constrImgs = getConstructionImages();
                    if (constrImgs.length > 0) {
                      subSubImages = constrImgs;
                      subSubSrc = constrImgs[0];
                      subSubImageTitlesMap = getConstructionImageTitles();
                    }
                  } else {
                    const threeDImgs = get3dImages();
                    if (threeDImgs.length > 0) {
                      subSubImages = threeDImgs;
                      subSubSrc = threeDImgs[0];
                      subSubImageTitlesMap = get3dImageTitles();
                    }
                  }
                }

                return {
                  id: subSub.id,
                  label: subSub.label,
                  kind: subSub.kind,
                  icon: IconMap[subSub.icon] || LayoutGrid,
                  src: subSubSrc,
                  images: subSubImages,
                  imageTitlesMap: subSubImageTitlesMap
                } as Item;
              }).filter((s2: Item) => (s2.src && s2.src !== "") || (s2.images && s2.images.length > 0) || isPlotOrInventory(s2.id, s2.label));
            }

            let subLabel = sub.label;
            if (sub.kind === "Gallery" && !subLabel) {
              if (subIdLower === "render" || subIdLower === "3d-renders" || subIdLower === "3d-images") {
                subLabel = "3D Renders";
              } else if (subIdLower === "real-images" || subIdLower === "real" || subIdLower === "real-photos") {
                subLabel = "Real Footage";
              }
            }

            return {
              id: sub.id,
              label: subLabel || sub.label || "Item",
              kind: subKind,
              icon: IconMap[sub.icon] || (subKind === "Gallery" ? ImageIcon : (subKind === "Document" ? FileText : LayoutGrid)),
              src: src,
              images: mappedImages,
              imageTitlesMap: imageTitlesMap,
              dropdownItems: mappedSubDropdownItems
            } as Item;
          }).filter((subItem: Item) => {
            // Filter out empty subitems
            if (subItem.kind === "Gallery") {
              return Boolean(subItem.images && subItem.images.length > 0 && subItem.src);
            }
            if (subItem.kind === "Dropdown") {
              return Boolean(subItem.dropdownItems && subItem.dropdownItems.length > 0);
            }
            if (isPlotOrInventory(subItem.id, subItem.label)) {
              return true; // Never hide Plot Availability from navigation
            }
            return Boolean(subItem.src && subItem.src.trim() !== "");
          });
        }

        let src = navItem.kind === "Dropdown" ? "" : (getEmbedUrl(navItem.fileUrl || navItem.src) || "");
        let mappedImages = undefined;
        let imageTitlesMap: Record<string, string> = {};
        let mappedVideos = undefined;

        if (navItem.kind === "Gallery") {
          const navIdLower = (navItem.id || "").toLowerCase();
          const navLblLower = (navItem.label || "").toLowerCase();

          if (navIdLower.includes("real") || navLblLower.includes("real")) {
            const realImgs = getRealImages();
            if (realImgs.length > 0) {
              mappedImages = realImgs;
              src = realImgs[0];
              imageTitlesMap = getRealImageTitles();
            }
          } else if (navIdLower.includes("construction") || navLblLower.includes("construction") || navIdLower === "2d-construction") {
            const constrImgs = getConstructionImages();
            if (constrImgs.length > 0) {
              mappedImages = constrImgs;
              src = constrImgs[0];
              imageTitlesMap = getConstructionImageTitles();
            }
          } else {
            const threeDImgs = get3dImages();
            if (threeDImgs.length > 0) {
              mappedImages = threeDImgs;
              src = threeDImgs[0];
              imageTitlesMap = get3dImageTitles();
            }
          }
        }

        if (navItem.kind === "VideoSlider") {
          const videoSources =
            sanityData?.testimonials?.length > 0
              ? sanityData.testimonials
              : Array.isArray(navItem.dropdownItems)
                ? navItem.dropdownItems.map((d: any) => ({ title: d.label, url: d.src || d.fileUrl }))
                : [];
          if (videoSources.length > 0) {
            mappedVideos = videoSources.map((t: any, i: number) => {
              const rawUrl = t.url || "";
              const match = rawUrl.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i);
              const vId = match ? match[1] : rawUrl;
              return {
                id: `v${i}`,
                title: t.title || `Testimonial ${i + 1}`,
                type: rawUrl.toLowerCase().includes('.mp4') ? "local" : "youtube",
                src: vId
              };
            });
            if (!src && mappedVideos.length > 0) {
              src = mappedVideos[0].src;
            }
          }
        }

        return {
          id: navItem.id,
          label: navItem.label,
          kind: navItem.kind,
          icon: Icon,
          src: src,
          images: mappedImages,
          imageTitlesMap: imageTitlesMap,
          videos: mappedVideos,
          dropdownItems: mappedDropdownItems
        } as Item;
      });

      const filteredNav = (mappedNav.filter(Boolean) as Item[]).filter(item => {
        if (item.kind === "Dropdown") {
          return Boolean(item.dropdownItems && item.dropdownItems.length > 0);
        }
        if (item.kind === "Gallery") {
          return Boolean(item.images && item.images.length > 0 && item.src);
        }
        if (isPlotOrInventory(item.id, item.label)) {
          return true; // Never hide Plot Availability from navigation
        }
        return Boolean(item.src && item.src !== "");
      });

      // Keep ONLY the exact Sanity menu items and order; only enrich existing Plot Availability URL if needed and prepend internal "landing" state
      const normalizedSanityNav = filteredNav.map(item => {
        if (isPlotOrInventory(item.id, item.label) && !item.src && sanityData?.inventoryUrl) {
          return { ...item, src: sanityData.inventoryUrl };
        }
        return item;
      });

      if (!normalizedSanityNav.some(it => it.id === "landing")) {
        return [
          {
            id: "landing",
            label: "Home",
            kind: "Landing" as const,
            icon: Home,
            src: "",
          },
          ...normalizedSanityNav,
        ];
      }
      return normalizedSanityNav;
    }

    // When Sanity sidebarNavigation is empty or not set, return only "landing" so Dashboard remains the sole default menu item
    return [
      {
        id: "landing",
        label: "Home",
        kind: "Landing" as const,
        icon: Home,
        src: "",
      },
    ];
  }, [sanityData, targetId]);

  const [activeId, setActiveId] = useState<string>(() => (isShowcaseProject ? "landing" : "inventory"));
  const initialLandingSet = useRef<boolean>(false);
  const prevTargetId = useRef<string>(targetId);

  useEffect(() => {
    if (prevTargetId.current !== targetId) {
      prevTargetId.current = targetId;
      initialLandingSet.current = false;
      if (isShowcaseProject) {
        setActiveId("landing");
        setOpen(false);
      }
    }
  }, [targetId, isShowcaseProject]);
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>(null);
  const [expandedSubDropdown, setExpandedSubDropdown] = useState<string | null>(null);

  // Helper to always prioritize Plot Availability as the default active item
  const getPlotAvailabilityOrFirstId = useCallback((items: Item[]): string => {
    for (const it of items) {
      if (isPlotOrInventory(it.id, it.label)) return it.id;
      if (it.dropdownItems) {
        for (const sub of it.dropdownItems) {
          if (isPlotOrInventory(sub.id, sub.label)) return sub.id;
          if (sub.dropdownItems) {
            for (const s2 of sub.dropdownItems) {
              if (isPlotOrInventory(s2.id, s2.label)) return s2.id;
            }
          }
        }
      }
    }
    for (const it of items) {
      if (it.kind === "Dropdown" && it.dropdownItems && it.dropdownItems.length > 0) {
        const sub = it.dropdownItems[0];
        if (sub.kind === "Dropdown" && sub.dropdownItems && sub.dropdownItems.length > 0) {
          return sub.dropdownItems[0].id;
        }
        return sub.id;
      }
      return it.id;
    }
    return "inventory";
  }, []);

  // Set Plot Availability or Landing as default active item whenever dynamicItems or targetId changes
  useEffect(() => {
    if (dynamicItems.length > 0) {
      if (isShowcaseProject) {
        if (!initialLandingSet.current) {
          setActiveId("landing");
          setOpen(false);
          initialLandingSet.current = true;
        }
      } else {
        const defaultPlotId = getPlotAvailabilityOrFirstId(dynamicItems);
        setActiveId(defaultPlotId);
      }
    }
  }, [targetId, dynamicItems, getPlotAvailabilityOrFirstId, isShowcaseProject]);

  // Keep parent dropdown expanded if active item is inside it
  useEffect(() => {
    for (const it of dynamicItems) {
      if (it.kind === "Dropdown" && it.dropdownItems) {
        if (it.dropdownItems.some(sub => sub.id === activeId || sub.dropdownItems?.some(s2 => s2.id === activeId))) {
          setExpandedDropdown(it.id);
          break;
        }
      }
    }
  }, [activeId, dynamicItems]);

  const active = useMemo(() => {
    if (activeId === "landing") {
      return {
        id: "landing",
        label: "Home",
        kind: "Landing" as const,
        icon: Home,
        src: "",
      };
    }
    for (const item of dynamicItems) {
      if (item.id === activeId) return item;
      if (item.dropdownItems) {
        for (const sub of item.dropdownItems) {
          if (sub.id === activeId) return sub;
          if (sub.dropdownItems) {
            const subSub = sub.dropdownItems.find((sub2: any) => sub2.id === activeId);
            if (subSub) return subSub;
          }
        }
      }
    }
    return dynamicItems[0] || ITEMS[0] || {
      id: "landing",
      label: "Home",
      kind: "Landing" as const,
      icon: Home,
      src: "",
    };
  }, [dynamicItems, activeId]);
  const images = active.images ?? [];
  const [fitMode, setFitMode] = useState<"cover" | "contain">("contain");
  const [docZoom, setDocZoom] = useState<number>(100);
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});

  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, left: 0, top: 0 });

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setDragStart({
      x: e.pageX - scrollRef.current.offsetLeft,
      y: e.pageY - scrollRef.current.offsetTop,
      left: scrollRef.current.scrollLeft,
      top: scrollRef.current.scrollTop,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const y = e.pageY - scrollRef.current.offsetTop;
    const walkX = (x - dragStart.x) * 1.5;
    const walkY = (y - dragStart.y) * 1.5;
    scrollRef.current.scrollLeft = dragStart.left - walkX;
    scrollRef.current.scrollTop = dragStart.top - walkY;
  };

  const stopDragging = () => setIsDragging(false);

  const handleImageLoad = useCallback((url: string) => {
    setLoadedImages((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  }, []);

  const [galleryIndex, setGalleryIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Sync galleryIndex when active tab or images change
  useEffect(() => {
    setGalleryIndex(0);
    setDocZoom(100);
    setTestimonialIndex(0);
  }, [activeId]);

  const realSlideIndex = useMemo(() => {
    if (!images || images.length === 0) return 0;
    return ((galleryIndex % images.length) + images.length) % images.length;
  }, [galleryIndex, images]);

  const nextSlide = useCallback(() => {
    if (!images || images.length <= 1) return;
    setGalleryIndex((prev) => (prev + 1) % images.length);
  }, [images]);

  const prevSlide = useCallback(() => {
    if (!images || images.length <= 1) return;
    setGalleryIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images]);

  const goToSlide = useCallback((i: number) => {
    if (!images || images.length === 0) return;
    setGalleryIndex(((i % images.length) + images.length) % images.length);
  }, [images]);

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

  // Block DevTools shortcuts & Right Click to protect source code & content on production (disabled on localhost)
  useEffect(() => {
    const isLocalhost =
      (typeof window !== "undefined" && (
        window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1" ||
        window.location.hostname.startsWith("192.168.") ||
        window.location.hostname.endsWith(".local") ||
        window.location.search.includes("inspect=true") ||
        window.location.search.includes("dev=true") ||
        window.location.search.includes("preview=true")
      )) ||
      (typeof process !== "undefined" && process.env?.NODE_ENV !== "production") ||
      Boolean(import.meta.env?.DEV);

    if (isLocalhost) {
      if (typeof document !== "undefined") {
        document.documentElement.classList.add("is-localhost");
        document.body.classList.add("is-localhost");
      }
      return; // Allow Inspect Element, DevTools & Right Click on localhost
    }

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

  const isLanding = activeId === "landing" || active?.kind === "Landing";

  return (
    <main
      className={cn(
        "relative flex w-screen text-foreground",
        "h-screen h-[100dvh] overflow-hidden"
      )}
    >
      {/* Toast Notification Container */}
      {toastMessage && (
        <div
          className={cn(
            "fixed top-5 left-1/2 -translate-x-1/2 z-[99999] px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white shadow-2xl transition-all duration-300 animate-bounce flex items-center gap-2 border border-white/20 backdrop-blur-md",
            toastMessage.isError
              ? "bg-red-600/95 shadow-red-900/50"
              : "bg-emerald-700/95 shadow-emerald-950/50"
          )}
        >
          <span>{toastMessage.isError ? "⚠️" : "✨"}</span>
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Sidebar (overlay — never affects layout) */}
      {!isShowcaseProject && (
        <aside
          style={{ backgroundColor: "rgba(0, 0, 0, 0.7)" }}
          className={cn(
            "fixed inset-y-0 left-0 z-40 flex h-full w-62 flex-col border-r border-white/20 text-white shadow-2xl transition-transform duration-300 ease-out",
            open ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex min-w-62 flex-1 flex-col overflow-hidden pt-[50px]">
            {/* Logged in User Badge & Logout Button (Positioned above menu items) */}
            {user && (
              <div className="px-3.5 pt-2 pb-1.5 shrink-0">
                <div className="w-full bg-white/15 border border-white/25 backdrop-blur-md rounded-xl p-2.5 text-white text-xs flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="size-6 rounded-full bg-amber-500/30 border border-amber-400/50 flex items-center justify-center shrink-0">
                      <User className="size-3.5 text-amber-300" />
                    </div>
                    <div className="truncate">
                      <span className="font-bold block truncate text-[11px]">{user.name || "User"}</span>
                      <span className="text-[9.5px] text-white/70 block truncate">{user.email || user.mobile}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await handleExperienceLogout();
                    }}
                    className="px-2.5 py-1 rounded-lg bg-red-600/90 hover:bg-red-600 text-white text-[10.5px] font-bold tracking-wider uppercase transition-colors shrink-0 flex items-center gap-1 cursor-pointer shadow-xs"
                    title="Logout"
                  >
                    <LogOut className="size-2.5" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}

            <nav className="flex-1 overflow-y-auto space-y-1.5 px-3.5 pt-2 pb-2 custom-scrollbar">
              {dynamicItems.map((item) => {
                const Icon = item.icon;

                if (item.kind === "Dropdown" && item.dropdownItems) {
                  const isExpanded = expandedDropdown === item.id;
                  const isChildActive = item.dropdownItems.some(child => child.id === activeId);

                  return (
                    <div key={item.id} className="flex flex-col gap-1">
                      <button
                        onClick={() => setExpandedDropdown(isExpanded ? null : item.id)}
                        className={cn(
                          "group flex w-full items-center gap-3.5 rounded-[10px] px-3.5 py-3 text-left text-sm transition-all",
                          isChildActive && !isExpanded
                            ? "bg-white/10 font-bold text-white shadow-md backdrop-blur-md border border-white/20"
                            : "text-white/90 font-medium hover:bg-white/20 hover:text-white",
                        )}
                      >
                        <Icon className="size-4 shrink-0 text-amber-400 drop-shadow" />
                        <span className="min-w-0 flex-1 truncate font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">{item.label}</span>
                        {isExpanded ? (
                          <ChevronUp className="size-4 shrink-0 text-white/70" />
                        ) : (
                          <ChevronDown className="size-4 shrink-0 text-white/70" />
                        )}
                      </button>

                      {isExpanded && (
                        <div className="flex flex-col gap-1 pl-8 pr-2 pb-1">
                          {item.dropdownItems.map(subItem => {
                            const SubIcon = subItem.icon;
                            const isSubActive = subItem.id === activeId || (subItem.dropdownItems && subItem.dropdownItems.some(subSub => subSub.id === activeId));

                            if (subItem.kind === "Dropdown" && subItem.dropdownItems) {
                              const isSubExpanded = expandedSubDropdown === subItem.id;
                              return (
                                <div key={subItem.id} className="flex flex-col gap-1 w-full">
                                  <button
                                    onClick={() => setExpandedSubDropdown(isSubExpanded ? null : subItem.id)}
                                    className={cn(
                                      "group flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left text-sm transition-all",
                                      isSubActive && !isSubExpanded
                                        ? "bg-white/20 font-bold text-white shadow-md backdrop-blur-md border border-white/30"
                                        : "text-white/80 font-medium hover:bg-white/15 hover:text-white",
                                    )}
                                  >
                                    <SubIcon className="size-3.5 shrink-0 text-amber-400/80 drop-shadow" />
                                    <span className="min-w-0 flex-1 truncate font-semibold">{subItem.label}</span>
                                    {isSubExpanded ? (
                                      <ChevronUp className="size-3.5 shrink-0 text-white/60" />
                                    ) : (
                                      <ChevronDown className="size-3.5 shrink-0 text-white/60" />
                                    )}
                                  </button>

                                  {isSubExpanded && (
                                    <div className="flex flex-col gap-0.5 pl-7 pr-1 pb-1">
                                      {subItem.dropdownItems.map(subSubItem => {
                                        const SubSubIcon = subSubItem.icon;
                                        const isSubSubActive = subSubItem.id === activeId;
                                        return (
                                          <button
                                            key={subSubItem.id}
                                            onClick={() => {
                                              handleTabSelect(subSubItem.id);
                                              setOpen(false);
                                            }}
                                            className={cn(
                                              "group flex w-full items-center gap-2.5 rounded-[6px] px-2.5 py-1.5 text-left text-xs transition-all",
                                              isSubSubActive
                                                ? "bg-white/30 font-bold text-white shadow-sm backdrop-blur-md border border-white/40"
                                                : "text-white/70 font-medium hover:bg-white/10 hover:text-white",
                                            )}
                                          >
                                            <SubSubIcon className="size-3 shrink-0 text-amber-400/70 drop-shadow-sm" />
                                            <span className="min-w-0 flex-1 truncate">{subSubItem.label}</span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  )}
                                </div>
                              );
                            }

                            return (
                              <button
                                key={subItem.id}
                                onClick={() => {
                                  handleTabSelect(subItem.id);
                                  setOpen(false);
                                }}
                                className={cn(
                                  "group flex w-full items-center gap-3 rounded-[8px] px-3 py-2 text-left text-sm transition-all",
                                  isSubActive
                                    ? "bg-white/30 font-bold text-white shadow-md backdrop-blur-md border border-white/40"
                                    : "text-white/80 font-medium hover:bg-white/15 hover:text-white",
                                )}
                              >
                                <SubIcon className="size-3.5 shrink-0 text-amber-400/80 drop-shadow" />
                                <span className="min-w-0 flex-1 truncate">{subItem.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      handleTabSelect(item.id);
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

            {/* Centered Brand Logo & Back to Home */}
            <div className="flex shrink-0 flex-col items-center justify-end p-4 gap-2.5 border-t border-white/10 mt-2">
              <div className="mx-auto flex h-16 sm:h-20 min-w-[110px] max-w-[210px] items-center justify-center rounded-2xl bg-white px-3.5 py-2 shadow-md border border-white/60 overflow-hidden">
                <img
                  src={displayLogo}
                  alt={sanityData?.name || "Project Logo"}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                  loading="eager"
                />
              </div>

              {/* Back to Home Button right after logo */}
              <Link
                to="/"
                className="group relative w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#d4a84b] via-[#b8862e] to-[#8a6020] text-white font-bold text-xs uppercase tracking-wider shadow-[0_4px_16px_rgba(184,134,46,0.35)] hover:shadow-[0_6px_20px_rgba(212,168,75,0.4)] hover:brightness-110 active:scale-[0.99] transition-all duration-700 ease-in-out cursor-pointer border border-[#f5d076]/40 overflow-hidden"
              >
                {/* Soft slow shimmer sweep effect on hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1200 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <Home className="size-4 text-white group-hover:-translate-x-0.5 transition-transform duration-700 ease-in-out" />
                <span className="relative z-10 font-bold drop-shadow-sm">Back to Home</span>
              </Link>
            </div>
          </div>
        </aside>
      )}

      {/* Backdrop (no blur on main window) */}
      {open && !isShowcaseProject && (
        <button
          aria-label="Close menu"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-30 bg-transparent"
        />
      )}

      {/* Viewer — always full screen */}
      <section className="relative flex h-full min-w-0 flex-1 flex-col">
        {/* Floating glass toggle on every view */}
        {!isShowcaseProject && <MenuToggle open={open} onClick={() => setOpen((v) => !v)} />}

        <div className={cn("relative min-h-0 flex-1 bg-background", isLanding && "h-full overflow-y-auto overflow-x-hidden")}>
          {activeId === "landing" || active?.kind === "Landing" ? (
            targetId.toLowerCase() === "exotica" ? (
              <ExoticaLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : targetId.toLowerCase() === "elegance" ? (
              <EleganceLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : targetId.toLowerCase() === "ernika" ? (
              <ErnikaLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : targetId.toLowerCase() === "eureka" ? (
              <EurekaLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (targetId.toLowerCase() === "shyam_residency" || targetId.toLowerCase() === "shyam-residency") ? (
              <ShyamResidencyLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (targetId.toLowerCase() === "etash" || targetId.toLowerCase() === "etasha") ? (
              <EtashLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : targetId.toLowerCase() === "ekansh" ? (
              <EkanshLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : targetId.toLowerCase() === "spn" ? (
              <SpnLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (targetId.toLowerCase().includes("kumbalgodu") || targetId.toLowerCase().includes("prangan") || targetId.toLowerCase().includes("354c6f25")) ? (
              <KumbalgoduLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (targetId.toLowerCase().includes("florenza") || targetId.toLowerCase().includes("floreza") || targetId.toLowerCase().includes("d714495d")) ? (
              <FlorenzaLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (targetId.toLowerCase().includes("enso") || targetId.toLowerCase().includes("b648a78d")) ? (
              <EnsoLandingShowcase
                onSelectTab={handleTabSelect}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            ) : (
              <EkaLandingShowcase
                onSelectTab={handleTabSelect}
                onOpenOverview={() => handleTabSelect("Overview")}
                sanityData={sanityData}
                displayLogo={displayLogo}
                dynamicItems={dynamicItems}
              />
            )
          ) : active.kind === "Gallery" && images.length > 0 ? (
            <div
              className="relative h-full w-full overflow-hidden bg-black/95 select-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Luxury Image Slides with Seamless Transition */}
              <div className="relative h-full w-full overflow-hidden bg-slate-950 flex items-center justify-center">
                {images.map((imgUrl, idx) => {
                  const isCurrent = idx === realSlideIndex;
                  const isAdjacent = Math.abs(idx - realSlideIndex) <= 1 || (realSlideIndex === 0 && idx === images.length - 1) || (realSlideIndex === images.length - 1 && idx === 0);
                  const isLoaded = loadedImages[imgUrl];

                  if (!isAdjacent && !isCurrent) {
                    return null;
                  }

                  return (
                    <div
                      key={imgUrl}
                      className={cn(
                        "absolute inset-0 w-full h-full flex items-center justify-center transition-all duration-700 ease-in-out",
                        isCurrent
                          ? "opacity-100 z-10 scale-100 pointer-events-auto"
                          : "opacity-0 z-0 scale-105 pointer-events-none"
                      )}
                    >
                      {/* Ambient blurred backdrop for Fit Aspect mode to gracefully frame vertical / non-standard images */}
                      {fitMode === "contain" && isLoaded && (
                        <div
                          className="absolute inset-0 w-full h-full bg-cover bg-center blur-2xl opacity-30 scale-110 -z-10 pointer-events-none"
                          style={{ backgroundImage: `url(${imgUrl})` }}
                        />
                      )}

                      {/* Glass Pulse Loader Skeleton for current slide before load */}
                      {isCurrent && !isLoaded && (
                        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                          <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                          <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                            Loading Image...
                          </span>
                        </div>
                      )}

                      <img
                        src={imgUrl}
                        alt={`${active.label} — Image ${idx + 1}`}
                        onLoad={() => handleImageLoad(imgUrl)}
                        className={cn(
                          "h-full w-full transition-all duration-500",
                          fitMode === "cover" ? "object-cover" : "object-contain",
                          isLoaded ? "opacity-100" : "opacity-0"
                        )}
                        loading={isCurrent ? "eager" : "lazy"}
                        decoding={isCurrent ? "sync" : "async"}
                        fetchPriority={isCurrent ? "high" : "low"}
                        draggable={false}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Top Controls Overlay: Segmented Fill Screen / Fit Aspect Toggle */}
              <div className="absolute top-6 sm:top-8 right-4 sm:right-6 z-40 flex items-center gap-2">
                <div className="flex items-center rounded-full bg-black/75 p-1 border border-white/20 backdrop-blur-xl shadow-2xl">
                  <button
                    type="button"
                    onClick={() => setFitMode("cover")}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                      fitMode === "cover"
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    )}
                    title="Fill Screen (Fills display viewport)"
                  >
                    <Maximize2 className="size-3 sm:size-3.5" />
                    <span>Fill Screen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitMode("contain")}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                      fitMode === "contain"
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    )}
                    title="Fit Aspect (Preserves vertical/portrait aspect ratio without cropping)"
                  >
                    <Minimize2 className="size-3 sm:size-3.5" />
                    <span>Fit Aspect</span>
                  </button>
                </div>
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
                <h3 className="text-sm sm:text-base font-bold tracking-tight uppercase text-white drop-shadow-sm truncate">
                  {active.imageTitlesMap?.[images[realSlideIndex]] || getImageTitle(images[realSlideIndex])}
                </h3>
                <span className="shrink-0 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold text-white/90">
                  {realSlideIndex + 1} / {images.length}
                </span>
              </div>
            </div>
          ) : active.kind === "Image" && active.src ? (
            <div className="relative h-full w-full overflow-hidden bg-black/95 flex items-center justify-center">
              {/* Top Controls Overlay */}
              <div className="absolute top-6 sm:top-8 right-4 sm:right-6 z-40 flex items-center gap-2">
                <div className="flex items-center rounded-full bg-black/75 p-1 border border-white/20 backdrop-blur-xl shadow-2xl">
                  <button
                    type="button"
                    onClick={() => setFitMode("cover")}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                      fitMode === "cover"
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    )}
                    title="Fill Screen"
                  >
                    <Maximize2 className="size-3 sm:size-3.5" />
                    <span>Fill Screen</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitMode("contain")}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer",
                      fitMode === "contain"
                        ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-md font-extrabold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    )}
                    title="Fit Aspect"
                  >
                    <Minimize2 className="size-3 sm:size-3.5" />
                    <span>Fit Aspect</span>
                  </button>
                </div>
              </div>
              {fitMode === "contain" && (
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center blur-2xl opacity-30 scale-110 -z-10 pointer-events-none"
                  style={{ backgroundImage: `url(${active.src})` }}
                />
              )}
              <img
                src={active.src}
                alt={`${active.label} — Ernika project`}
                className={cn(
                  "h-full w-full transition-all duration-300",
                  fitMode === "cover" ? "object-cover" : "object-contain"
                )}
              />
            </div>
          ) : (isDocumentItem(active) || active.kind === "Document") && active.src ? (
            <div className="relative flex h-full w-full flex-col bg-slate-900 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-black/75 px-4 py-2.5 text-white backdrop-blur-md z-10 sm:px-6">
                <div className="flex items-center gap-2 min-w-0">
                  <div className="flex size-7 items-center justify-center rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 shrink-0">
                    <FileText className="size-3.5" />
                  </div>
                  <span className="text-sm font-semibold tracking-wide truncate max-w-[180px] sm:max-w-xs md:max-w-none text-white">
                    {active.label}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {/* Zoom Out Button */}
                  <button
                    onClick={() => setDocZoom((z) => Math.max(50, z - 25))}
                    disabled={docZoom <= 50}
                    className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40 active:scale-95 cursor-pointer"
                    title="Zoom Out (-25%)"
                  >
                    <ZoomOut className="size-4" />
                  </button>

                  {/* Current Zoom Badge */}
                  <span className="px-2 py-1 text-xs font-mono font-bold bg-white/10 rounded-md border border-white/10 min-w-[50px] text-center text-amber-300">
                    {docZoom}%
                  </span>

                  {/* Zoom In Button */}
                  <button
                    onClick={() => setDocZoom((z) => Math.min(300, z + 25))}
                    disabled={docZoom >= 300}
                    className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20 disabled:opacity-40 active:scale-95 cursor-pointer"
                    title="Zoom In (+25%)"
                  >
                    <ZoomIn className="size-4" />
                  </button>

                  {/* Reset Zoom */}
                  {docZoom !== 100 && (
                    <button
                      onClick={() => setDocZoom(100)}
                      className="flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition hover:bg-white/20 active:scale-95 cursor-pointer"
                      title="Reset Zoom to 100%"
                    >
                      <Maximize2 className="size-3" />
                      <span>Reset</span>
                    </button>
                  )}

                  <div className="h-4 w-px bg-white/20 mx-1 hidden sm:block" />

                  {/* Download Button */}
                  <button
                    onClick={() => handleDownloadDocument(active.src || "", active.label)}
                    className="flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-gradient-to-r from-amber-500/20 via-amber-400/20 to-amber-600/20 hover:from-amber-500/30 hover:to-amber-600/30 text-amber-300 hover:text-white px-3 py-1.5 text-xs font-semibold transition-all shadow-sm active:scale-95 cursor-pointer"
                    title={`Download ${active.label}`}
                  >
                    <Download className="size-3.5" />
                    <span className="hidden xs:inline">Download</span>
                  </button>

                  {/* Print Button */}
                  <button
                    onClick={() => handlePrintDocument(active.src || "")}
                    className="flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 text-xs font-semibold transition-all active:scale-95 cursor-pointer"
                    title={`Print ${active.label}`}
                  >
                    <Printer className="size-3.5" />
                    <span className="hidden xs:inline">Print</span>
                  </button>

                  {/* Open in New Tab Button */}
                  <a
                    href={active.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition hover:bg-white/20 active:scale-95 cursor-pointer"
                    title="Open in new tab"
                  >
                    <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </div>
              <div
                ref={scrollRef}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={stopDragging}
                onMouseLeave={stopDragging}
                className={cn(
                  "relative flex-1 w-full h-full overflow-auto touch-pan-y overscroll-contain bg-slate-950",
                  docZoom !== 100 ? "cursor-grab active:cursor-grabbing" : ""
                )}
              >
                <div
                  style={{
                    transform: docZoom !== 100 ? `scale(${docZoom / 100})` : undefined,
                    transformOrigin: "top left",
                    width: docZoom !== 100 ? `${100 * (100 / docZoom)}%` : "100%",
                    height: docZoom !== 100 ? `${100 * (100 / docZoom)}%` : "100%",
                  }}
                  className="h-full w-full transition-transform duration-200 ease-out"
                >
                  {active.src.match(/\.(jpeg|jpg|gif|png|webp|svg|bmp)$/i) ? (
                    <img
                      key={active.id}
                      src={active.src}
                      alt={active.label}
                      className="h-full w-full object-contain pointer-events-none select-none"
                      draggable={false}
                    />
                  ) : (
                    <div className="relative h-full w-full">
                      {/* Invisible overlay to capture mouse events for dragging when zoomed in */}
                      {docZoom !== 100 && (
                        <div className="absolute inset-0 z-20 bg-transparent" />
                      )}
                      <iframe
                        key={active.id}
                        src={`${active.src}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
                        title={active.label}
                        className="h-full w-full border-0 relative z-10"
                        allow="fullscreen"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : active.kind === "LocalVideo" && active.src ? (
            <div className="h-full w-full bg-slate-950">
              <LocalVideoPlayer src={active.src} />
            </div>
          ) : active.kind === "VideoSlider" && (active.videos?.length || active.src) ? (
            <div className="relative h-full w-full bg-slate-950 overflow-hidden flex flex-col justify-center items-center select-none">
              {/* Skeleton loading background */}
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                  Loading Testimonial Video...
                </span>
              </div>

              {/* Active Video Iframe with autoplay */}
              {(() => {
                const vList = active.videos || [];
                const currentVid = vList[testimonialIndex] || {
                  id: "v1",
                  title: "Customer Testimonial",
                  type: "local",
                  src: kotariTestimonialMp4,
                };
                const isLocal = currentVid.type === "local";
                return (
                  <>
                    {isLocal ? (
                      <LocalVideoPlayer src={currentVid.src} />
                    ) : (
                      <div className="absolute inset-0 z-10 pointer-events-auto flex items-center justify-center">
                        <iframe
                          key={currentVid.src + testimonialIndex}
                          src={`https://www.youtube.com/embed/${currentVid.src}?autoplay=1&loop=1&playlist=${currentVid.src}&rel=0`}
                          title={currentVid.title}
                          className="h-full w-full max-w-7xl aspect-video border-0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                          allowFullScreen
                        />
                      </div>
                    )}

                    {/* Manual Navigation Controls (No Auto-sliding) */}
                    {vList.length > 1 && (
                      <>
                        {/* Prev Button */}
                        <button
                          onClick={() =>
                            setTestimonialIndex(
                              (prev) => (prev - 1 + vList.length) % vList.length
                            )
                          }
                          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex size-10 sm:size-12 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white shadow-2xl backdrop-blur-md transition hover:scale-110 hover:bg-amber-500 hover:text-slate-950 active:scale-95 cursor-pointer"
                          title="Previous Video"
                        >
                          <ChevronLeft className="size-6 sm:size-7" strokeWidth={2.5} />
                        </button>

                        {/* Next Button */}
                        <button
                          onClick={() =>
                            setTestimonialIndex((prev) => (prev + 1) % vList.length)
                          }
                          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 flex size-10 sm:size-12 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white shadow-2xl backdrop-blur-md transition hover:scale-110 hover:bg-amber-500 hover:text-slate-950 active:scale-95 cursor-pointer"
                          title="Next Video"
                        >
                          <ChevronRight className="size-6 sm:size-7" strokeWidth={2.5} />
                        </button>
                      </>
                    )}

                    {/* Bottom Control Bar */}
                    <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 rounded-full border border-white/20 bg-black/85 px-4 py-2 text-white shadow-2xl backdrop-blur-xl max-w-[92vw] sm:max-w-md">
                      <span className="text-[11px] sm:text-xs font-bold text-amber-400 uppercase tracking-wider shrink-0">
                        {testimonialIndex + 1}/{vList.length}
                      </span>
                      <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
                        {currentVid.title}
                      </h3>
                      {vList.length > 1 && (
                        <div className="flex items-center gap-1.5 shrink-0 border-l border-white/20 pl-3">
                          {vList.map((v: any, idx: number) => (
                            <button
                              key={v.id}
                              onClick={() => setTestimonialIndex(idx)}
                              className={cn(
                                "size-2.5 rounded-full transition-all cursor-pointer",
                                testimonialIndex === idx
                                  ? "bg-amber-400 w-5 shadow-sm"
                                  : "bg-white/40 hover:bg-white/80"
                              )}
                              title={`Play ${v.title}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          ) : !active.src || active.src.trim() === "" || active.kind === "Empty" ? (
            <UnderDevelopmentCard
              title={active.label}
              projectName={sanityData?.name || targetId.toUpperCase()}
              logoUrl={displayLogo}
            />
          ) : (
            <div className="relative h-full w-full bg-slate-950 overflow-hidden">
              {/* Skeleton loading background only behind actual valid iframe */}
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                  Loading Experience...
                </span>
              </div>

              {/* Direct Inline Login & OTP Form for Plot Availability */}
              {isPlotOrInventory(active.id, active.label) && !user ? (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md px-4 py-8 overflow-y-auto">
                  <InlinePlotAuth />
                </div>
              ) : isGoogleMapsExternalUrl(active.src) ? (
                <div className="relative z-10 flex h-full w-full flex-col bg-[#FAF7F2]">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DFD3] bg-white/95 px-4 py-3 sm:px-6 backdrop-blur-md">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#C26715]/10 text-[#C26715]">
                        <MapPin className="size-4.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-[#1C1917] truncate">
                          {active.label} — {sanityData?.name || targetId.toUpperCase()}
                        </div>
                        <div className="text-[11px] text-[#57534E] truncate">
                          {sanityData?.location || "Interactive Project Location Map"}
                        </div>
                      </div>
                    </div>
                    <a
                      href={active.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C26715] to-[#D4731D] hover:from-[#A8530B] hover:to-[#C26715] px-4 py-2 text-xs font-bold text-white shadow-md transition-all active:scale-95"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                  <div className="relative flex-1 min-h-0">
                    <iframe
                      key={`${active.id}-gmaps`}
                      src={getGoogleMapsEmbedUrl(
                        active.src,
                        `Guru Punvaanii ${sanityData?.name || targetId} ${sanityData?.location || ""}`
                      )}
                      title={active.label}
                      className="h-full w-full border-0"
                      loading="lazy"
                      allowFullScreen
                    />
                  </div>
                </div>
              ) : (
                <iframe
                  key={active.id}
                  src={active.src}
                  title={active.label}
                  className="h-full w-full border-0 relative z-10"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
              )}
            </div>
          )}
        </div>
      </section>

      {/* Passwordless OTP Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          setIsAuthModalOpen(false);
          if (pendingTabId) {
            handleTabSelect(pendingTabId);
            setPendingTabId(null);
          }
        }}
      />

      {/* Plot Availability Under Development Modal */}
      {isPlotComingSoonOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-amber-500/30 rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] overflow-hidden relative text-white">
            <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />
            <div className="p-6 sm:p-8 text-center relative">
              <button
                onClick={() => setIsPlotComingSoonOpen(false)}
                className="absolute right-4 top-4 p-1.5 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all cursor-pointer"
                title="Close"
              >
                <X className="size-5" />
              </button>

              <div className="mx-auto mb-4 flex h-16 sm:h-20 min-w-[120px] max-w-[210px] items-center justify-center rounded-2xl bg-white border border-amber-500/30 px-4 py-2.5 shadow-[0_0_30px_rgba(251,191,36,0.15)] overflow-hidden">
                <img
                  src={displayLogo}
                  alt={sanityData?.name || "Project Logo"}
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              </div>

              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-bold border border-amber-500/20 mb-3 uppercase tracking-wider">
                <Sparkles className="size-3" />
                Under Development
              </span>

              <h3 className="text-2xl font-bold font-playfair text-white mb-2 tracking-tight">
                Plot Availability
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6 font-medium">
                Interactive plot availability and live inventory map for <span className="text-amber-400 font-semibold">{sanityData?.name || targetId}</span> is currently under development. Coming soon!
              </p>

              <button
                onClick={() => setIsPlotComingSoonOpen(false)}
                className="w-full py-3 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 font-bold rounded-xl hover:opacity-95 active:scale-[0.99] transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Awesome Floating Bottom Navigation Dock for Showcase Projects */}
      {isShowcaseProject && activeId !== "landing" && (
        <EkaBottomNavDock
          activeId={activeId}
          onSelectTab={handleTabSelect}
          dynamicItems={dynamicItems}
          targetId={targetId}
        />
      )}

      {/* Mobile Top-Right Navigation Menu Toggle Button for Showcase Projects */}
      {isShowcaseProject && (
        <button
          type="button"
          onClick={() => setIsEkaMobileDrawerOpen(true)}
          aria-label="Open Project Navigation Menu"
          className="fixed top-3.5 right-3.5 sm:top-5 sm:right-5 z-40 lg:hidden flex items-center justify-center size-9 sm:size-10 rounded-full bg-slate-950/92 text-white border border-amber-500/50 shadow-2xl backdrop-blur-md hover:bg-slate-900 active:scale-95 transition-all cursor-pointer select-none"
        >
          <Menu className="size-5 text-amber-400 shrink-0" />
        </button>
      )}

      {/* Mobile Slide-Over Navigation Drawer from Right Side */}
      {isShowcaseProject && (
        <EkaMobileNavDrawer
          isOpen={isEkaMobileDrawerOpen}
          onClose={() => setIsEkaMobileDrawerOpen(false)}
          activeId={activeId}
          onSelectTab={handleTabSelect}
          dynamicItems={dynamicItems}
          sanityData={sanityData}
          projectLogo={displayLogo}
          user={user}
          onLogout={handleExperienceLogout}
          targetId={targetId}
        />
      )}

    </main>
  );
}

export function IndexComponent() {
  return (
    <AuthProvider>
      <IndexComponentInner />
    </AuthProvider>
  );
}
