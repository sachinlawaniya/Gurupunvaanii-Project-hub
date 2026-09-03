import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";
import { useEffect, useState, useMemo, useCallback, useRef } from "react";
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
  Instagram,
  Facebook,
  Youtube,
  ChevronDown,
  ChevronUp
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
import ernikaLogoPng from "@/assets/ernika-logo.webp";
import ekanshLogoPng from "@/assets/Ekansh-Logo.png";
import exoticaLogoPng from "@/assets/exotica-logo.png";
import kotariTestimonialMp4 from "@/assets/ernika_testimonial/Kotari Sridhar Landscape.mp4";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import { AuthModal } from "@/components/AuthModal";
import { trackEvent } from "@/lib/tracking";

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

interface RealEstateProject {
  id: string;
  name: string;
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
}

const MASTER_PROJECTS: RealEstateProject[] = [
  {
    id: "ernika",
    name: "Ernika",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Anekal, Bengaluru",
    tag: "Residential Plot Development",
    totalAcres: "12.5 Acres",
    totalUnits: "220 Plots",
    experienceUrl: "/ernika",
    isFeatured: true,
    logoUrl: ernikaLogoPng || "/ernika-logo.webp",
  },
  {
    id: "elegance",
    name: "Elegance",
    category: "Villas",
    status: "ONGOING",
    location: " Bidadi, Greater Bengaluru",
    tag: "Luxury Villa Layout",
    totalAcres: "6 Acres",
    totalUnits: "102 Plots",
    logoUrl:'https://elegance-proximities.gurupunvaanii.com/element-logo.png'
  },
  {
    id:"eka",
    name  :"Eka",
    category:"Residential Plots",
    status:"ONGOING",
    location:"Anekal - Hosur Rd, Bengaluru",
    tag:"Residential Plot Development",
    totalAcres:"48 Acres",
    totalUnits:"656 Plots",
    logoUrl:"https://eka-proximities.gurupunvaanii.com/ernika-logo.png"
    
  },
  {
    id: "eureka",
    name: "Eureka",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Sarjapur Extension, Bengaluru",
    tag: "Residential Plot Development",
    totalAcres: "8.5 Acres",
    totalUnits: "95 Plots",
    logoUrl:"https://eureka-proximities.gurupunvaanii.com/ernika-logo.png"
  },
 
  {
    id: "shyam_residency",
    name: "Shyam Residency",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Off Andrahalli, Magadi Road, Bengaluru",
    tag: "Residential Plot Development",
    totalAcres: "15 Acres",
    totalUnits: "160 Plots",
    logoUrl:"https://shyam-residency-proximity.gurupunvaanii.com/ernika-logo.png"
  },
  {
    id: "exotica",
    name: "Exotica",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Off Anekal - Attibele Road, Bengaluru ",
    tag: "Residential Plot Development",
    totalAcres: "6.2 Acres",
    totalUnits: "73 Plots",
    logoUrl:exoticaLogoPng,
  },
   {
    id: "ekansh",
    name: "Ekansh",
    category: "Residential Plots",
    status: "ONGOING",
    location: " Mysuru",
    tag: "Residential Plot Development",
    totalAcres: "5 Acres",
    totalUnits: "79 Plots",
    logoUrl:ekanshLogoPng,
  },
];

type CategoryFilter = "All" | "Residential Plots" | "Villas" | "Industrial Plots" | "Apartments";
type ScreenView = "project_select" | "auth_login" | "auth_otp" | "eoi_form" | "success";

function LandingPage() {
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
    import('@/lib/sanity').then(({ sanityClient }) => {
      sanityClient.fetch(`*[_type == "project" && isHidden != true]`).then((data: any[]) => {
        if (data && data.length > 0) {
          const formatted = data.map(p => {
            // Map static paths to Vite imported assets for local images
            let actualLogoUrl = p.logoUrl;
            if (actualLogoUrl === "/ernika-logo.webp") actualLogoUrl = ernikaLogoPng;
            if (actualLogoUrl === "/exotica-logo.png") actualLogoUrl = exoticaLogoPng;
            if (actualLogoUrl === "/ekansh-logo.png") actualLogoUrl = ekanshLogoPng;

            return {
              id: p._id.replace('project-', ''),
              name: p.name,
              category: p.category,
              status: p.status,
              location: p.location,
              tag: p.tag,
              totalAcres: p.totalAcres,
              totalUnits: p.totalUnits,
              experienceUrl: p.experienceUrl || `/${p._id.replace('project-', '')}`,
              isFeatured: p.isFeatured,
              logoUrl: actualLogoUrl,
            };
          });
          setSanityProjects(formatted);
        }
      }).catch(err => console.error("Sanity fetch error:", err));
    });
  }, []);

  const activeProjects = sanityProjects.length > 0 ? sanityProjects : MASTER_PROJECTS;

  // Selected Project Object
  const selectedProject = useMemo(() => {
    return activeProjects.find((p) => p.id === selectedProjectId) || activeProjects[0];
  }, [selectedProjectId, activeProjects]);

  // Filtered Projects by Category
  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return activeProjects;
    return activeProjects.filter((p) => p.category === activeCategory);
  }, [activeCategory, activeProjects]);

  // Step motivation quotes
  const stepMotivations: Record<number, string> = {
    1: "Fill in your personal contact & applicant details to start your property registration.",
    2: "Choose your preferred plot size and let us know how you heard about Guru Punvaanii.",
    3: "Please review the EOI terms and policies carefully before giving your consent.",
    4: "Verify your application details carefully before submitting your Expression of Interest.",
  };

  // Handle Login Send OTP
  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authContact.trim()) {
      setContactError("Please enter a valid mobile number or email address");
      return;
    }
    setContactError("");
    setOtpDigits(["", "", "", "", "", ""]);
    setTimerSeconds(30);
    setIsTimerActive(true);
    // Pre-fill phone/email in form data
    if (authContact.includes("@")) {
      setFormData((prev) => ({ ...prev, email: authContact }));
    } else {
      setFormData((prev) => ({ ...prev, mobile: authContact }));
    }
    setScreenView("auth_otp");
    showToast("OTP sent successfully to your contact!");
  };

  // Handle OTP Digit Input Change
  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) value = value[value.length - 1];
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
  const handleResendOTP = () => {
    setOtpDigits(["", "", "", "", "", ""]);
    setTimerSeconds(30);
    setIsTimerActive(true);
    showToast("New OTP sent successfully!");
  };

  // Verify OTP
  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = otpDigits.join("");
    if (fullOtp.length < 6) {
      setOtpError("Please enter the complete 6-digit OTP code");
      return;
    }
    setOtpError("");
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

  // Final Form Submission
  const handleSubmitEOI = () => {
    if (!validateFormStep(3)) {
      setFormStep(3);
      showToast("Please accept the terms to submit", true);
      return;
    }

    // Generate Reference Number
    const randomRef = `GP-EOI-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setFormData((prev) => ({ ...prev, eoiReferenceNumber: randomRef }));
    setScreenView("success");
    showToast("EOI Application Submitted Successfully!");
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
            className="w-full h-[180px] sm:h-[260px] object-cover hidden sm:block"
          />
          <img
            src="https://eoi-customer-form.gurupunvaanii.com/mobileviewheader.jpeg"
            alt="Guru Punvaanii"
            className="w-full h-auto object-contain block sm:hidden"
          />

          {/* Top Category Offerings Ribbon */}
          <div className="relative z-10 flex flex-wrap justify-center items-center gap-2 sm:gap-4 py-3 px-4 text-[11px] sm:text-xs font-bold text-[#8a6020] uppercase tracking-wider border-t border-b border-[#c9a84c]/30 bg-white/75 backdrop-blur-md">
            {(["All", "Residential Plots", "Villas", "Industrial Plots", "Apartments"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "px-3 py-1 rounded-full transition-all duration-200 cursor-pointer",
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

          {/* Decorative Bottom Gold Ribbon Line */}
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#b8862e] via-[#d4a84b] to-transparent" />
        </header>

        {/* SCREEN 1: PROJECT SELECTION */}
        {screenView === "project_select" && (
          <div className="p-6 sm:p-10 max-w-[1120px] mx-auto animate-fadeIn">
            {/* Project Cards List - Side by Side Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8">
              {filteredProjects.map((proj) => {
                const isSelected = selectedProjectId === proj.id;
                const isErnika = proj.id === "ernika";
                const cardContent = (
                  <>
                    {/* Arrow / Badge Indicator */}
                    <div
                      className={cn(
                        "absolute right-4 top-4 size-7 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                        isSelected
                          ? "bg-gradient-to-br from-[#b8862e] to-[#d4a84b] border-[#b8862e] text-white shadow-md"
                          : "border-slate-300 bg-white text-[#b8862e]"
                      )}
                    >
                      <ArrowRight className="size-4 stroke-[2.5]" />
                    </div>

                    {/* Project Header */}
                    <div className="pr-10 flex items-center gap-3.5">
                      <div className="w-24 sm:w-14 h-12 sm:h-14 rounded-xl bg-white p-1.5 flex shrink-0 items-center justify-center shadow-md shadow-[#b8862e]/10 border border-[#b8862e]/30 overflow-hidden">
                        {proj.logoUrl ? (
                          <img src={proj.logoUrl} alt={proj.name} className="w-full h-full object-contain" />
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

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-sm tracking-wider uppercase shadow-[0_5px_0_#8a6020,0_8px_16px_rgba(184,134,46,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#8a6020] transition-all cursor-pointer"
                >
                  Send OTP Code
                </button>
                <button
                  type="button"
                  onClick={() => setScreenView("project_select")}
                  className="w-full py-2.5 mt-3 rounded-lg border-1.5 border-[#b8862e] bg-white text-[#b8862e] font-bold text-xs uppercase tracking-wider hover:bg-[#fdf6e3] transition-all cursor-pointer"
                >
                  ← Back to Project Selection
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
            <div className="flex items-center gap-2 justify-center bg-gradient-to-r from-[#fdf6e3] to-[#f8eabd] border border-[#c9a84c] rounded-full px-4 py-1.5 my-4 max-w-fit mx-auto text-xs font-bold text-[#b8862e]">
              <Phone className="size-3.5" />
              <span>{authContact}</span>
            </div>

            <form onSubmit={handleVerifyOTP} className="space-y-6">
              {/* 6 Digit Input Grid */}
              <div className="flex justify-center gap-2 sm:gap-3 my-4">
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
                      digit ? "border-[#b8862e] bg-[#fffdf0] shadow-[0_4px_0_#8a6020]" : "border-slate-300 focus:border-[#b8862e]"
                    )}
                  />
                ))}
              </div>

              {otpError && <p className="text-center text-xs text-red-600 font-semibold">⚠️ {otpError}</p>}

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

              <div className="pt-2 space-y-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-sm tracking-wider uppercase shadow-[0_5px_0_#8a6020,0_8px_16px_rgba(184,134,46,0.35)] hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_1px_0_#8a6020] transition-all cursor-pointer"
                >
                  Verify & Proceed
                </button>
                <button
                  type="button"
                  onClick={() => setScreenView("auth_login")}
                  className="w-full py-2 rounded-lg text-xs font-bold text-[#777] hover:text-[#1a1a1a] cursor-pointer"
                >
                  Change Mobile / Email
                </button>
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
                to="/ernika"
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
      { title: "Projects — Guru Punvaanii" },
      {
        name: "description",
        content: "Expression of Interest (EOI) Application Portal and Master Project Selection — Guru Punvaanii Real Estate.",
      },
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
  kind: "URL" | "Image" | "Gallery" | "Document" | "VideoSlider" | "LocalVideo" | "Empty" | "Dropdown";
  icon: LucideIcon;
  src: string;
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
    src: "https://www.youtube.com/embed/VNnsHctRUx0?autoplay=1&loop=1&playlist=VNnsHctRUx0&rel=0",
  },
  {
    id: "2d-construction",
    label: "Construction Updates",
    kind: "URL",
    icon: Tv,
    src: "https://www.youtube.com/embed/p8lf1kNTEJI?autoplay=1&loop=1&playlist=p8lf1kNTEJI&rel=0",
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

function IndexComponentInner() {
  const { projectId } = useParams({ strict: false }) as any;
  const targetId = projectId || "ernika";
  const [open, setOpen] = useState(true);
  const [sanityData, setSanityData] = useState<any>(null);
  
  const { user } = useAuth();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingTabId, setPendingTabId] = useState<string | null>(null);

  const handleTabSelect = (tabId: string) => {
    if (tabId === "inventory" && !user) {
      setPendingTabId(tabId);
      setIsAuthModalOpen(true);
      return;
    }
    trackEvent("tab_view", { tab: tabId, projectId: targetId });
    setActiveId(tabId);
    setOpen(false);
  };

  let displayLogo = sanityData?.logoUrl || ernikaLogoPng;
  if (displayLogo === "/ernika-logo.webp") displayLogo = ernikaLogoPng;
  if (displayLogo === "/exotica-logo.png") displayLogo = exoticaLogoPng;
  if (displayLogo === "/ekansh-logo.png") displayLogo = ekanshLogoPng;

  useEffect(() => {
    import('@/lib/sanity').then(({ sanityClient }) => {
      sanityClient.fetch(`*[_type == "project" && _id == "project-${targetId}"][0]{
        ...,
        galleryUploads[]{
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
         setSanityData(data);
      }).catch(err => console.error(err));
    });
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
    
    // Prevent Sanity/external PDFs from auto-downloading by forcing them through Google Docs Viewer
    if (url.startsWith('http') && url.toLowerCase().includes('.pdf')) {
      return `https://docs.google.com/gview?url=${encodeURIComponent(url)}&embedded=true`;
    }
    
    return url;
  };

  const dynamicItems = useMemo(() => {
    if (sanityData?.sidebarNavigation && sanityData.sidebarNavigation.length > 0) {
      return sanityData.sidebarNavigation.map((navItem: any) => {
        const Icon = IconMap[navItem.icon] || LayoutGrid;
        
        let mappedDropdownItems: Item[] | undefined;
        if (navItem.kind === "Dropdown" && navItem.dropdownItems) {
          mappedDropdownItems = navItem.dropdownItems.map((sub: any) => {
            let src = getEmbedUrl(sub.fileUrl || sub.src) || "";
            let mappedImages = undefined;
            let imageTitlesMap: Record<string, string> = {};

            if (sub.kind === "Gallery") {
              if (sub.id === "2d-construction") {
                const uploadsUrls = sanityData?.constructionUploads?.map((u:any) => u.url) || [];
                const merged = [...(sanityData?.constructionImages || []), ...uploadsUrls].filter(Boolean);
                if (merged.length > 0) mappedImages = merged;
                
                sanityData?.constructionUploads?.forEach((u:any) => {
                  if (u.url && u.title) imageTitlesMap[u.url] = u.title;
                });
              } else {
                const uploadsUrls = sanityData?.galleryUploads?.map((u:any) => u.url) || [];
                const merged = [...(sanityData?.galleryUrls || []), ...uploadsUrls].filter(Boolean);
                if (merged.length > 0) mappedImages = merged;
                
                sanityData?.galleryUploads?.forEach((u:any) => {
                  if (u.url && u.title) imageTitlesMap[u.url] = u.title;
                });
              }
              if (!src && mappedImages && mappedImages.length > 0) {
                src = mappedImages[0];
              }
            }
            
            let mappedSubDropdownItems: Item[] | undefined;
            if (sub.kind === "Dropdown" && sub.subDropdownItems) {
               mappedSubDropdownItems = sub.subDropdownItems.map((subSub: any) => {
                 return {
                   id: subSub.id,
                   label: subSub.label,
                   kind: subSub.kind,
                   icon: IconMap[subSub.icon] || LayoutGrid,
                   src: getEmbedUrl(subSub.fileUrl || subSub.src) || ""
                 } as Item;
               });
            }

            return {
              id: sub.id,
              label: sub.label,
              kind: sub.kind,
              icon: IconMap[sub.icon] || LayoutGrid,
              src: src,
              images: mappedImages,
              imageTitlesMap: imageTitlesMap,
              dropdownItems: mappedSubDropdownItems
            } as Item;
          });
        }

        let src = navItem.kind === "Dropdown" ? "" : (getEmbedUrl(navItem.fileUrl || navItem.src) || "");
        let mappedImages = undefined;
        let imageTitlesMap: Record<string, string> = {};
        let mappedVideos = undefined;

        if (navItem.kind === "Gallery") {
          if (navItem.id === "2d-construction") {
            const uploadsUrls = sanityData?.constructionUploads?.map((u:any) => u.url) || [];
            const merged = [...(sanityData?.constructionImages || []), ...uploadsUrls].filter(Boolean);
            if (merged.length > 0) mappedImages = merged;
            
            sanityData?.constructionUploads?.forEach((u:any) => {
              if (u.url && u.title) imageTitlesMap[u.url] = u.title;
            });
          } else {
            const uploadsUrls = sanityData?.galleryUploads?.map((u:any) => u.url) || [];
            const merged = [...(sanityData?.galleryUrls || []), ...uploadsUrls].filter(Boolean);
            if (merged.length > 0) mappedImages = merged;
            
            sanityData?.galleryUploads?.forEach((u:any) => {
              if (u.url && u.title) imageTitlesMap[u.url] = u.title;
            });
          }
          if (!src && mappedImages && mappedImages.length > 0) {
            src = mappedImages[0];
          }
        }

        if (navItem.kind === "VideoSlider" && sanityData?.testimonials?.length > 0) {
          mappedVideos = sanityData.testimonials.map((t: any, i: number) => {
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
    }

    const updatedItems = ITEMS.map(item => {
      // Map Sanity URLs if available, otherwise fallback to Ernika's hardcoded defaults ONLY if the project is 'ernika'.
      if (item.id === "inventory") {
         return { ...item, src: sanityData?.inventoryUrl || (targetId === "ernika" ? item.src : "") };
      }
      if (item.id === "proximity") {
         return { ...item, src: sanityData?.proximityUrl || (targetId === "ernika" ? item.src : "") };
      }
      if (item.id === "3d-video") {
         const rawUrl = sanityData?.videoUrl || (targetId === "ernika" ? item.src : "");
         const url = getEmbedUrl(rawUrl);
         const isMp4 = url.toLowerCase().includes('.mp4');
         return { ...item, kind: (isMp4 ? "LocalVideo" : "URL") as any, src: url };
      }
      if (item.id === "2d-construction") {
         if (sanityData?.constructionImages?.length > 0) {
            return { ...item, kind: "Gallery" as const, src: sanityData.constructionImages[0], images: sanityData.constructionImages };
         }
         const rawUrl = sanityData?.constructionVideoUrl || (targetId === "ernika" ? item.src : "");
         const url = getEmbedUrl(rawUrl);
         const isMp4 = url.toLowerCase().includes('.mp4');
         return { ...item, kind: (isMp4 ? "LocalVideo" : "URL") as any, src: url };
      }
      if (item.id === "master-plan") {
         const rawUrl = sanityData?.masterPlanUrl || (targetId === "ernika" ? item.src : "");
         if (rawUrl) {
           const url = getEmbedUrl(rawUrl);
           const isPdf = rawUrl.toLowerCase().includes('.pdf');
           const isExternalPdf = isPdf && rawUrl.startsWith('http');
           const isDrive = url.includes('drive.google.com');
           const kind = (isDrive || isExternalPdf) ? "URL" : (isPdf ? "Document" : "Image");
           return { ...item, kind: kind as any, src: url };
         }
         return { ...item, src: "" };
      }
      if (item.id === "brochure") {
         const rawUrl = sanityData?.brochureUrl || (targetId === "ernika" ? item.src : "");
         if (rawUrl) {
           const url = getEmbedUrl(rawUrl);
           const isPdf = rawUrl.toLowerCase().includes('.pdf');
           const isExternalPdf = isPdf && rawUrl.startsWith('http');
           const isDrive = url.includes('drive.google.com');
           const kind = (isDrive || isExternalPdf) ? "URL" : (isPdf ? "Document" : "URL");
           return { ...item, kind: kind as any, src: url };
         }
         return { ...item, src: "" };
      }
      if (item.id === "testimonial") {
         if (sanityData?.testimonialUrl) {
           return { ...item, kind: "URL" as const, src: getEmbedUrl(sanityData.testimonialUrl) };
         }
         return { ...item, src: targetId === "ernika" ? item.src : "" };
      }
      if (item.id === "render") {
         if (sanityData?.galleryUrls && sanityData.galleryUrls.length > 0) {
            return { ...item, kind: "Gallery" as const, src: sanityData.galleryUrls[0], images: sanityData.galleryUrls };
         }
         return { ...item, src: targetId === "ernika" ? item.src : "" };
      }
      
      // For all other unmapped tabs, if this is not the 'ernika' project, we hide them.
      if (targetId !== "ernika") {
        return { ...item, src: "" };
      }
      
      return item;
    });

    // Only show items that have a valid src
    const validItems = updatedItems.filter(item => item.src && item.src !== "");
    
    // If no valid items exist, return a fallback empty state item to prevent crashes
    if (validItems.length === 0) {
      return [{
        id: "empty",
        label: "Coming Soon",
        kind: "Empty",
        icon: LayoutGrid,
        src: ""
      }] as unknown as typeof ITEMS;
    }
    
    return validItems;
  }, [sanityData, targetId]);

  const [activeId, setActiveId] = useState<string>("2d-construction");
  const [expandedDropdown, setExpandedDropdown] = useState<string | null>("walkthrough");
  const [expandedSubDropdown, setExpandedSubDropdown] = useState<string | null>(null);
  
  // Set the first item as active when dynamicItems changes
  useEffect(() => {
    if (dynamicItems.length > 0) {
      setActiveId(dynamicItems[0].id);
    }
  }, [dynamicItems]);

  const active = useMemo(() => {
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
    return dynamicItems[0] || ITEMS[0];
  }, [dynamicItems, activeId]);
  const images = active.images ?? [];
  const [fitMode, setFitMode] = useState<"cover" | "contain">("cover");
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

  // Extended track for infinite seamless carousel loop without rewinding
  const extendedImages = useMemo(() => {
    if (images.length <= 1) return images;
    return [images[images.length - 1], ...images, images[0]];
  }, [images]);

  const [slideIndex, setSlideIndex] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Sync slideIndex when active tab or images change
  useEffect(() => {
    setIsTransitioning(false);
    setSlideIndex(1);
    setDocZoom(100);
    setTestimonialIndex(0);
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

          {/* Centered Ernika Brand Logo & Back to Home Button in Remaining Sidebar Space */}
          <div className="flex shrink-0 flex-col items-center justify-end p-4 gap-3 border-t border-white/10 mt-2">
            <div className="mx-auto flex flex-col items-center justify-center text-center">
              <img
                src={displayLogo}
                alt="Project Logo"
                width={360}
                height={120}
                className="h-16 sm:h-24 w-auto object-contain drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)] p-1 rounded-[16px]"
                loading="eager"
              />
            </div>

            {/* Back to Home Button right after logo */}
            <Link
              to="/"
              className="group relative w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-xl bg-gradient-to-r from-[#d4a84b] via-[#b8862e] to-[#8a6020] text-white font-bold text-xs uppercase tracking-wider shadow-[0_4px_16px_rgba(184,134,46,0.35)] hover:shadow-[0_6px_20px_rgba(212,168,75,0.4)] hover:brightness-110 active:scale-[0.99] transition-all duration-700 ease-in-out cursor-pointer border border-[#f5d076]/40 overflow-hidden"
            >
              {/* Soft slow shimmer sweep effect on hover */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1200 ease-in-out bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <Home className="size-4 text-white group-hover:-translate-x-0.5 transition-transform duration-700 ease-in-out" />
              <span className="relative z-10 font-bold drop-shadow-sm">Back to Home</span>
            </Link>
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
                <h3 className="text-sm sm:text-base font-bold tracking-tight uppercase text-white drop-shadow-sm truncate">
                  {active.imageTitlesMap?.[images[realSlideIndex]] || getImageTitle(images[realSlideIndex])}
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
                         src={`${active.src}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                         title={active.label}
                         className="h-full w-full border-0 relative z-10"
                         allow="fullscreen"
                       />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : active.kind === "LocalVideo" ? (
             <div className="h-full w-full bg-slate-950">
               <LocalVideoPlayer src={active.src} />
             </div>
          ) : active.kind === "VideoSlider" ? (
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
                          {vList.map((v, idx) => (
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
          ) : (
            <div className="relative h-full w-full bg-slate-950 overflow-hidden">
              {/* Skeleton loading background to eliminate container CLS shift */}
              <div className="absolute inset-0 z-0 flex flex-col items-center justify-center bg-slate-900/90 backdrop-blur-md">
                <div className="size-10 rounded-full border-2 border-amber-500/30 border-t-amber-400 animate-spin mb-3" />
                <span className="text-xs font-semibold text-white/70 tracking-wider uppercase">
                  Loading Experience...
                </span>
              </div>
              {active.src && (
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
