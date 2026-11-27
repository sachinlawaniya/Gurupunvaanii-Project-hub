import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  Phone,
  RefreshCw,
  Download,
  Printer,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Building2,
  Eye,
  LogOut,
  Sparkles,
  ArrowRight,
  Layers,
  FileText,
  Activity,
  Calendar,
  ChevronRight,
  Home,
  Ban,
  RotateCcw,
  Footprints,
  Compass,
  ExternalLink,
  ShieldAlert,
  Trash2,
  X,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  fetchAllActivitiesFromSanity,
  fetchAllLeadsFromSanity,
  fetchPublishedProjectsFromSanity,
  fetchBlockedUsersFromSanity,
  blockUserInSanity,
  unblockUserInSanity,
  forgetOrResetUserInSanity,
  fetchUserJourneyTimeline,
  saveActivityToSanity,
  deleteAllActivitiesFromSanity,
  deleteSingleActivityFromSanity,
} from "@/lib/sanity";
import { sendOtpEmail, verifyOtpLocally } from "@/lib/email-service";
import guruPunvaaniiLogoPng from "@/assets/gurupunvaanii-logo.png";

const AUTHORIZED_ADMIN_EMAIL = "marketing.gurupunvaanii@gmail.com";
const ADMIN_AUTH_KEY = "gp_admin_authenticated";
const ADMIN_EXPIRES_KEY = "gp_admin_auth_expires";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "googlebot", content: "noindex, nofollow" },
      { title: "Admin Activity & CRM Dashboard — Guru Punvaanii" },
      {
        name: "description",
        content: "Admin portal for monitoring user activity logs, EOI applications, and CRM reports.",
      },
    ],
  }),
  component: AdminDashboardPage,
});

function AdminDashboardPage() {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authStep, setAuthStep] = useState<"email" | "otp">("email");
  const [adminEmail, setAdminEmail] = useState(AUTHORIZED_ADMIN_EMAIL);
  const [adminOtpDigits, setAdminOtpDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [authError, setAuthError] = useState("");
  const [isSendingOtp, setIsSendingOtp] = useState(false);
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Dashboard Data State
  const [activities, setActivities] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [publishedProjects, setPublishedProjects] = useState<any[]>([]);
  const [blockedUsers, setBlockedUsers] = useState<any[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Date>(new Date());
  
  // UI Tabs & Filters
  const [activeTab, setActiveTab] = useState<"activities" | "leads" | "users">("activities");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectFilter, setSelectedProjectFilter] = useState("all");
  const [selectedActionFilter, setSelectedActionFilter] = useState("all");
  const [toastMsg, setToastMsg] = useState<{ text: string; isError?: boolean } | null>(null);

  // User Journey Modal State
  const [selectedUserForJourney, setSelectedUserForJourney] = useState<string | null>(null);
  const [userJourneyEvents, setUserJourneyEvents] = useState<any[]>([]);
  const [isLoadingJourney, setIsLoadingJourney] = useState(false);

  // Confirmation Dialog State
  const [confirmAction, setConfirmAction] = useState<{
    type: "block" | "unblock" | "reset" | "clear_activities" | "delete_activity";
    contact: string;
    userName?: string;
    id?: string;
  } | null>(null);

  const showToast = (text: string, isError = false) => {
    setToastMsg({ text, isError });
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Check stored admin session on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const isAuth = localStorage.getItem(ADMIN_AUTH_KEY) === "true";
      const expiresAt = parseInt(localStorage.getItem(ADMIN_EXPIRES_KEY) || "0", 10);
      if (isAuth && Date.now() < expiresAt) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem(ADMIN_AUTH_KEY);
        localStorage.removeItem(ADMIN_EXPIRES_KEY);
        setIsAuthenticated(false);
      }
    }
  }, []);

  // OTP Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (isTimerActive && timerSeconds > 0) {
      interval = setInterval(() => setTimerSeconds((prev) => prev - 1), 1000);
    } else if (timerSeconds === 0) {
      setIsTimerActive(false);
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timerSeconds]);

  // Fetch Sanity Data (Activities, Leads, Published Projects, Blocked Users)
  const loadDashboardData = useCallback(async () => {
    setIsLoadingData(true);
    try {
      const [fetchedActivities, fetchedLeads, fetchedProjects, fetchedBlocked] = await Promise.all([
        fetchAllActivitiesFromSanity(400),
        fetchAllLeadsFromSanity(400),
        fetchPublishedProjectsFromSanity(),
        fetchBlockedUsersFromSanity(),
      ]);
      setActivities(fetchedActivities || []);
      setLeads(fetchedLeads || []);
      setPublishedProjects(fetchedProjects || []);
      setBlockedUsers(fetchedBlocked || []);
      setLastRefreshedAt(new Date());
    } catch (err) {
      console.error("Failed to load dashboard data:", err);
      showToast("Error loading data from Sanity", true);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  // Auto-fetch data on authentication & live polling every 15 seconds
  useEffect(() => {
    if (!isAuthenticated) return;
    loadDashboardData();

    const pollInterval = setInterval(() => {
      loadDashboardData();
    }, 15000);

    return () => clearInterval(pollInterval);
  }, [isAuthenticated, loadDashboardData]);

  // Open User Journey Modal and load chronological Clickstream history
  const handleOpenUserJourney = async (contact: string) => {
    if (!contact) return;
    setSelectedUserForJourney(contact);
    setIsLoadingJourney(true);
    try {
      const timeline = await fetchUserJourneyTimeline(contact);
      setUserJourneyEvents(timeline || []);
    } catch (e) {
      console.error("Error loading user journey:", e);
      showToast("Error loading user journey", true);
    } finally {
      setIsLoadingJourney(false);
    }
  };

  // Block User Handler
  const handleBlockUser = async (contact: string, userName?: string) => {
    try {
      const res = await blockUserInSanity(contact, userName, "Blocked by Administrator in Admin Dashboard");
      if (res.success) {
        showToast(`User ${contact} has been blocked successfully.`);
        await loadDashboardData();
      } else {
        showToast(res.message, true);
      }
    } catch (err) {
      showToast("Failed to block user", true);
    }
    setConfirmAction(null);
  };

  // Unblock User Handler
  const handleUnblockUser = async (contact: string) => {
    try {
      const res = await unblockUserInSanity(contact);
      if (res.success) {
        showToast(`User ${contact} unblocked successfully.`);
        await loadDashboardData();
      } else {
        showToast(res.message, true);
      }
    } catch (err) {
      showToast("Failed to unblock user", true);
    }
    setConfirmAction(null);
  };

  // Reset / Forget User Handler
  const handleResetUser = async (contact: string) => {
    try {
      const res = await forgetOrResetUserInSanity(contact);
      if (res.success) {
        showToast(res.message);
        if (selectedUserForJourney === contact) {
          setSelectedUserForJourney(null);
        }
        await loadDashboardData();
      } else {
        showToast(res.message, true);
      }
    } catch (err) {
      showToast("Failed to reset user", true);
    }
    setConfirmAction(null);
  };

  // Clear All User Activities Handler
  const handleClearAllActivities = async () => {
    try {
      const res = await deleteAllActivitiesFromSanity();
      if (res.success) {
        showToast(res.message);
        await loadDashboardData();
      } else {
        showToast(res.message, true);
      }
    } catch (e) {
      showToast("Failed to clear activities", true);
    }
    setConfirmAction(null);
  };

  // Delete Single Activity Log
  const handleDeleteSingleActivity = async (id: string) => {
    try {
      const res = await deleteSingleActivityFromSanity(id);
      if (res.success) {
        showToast("Activity log removed.");
        setActivities((prev) => prev.filter((a) => a._id !== id));
      } else {
        showToast(res.message, true);
      }
    } catch (e) {
      showToast("Failed to delete activity", true);
    }
    setConfirmAction(null);
  };

  // Handle Admin Send OTP (Dispatches real email to marketing.gurupunvaanii@gmail.com)
  const handleSendAdminOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    const clean = adminEmail.trim().toLowerCase();
    if (clean !== AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
      setAuthError(`Access Denied! Only authorized email "${AUTHORIZED_ADMIN_EMAIL}" is allowed.`);
      return;
    }

    setIsSendingOtp(true);
    setAdminOtpDigits(["", "", "", "", "", ""]);
    setTimerSeconds(30);
    setIsTimerActive(true);

    try {
      const res = await sendOtpEmail(clean, undefined, true);
      if (!res.success && res.error) {
        setAuthError(res.error || "Failed to send verification email");
        setIsSendingOtp(false);
        return;
      }
    } catch (err: any) {
      console.error("Error sending admin OTP:", err);
      setAuthError(err.message || "Failed to send verification code. Please try again.");
      setIsSendingOtp(false);
      return;
    }

    saveActivityToSanity({
      contact: clean,
      userName: "Marketing Admin",
      action: "Admin OTP Requested via Email",
      status: "success",
      details: "Real OTP verification email dispatched to inbox",
    });

    setIsSendingOtp(false);
    setAuthStep("otp");
    showToast(`Verification code sent to ${clean}! Please check your email inbox.`);
  };

  // Handle Admin OTP Digit change
  const handleOtpDigitChange = (index: number, val: string) => {
    if (val.length > 1) {
      const cleanNums = val.replace(/[^0-9]/g, "").slice(0, 6);
      if (cleanNums.length >= 6) {
        setAdminOtpDigits(cleanNums.split("").slice(0, 6));
        setAuthError("");
        const lastBox = document.getElementById("admin-otp-5");
        if (lastBox) (lastBox as HTMLInputElement).focus();
        return;
      }
      val = val[val.length - 1];
    }

    const copy = [...adminOtpDigits];
    copy[index] = val;
    setAdminOtpDigits(copy);
    setAuthError("");

    if (val && index < 5) {
      const next = document.getElementById(`admin-otp-${index + 1}`);
      if (next) (next as HTMLInputElement).focus();
    }
  };

  // Handle Admin Verify OTP (Strict real email OTP verification)
  const handleVerifyAdminOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    const fullOtp = adminOtpDigits.join("");
    if (fullOtp.length < 6) {
      setAuthError("Please enter all 6 digits of the OTP code received in your email");
      return;
    }

    setIsVerifyingOtp(true);
    setAuthError("");

    // 1. Check local session verification
    const localCheck = verifyOtpLocally(adminEmail, fullOtp, true);
    let isSuccess = localCheck.valid;

    // 2. Server verification fallback if needed
    if (!isSuccess) {
      try {
        const vRes = await fetch("/api/auth/verify-otp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: adminEmail.trim().toLowerCase(), otp: fullOtp }),
        });
        const contentType = vRes.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const vData = await vRes.json();
          if (vRes.ok && (vData.valid || vData.user)) {
            isSuccess = true;
          }
        }
      } catch (err) {
        console.error("Server verify fallback error:", err);
      }
    }

    if (!isSuccess) {
      setAuthError(localCheck.message || "Invalid or expired OTP code. Please check the code sent to your email.");
      saveActivityToSanity({
        contact: AUTHORIZED_ADMIN_EMAIL,
        userName: "Marketing Admin",
        action: "Admin OTP Verification Failed",
        status: "failed",
        details: `Invalid email OTP attempt`,
      });
      showToast("Invalid OTP code. Please check your email inbox.", true);
      setIsVerifyingOtp(false);
      return;
    }

    // Success: authorize admin for 1 hour
    const oneHourExpires = Date.now() + 3600 * 1000;
    if (typeof window !== "undefined") {
      localStorage.setItem(ADMIN_AUTH_KEY, "true");
      localStorage.setItem(ADMIN_EXPIRES_KEY, oneHourExpires.toString());
    }

    saveActivityToSanity({
      contact: AUTHORIZED_ADMIN_EMAIL,
      userName: "Marketing Admin",
      action: "Admin Authenticated via Email OTP",
      status: "success",
      details: "Marketing Admin verified real email OTP and accessed command center",
    });

    setIsVerifyingOtp(false);
    setIsAuthenticated(true);
    showToast("Email verified successfully! Admin portal opened.");
  };

  // Admin Logout
  const handleAdminLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(ADMIN_AUTH_KEY);
      localStorage.removeItem(ADMIN_EXPIRES_KEY);
    }
    setIsAuthenticated(false);
    setAuthStep("email");
    setAdminOtpDigits(["", "", "", "", "", ""]);
    showToast("Logged out of Admin Portal");
  };

  // Blocked user contacts set for quick lookup
  const blockedContactsSet = useMemo(() => {
    return new Set(
      blockedUsers
        .filter((b) => b.isBlocked)
        .map((b) => (b.contact || "").toLowerCase())
    );
  }, [blockedUsers]);

  // Unique Users List with Aggregated Metrics
  const uniqueUsersList = useMemo(() => {
    const map = new Map<string, {
      contact: string;
      userName: string;
      totalActivities: number;
      totalLeads: number;
      isBlocked: boolean;
      firstSeen: string;
      lastSeen: string;
      lastAction: string;
      lastProject: string;
    }>();

    // From activities
    activities.forEach((act) => {
      const contact = (act.contact || "").trim().toLowerCase();
      if (!contact || contact.includes("guest") || contact.includes("anonymous")) return;

      const existing = map.get(contact) || {
        contact: act.contact,
        userName: act.userName || "User",
        totalActivities: 0,
        totalLeads: 0,
        isBlocked: blockedContactsSet.has(contact),
        firstSeen: act.timestamp || act._createdAt,
        lastSeen: act.timestamp || act._createdAt,
        lastAction: act.action || "",
        lastProject: act.projectName || "",
      };

      existing.totalActivities += 1;
      if (act.userName && existing.userName === "User") existing.userName = act.userName;
      if (act.timestamp && new Date(act.timestamp) > new Date(existing.lastSeen)) {
        existing.lastSeen = act.timestamp;
        existing.lastAction = act.action;
        existing.lastProject = act.projectName || existing.lastProject;
      }
      map.set(contact, existing);
    });

    // From leads
    leads.forEach((l) => {
      const contact = (l.email || l.mobile || "").trim().toLowerCase();
      if (!contact) return;

      const existing = map.get(contact) || {
        contact: l.email || l.mobile,
        userName: l.fullName || "Applicant",
        totalActivities: 0,
        totalLeads: 0,
        isBlocked: blockedContactsSet.has(contact),
        firstSeen: l.submittedAt || l._createdAt,
        lastSeen: l.submittedAt || l._createdAt,
        lastAction: "EOI Lead Submitted",
        lastProject: l.projectName || "",
      };

      existing.totalLeads += 1;
      if (l.fullName) existing.userName = l.fullName;
      map.set(contact, existing);
    });

    // Also include explicitly blocked contacts even if they have no activity yet
    blockedUsers.forEach((b) => {
      const contact = (b.contact || "").trim().toLowerCase();
      if (!contact) return;
      if (!map.has(contact)) {
        map.set(contact, {
          contact: b.contact,
          userName: b.userName || "Restricted User",
          totalActivities: 0,
          totalLeads: 0,
          isBlocked: true,
          firstSeen: b.blockedAt || b._createdAt,
          lastSeen: b.blockedAt || b._createdAt,
          lastAction: "Blocked by Admin",
          lastProject: "N/A",
        });
      }
    });

    return Array.from(map.values()).sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime());
  }, [activities, leads, blockedContactsSet, blockedUsers]);

  // Filtered Activities
  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      const matchSearch =
        !searchQuery ||
        (act.contact || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (act.userName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (act.action || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (act.projectName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (act.details || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchProject =
        selectedProjectFilter === "all" ||
        (act.projectId || "").toLowerCase() === selectedProjectFilter.toLowerCase() ||
        (act.projectName || "").toLowerCase().includes(selectedProjectFilter.toLowerCase());

      const matchAction =
        selectedActionFilter === "all" ||
        (act.action || "").toLowerCase().includes(selectedActionFilter.toLowerCase());

      return matchSearch && matchProject && matchAction;
    });
  }, [activities, searchQuery, selectedProjectFilter, selectedActionFilter]);

  // Filtered Leads
  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const matchSearch =
        !searchQuery ||
        (lead.fullName || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.mobile || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.email || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.eoiReferenceNumber || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (lead.projectName || "").toLowerCase().includes(searchQuery.toLowerCase());

      const matchProject =
        selectedProjectFilter === "all" ||
        (lead.projectId || "").toLowerCase() === selectedProjectFilter.toLowerCase() ||
        (lead.projectName || "").toLowerCase().includes(selectedProjectFilter.toLowerCase());

      return matchSearch && matchProject;
    });
  }, [leads, searchQuery, selectedProjectFilter]);

  // Filtered Users List
  const filteredUsers = useMemo(() => {
    return uniqueUsersList.filter((u) => {
      if (!searchQuery) return true;
      const q = searchQuery.toLowerCase();
      return (
        u.contact.toLowerCase().includes(q) ||
        u.userName.toLowerCase().includes(q) ||
        u.lastAction.toLowerCase().includes(q) ||
        u.lastProject.toLowerCase().includes(q)
      );
    });
  }, [uniqueUsersList, searchQuery]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const totalLeadsCount = leads.length;
    const totalActivitiesCount = activities.length;
    const verifiedOtpsCount = activities.filter((a) =>
      (a.action || "").toLowerCase().includes("verified")
    ).length;
    const failedOtpsCount = activities.filter(
      (a) => a.status === "failed" || (a.action || "").toLowerCase().includes("failed")
    ).length;
    const uniqueUsersCount = uniqueUsersList.length;
    const blockedCount = blockedUsers.filter((b) => b.isBlocked).length;

    return {
      totalLeadsCount,
      totalActivitiesCount,
      verifiedOtpsCount,
      failedOtpsCount,
      uniqueUsersCount,
      blockedCount,
    };
  }, [leads, activities, uniqueUsersList, blockedUsers]);

  // Export Leads to CSV
  const handleExportCSV = () => {
    if (leads.length === 0) {
      showToast("No leads data available to export", true);
      return;
    }

    const headers = [
      "Reference Number",
      "Full Name",
      "Mobile",
      "Email",
      "Project Name",
      "Plot Size",
      "Source",
      "Partner Name",
      "PAN",
      "Aadhaar",
      "City",
      "Status",
      "Submitted At",
    ];

    const rows = filteredLeads.map((l) => [
      `"${l.eoiReferenceNumber || ""}"`,
      `"${l.fullName || ""}"`,
      `"${l.mobile || ""}"`,
      `"${l.email || ""}"`,
      `"${l.projectName || ""}"`,
      `"${l.plotSize || ""}"`,
      `"${l.sourceType || ""}"`,
      `"${l.partnerName || ""}"`,
      `"${l.pan || ""}"`,
      `"${l.aadhaar || ""}"`,
      `"${l.city || ""}"`,
      `"${l.status || "verified"}"`,
      `"${l.submittedAt || l._createdAt || ""}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Guru_Punvaanii_EOI_Leads_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("Leads exported to CSV successfully!");
  };

  // Print Report
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] font-lato text-slate-800 antialiased">
      {/* Toast Notification */}
      {toastMsg && (
        <div
          className={cn(
            "fixed bottom-6 left-1/2 -translate-x-1/2 z-[99999] px-6 py-3 rounded-lg text-xs sm:text-sm font-bold text-white shadow-2xl transition-all duration-300 animate-bounce flex items-center gap-2",
            toastMsg.isError
              ? "bg-gradient-to-r from-red-600 to-red-500 shadow-red-900/40"
              : "bg-gradient-to-r from-emerald-600 to-emerald-500 shadow-emerald-900/40"
          )}
        >
          <span>{toastMsg.isError ? "⚠️" : "✨"}</span>
          <span>{toastMsg.text}</span>
        </div>
      )}

      {/* Confirmation Action Modal */}
      {confirmAction && (
        <div className="fixed inset-0 z-[99999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3">
              <div className={cn(
                "size-10 rounded-full flex items-center justify-center shrink-0",
                confirmAction.type === "block" || confirmAction.type === "clear_activities" || confirmAction.type === "delete_activity"
                  ? "bg-red-100 text-red-600"
                  : confirmAction.type === "reset"
                  ? "bg-purple-100 text-purple-600"
                  : "bg-emerald-100 text-emerald-600"
              )}>
                {confirmAction.type === "block" ? (
                  <Ban className="size-5" />
                ) : confirmAction.type === "clear_activities" || confirmAction.type === "delete_activity" ? (
                  <Trash2 className="size-5" />
                ) : confirmAction.type === "reset" ? (
                  <RotateCcw className="size-5" />
                ) : (
                  <Check className="size-5" />
                )}
              </div>
              <div>
                <h3 className="font-bold text-base text-slate-900">
                  {confirmAction.type === "block"
                    ? "Block User Access"
                    : confirmAction.type === "clear_activities"
                    ? "Clear All Activity Audit Logs"
                    : confirmAction.type === "delete_activity"
                    ? "Delete Activity Record"
                    : confirmAction.type === "reset"
                    ? "Reset & Forget User History"
                    : "Unblock User Access"}
                </h3>
                <p className="text-xs text-slate-500">
                  Target: <strong className="text-slate-800">{confirmAction.contact}</strong>
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 bg-slate-50 p-3.5 rounded-lg border border-slate-200 leading-relaxed">
              {confirmAction.type === "block"
                ? "This user will be blocked from requesting OTP, logging in, or submitting EOI applications on any Guru Punvaanii project page."
                : confirmAction.type === "clear_activities"
                ? "Are you sure you want to clear all user clickstream and page navigation audit logs? All User Login Accounts, Credentials, and EOI Customer Leads will remain 100% safe and intact in Sanity."
                : confirmAction.type === "delete_activity"
                ? "This specific activity audit record will be deleted from Sanity."
                : confirmAction.type === "reset"
                ? "All historical clickstream activities, OTP logs, and previous EOI applications for this user will be permanently deleted from Sanity cloud."
                : "This user's login access will be restored immediately."}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (confirmAction.type === "block") handleBlockUser(confirmAction.contact, confirmAction.userName);
                  else if (confirmAction.type === "unblock") handleUnblockUser(confirmAction.contact);
                  else if (confirmAction.type === "reset") handleResetUser(confirmAction.contact);
                  else if (confirmAction.type === "clear_activities") handleClearAllActivities();
                  else if (confirmAction.type === "delete_activity" && confirmAction.id) handleDeleteSingleActivity(confirmAction.id);
                }}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold text-white cursor-pointer shadow-sm",
                  confirmAction.type === "block" || confirmAction.type === "clear_activities" || confirmAction.type === "delete_activity"
                    ? "bg-red-600 hover:bg-red-700"
                    : confirmAction.type === "reset"
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                )}
              >
                Confirm {confirmAction.type === "clear_activities" ? "Clear Activities" : confirmAction.type === "delete_activity" ? "Delete Log" : confirmAction.type === "block" ? "Block User" : confirmAction.type === "reset" ? "Reset" : "Unblock"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Clickstream Journey Modal */}
      {selectedUserForJourney && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-gradient-to-r from-[#8a6020] via-[#b8862e] to-[#8a6020] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Footprints className="size-5 text-white" />
                </div>
                <div>
                  <h3 className="font-playfair text-base sm:text-lg font-bold">
                    User Clickstream & Page Journey History
                  </h3>
                  <span className="text-xs text-amber-100 flex items-center gap-2">
                    <span>Contact: <strong>{selectedUserForJourney}</strong></span>
                    <span>•</span>
                    <span>{userJourneyEvents.length} Sequential Events</span>
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedUserForJourney(null)}
                className="size-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                title="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Modal Body: Stepper Timeline */}
            <div className="p-4 sm:p-6 flex-1 overflow-y-auto space-y-4 custom-scrollbar">
              {isLoadingJourney ? (
                <div className="p-12 text-center text-slate-500">
                  <RefreshCw className="size-8 animate-spin mx-auto mb-2 text-[#b8862e]" />
                  <p className="font-bold text-xs">Loading complete journey timeline from Sanity...</p>
                </div>
              ) : userJourneyEvents.length === 0 ? (
                <div className="p-12 text-center text-slate-400">
                  <Compass className="size-10 mx-auto mb-2 opacity-40" />
                  <p className="font-bold text-sm">No activity recorded for this user yet</p>
                </div>
              ) : (
                <div className="relative pl-6 border-l-2 border-amber-300 space-y-6">
                  {userJourneyEvents.map((evt, idx) => {
                    const isEoi = evt._type === "lead" || (evt.action || "").toLowerCase().includes("eoi");
                    const isOtp = (evt.action || "").toLowerCase().includes("otp");
                    const isTabView = (evt.action || "").toLowerCase().includes("tab");
                    const isLogout = (evt.action || "").toLowerCase().includes("logout");
                    const isFail = evt.status === "failed";

                    const timeStr = evt.timestamp || evt.submittedAt || evt._createdAt;

                    return (
                      <div key={evt._id || idx} className="relative group">
                        {/* Timeline Bullet */}
                        <div className={cn(
                          "absolute -left-[31px] top-1 size-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-xs border-2 border-white",
                          isFail
                            ? "bg-red-500"
                            : isEoi
                            ? "bg-amber-600"
                            : isOtp
                            ? "bg-emerald-600"
                            : isTabView
                            ? "bg-blue-500"
                            : isLogout
                            ? "bg-slate-500"
                            : "bg-[#b8862e]"
                        )}>
                          {idx + 1}
                        </div>

                        {/* Event Card */}
                        <div className="bg-slate-50 hover:bg-amber-50/40 p-3.5 rounded-xl border border-slate-200 transition-colors shadow-2xs space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                              {evt.action || (evt._type === "lead" ? "Submitted EOI Application" : "Event")}
                              {evt.projectName && (
                                <span className="bg-[#fdf6e3] text-[#8a6020] border border-[#c9a84c]/40 px-2 py-0.2 rounded text-[10px] font-bold">
                                  {evt.projectName}
                                </span>
                              )}
                            </span>
                            <span className="text-[11px] font-mono text-slate-500 font-semibold">
                              {timeStr ? new Date(timeStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "—"}
                              {" "}
                              ({timeStr ? new Date(timeStr).toLocaleDateString([], { month: "short", day: "numeric" }) : ""})
                            </span>
                          </div>

                          {evt.details && (
                            <div className="text-xs text-slate-600 font-mono bg-white p-2 rounded border border-slate-200/80">
                              {evt.details}
                            </div>
                          )}

                          {evt._type === "lead" && (
                            <div className="text-xs text-[#8a6020] bg-amber-50 p-2 rounded border border-amber-200 font-semibold space-y-1">
                              <div>EOI Ref: <strong>{evt.eoiReferenceNumber || "N/A"}</strong> | Plot: {evt.plotSize}</div>
                              <div>Applicant: {evt.fullName} | City: {evt.city || "Bengaluru"}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2">
                {blockedContactsSet.has(selectedUserForJourney.toLowerCase()) ? (
                  <button
                    onClick={() => setConfirmAction({ type: "unblock", contact: selectedUserForJourney })}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
                  >
                    <Check className="size-3.5" />
                    <span>Unblock User</span>
                  </button>
                ) : (
                  <button
                    onClick={() => setConfirmAction({ type: "block", contact: selectedUserForJourney })}
                    className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
                  >
                    <Ban className="size-3.5" />
                    <span>Block Login Access</span>
                  </button>
                )}

                <button
                  onClick={() => setConfirmAction({ type: "reset", contact: selectedUserForJourney })}
                  className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Reset & Forget User</span>
                </button>
              </div>

              <button
                onClick={() => setSelectedUserForJourney(null)}
                className="px-4 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1. ADMIN AUTHENTICATION SCREEN (Strictly Real Email OTP)     */}
      {/* ============================================================ */}
      {!isAuthenticated ? (
        <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#1a1a1a] via-[#2c2416] to-[#121212]">
          <div className="w-full max-w-md bg-white border-2 border-[#c9a84c] rounded-2xl shadow-[0_20px_70px_rgba(0,0,0,0.5)] overflow-hidden animate-fadeIn">
            {/* Top Gold Header */}
            <div className="bg-gradient-to-r from-[#8a6020] via-[#b8862e] to-[#8a6020] p-6 text-center text-white relative">
              <div className="size-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mx-auto mb-2 shadow-inner">
                <ShieldCheck className="size-6 text-[#fdf6e3]" />
              </div>
              <h1 className="font-playfair text-xl font-bold tracking-wide">
                Guru Punvaanii Properties
              </h1>
              <p className="text-[11px] font-semibold text-[#fdf0c5] uppercase tracking-widest mt-0.5">
                Marketing Admin & Activity Portal
              </p>
            </div>

            <div className="p-6 sm:p-8">
              {authStep === "email" ? (
                <form onSubmit={handleSendAdminOTP} className="space-y-4">
                  <div className="text-center mb-4">
                    <h2 className="font-bold text-base text-slate-800">Admin Email Verification</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Enter the authorized marketing email to receive a secure login OTP code.
                    </p>
                  </div>

                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-600 mb-1">
                      Authorized Email Address <span className="text-red-600">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={adminEmail}
                        onChange={(e) => {
                          setAdminEmail(e.target.value);
                          setAuthError("");
                        }}
                        placeholder="marketing.gurupunvaanii@gmail.com"
                        className={cn(
                          "w-full px-3.5 py-2.5 rounded-lg border-1.5 bg-slate-50 text-sm outline-none transition-all",
                          authError ? "border-red-500 bg-red-50" : "border-slate-300 focus:border-[#b8862e] focus:bg-white"
                        )}
                      />
                      <Mail className="absolute right-3 top-3 size-4 text-slate-400" />
                    </div>
                  </div>

                  {authError && (
                    <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-center text-xs text-red-700 font-semibold">
                      ⚠️ {authError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSendingOtp}
                    className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 active:translate-y-1 transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSendingOtp ? (
                      <>
                        <RefreshCw className="size-4 animate-spin" />
                        <span>Sending OTP Email...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Login OTP to Email</span>
                        <ArrowRight className="size-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyAdminOTP} className="space-y-5">
                  <div className="text-center">
                    <h2 className="font-bold text-base text-slate-800">Enter Email Verification OTP</h2>
                    <p className="text-xs text-slate-500 mt-1">
                      Please enter the 6-digit code sent to <strong>{adminEmail}</strong>
                    </p>
                  </div>

                  {/* 6 Digit Grid */}
                  <div className="flex justify-center gap-2">
                    {adminOtpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`admin-otp-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpDigitChange(idx, e.target.value)}
                        className={cn(
                          "size-11 sm:size-12 text-center text-xl font-extrabold font-playfair rounded-lg border-2 bg-slate-50 text-slate-900 shadow-sm outline-none transition-all",
                          authError
                            ? "border-red-500 bg-red-50 text-red-700"
                            : digit
                            ? "border-[#b8862e] bg-amber-50/40 text-[#8a6020]"
                            : "border-slate-300 focus:border-[#b8862e] focus:bg-white"
                        )}
                      />
                    ))}
                  </div>

                  {authError && (
                    <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-center text-xs text-red-700 font-semibold">
                      ⚠️ {authError}
                    </div>
                  )}

                  {/* Resend */}
                  <div className="text-center text-xs text-slate-500">
                    {isTimerActive ? (
                      <span>Resend code in <strong className="text-[#b8862e]">{timerSeconds}s</strong></span>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSendAdminOTP}
                        className="text-[#b8862e] font-bold underline hover:text-[#8a6020] cursor-pointer"
                      >
                        Resend OTP Code
                      </button>
                    )}
                  </div>

                  <div className="pt-2 space-y-2">
                    <button
                      type="submit"
                      disabled={isVerifyingOtp}
                      className="w-full py-3 rounded-lg bg-gradient-to-b from-[#d4a84b] via-[#b8862e] to-[#a07025] text-white font-bold text-xs uppercase tracking-wider shadow-md hover:-translate-y-0.5 active:translate-y-1 transition-all disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isVerifyingOtp ? (
                        <>
                          <RefreshCw className="size-4 animate-spin" />
                          <span>Verifying Email OTP...</span>
                        </>
                      ) : (
                        <span>Verify & Open Dashboard</span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthStep("email")}
                      className="w-full py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      ← Change Email
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* ============================================================ */
        /* 2. AUTHENTICATED ADMIN USER ACTIVITY & CRM REPORT DASHBOARD */
        /* ============================================================ */
        <div className="min-h-screen flex flex-col">
          {/* Top Admin Navigation Bar */}
          <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs px-4 sm:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
                src={guruPunvaaniiLogoPng}
                alt="Guru Punvaanii"
                width={1000}
                height={585}
                className="h-11 sm:h-12 w-auto object-contain"
              />
              <div className="hidden sm:block h-6 w-px bg-slate-200" />
              <div>
                <span className="font-playfair text-base font-bold text-slate-900 block leading-tight">
                  Marketing Activity & CRM Command Center
                </span>
                <span className="text-[10.5px] font-semibold text-emerald-700 flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live Sanity Cloud Sync (Polling every 15s)</span>
                </span>
              </div>
            </div>

            {/* Admin Profile & Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="hidden md:flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg text-xs font-bold text-[#8a6020]">
                <ShieldCheck className="size-4 text-[#b8862e]" />
                <span>marketing.gurupunvaanii@gmail.com</span>
              </div>

              <button
                onClick={() => loadDashboardData()}
                disabled={isLoadingData}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50 shadow-2xs"
                title="Refresh latest data"
              >
                <RefreshCw className={cn("size-3.5", isLoadingData && "animate-spin")} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              <button
                onClick={handleExportCSV}
                className="px-3 py-1.5 rounded-lg border border-[#c9a84c] bg-[#fdf6e3] text-xs font-bold text-[#8a6020] hover:bg-[#f8eabd] transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title="Download CSV report"
              >
                <Download className="size-3.5" />
                <span className="hidden sm:inline">Export CSV</span>
              </button>

              <button
                onClick={handlePrint}
                className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title="Print Report"
              >
                <Printer className="size-3.5" />
                <span className="hidden sm:inline">Print</span>
              </button>

              <button
                onClick={handleAdminLogout}
                className="px-3 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs font-bold text-red-600 hover:bg-red-100 transition-all flex items-center gap-1.5 cursor-pointer"
                title="Logout"
              >
                <LogOut className="size-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </header>

          {/* Main Dashboard Body */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-8 space-y-6">
            
            {/* KPI METRIC CARDS ROW */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {/* Metric 1 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Total EOI Leads</span>
                  <div className="size-7 rounded-lg bg-amber-100 text-[#b8862e] flex items-center justify-center">
                    <FileText className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-playfair">
                    {metrics.totalLeadsCount}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                    Verified in Sanity
                  </span>
                </div>
              </div>

              {/* Metric 2 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Total Activities</span>
                  <div className="size-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <Activity className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-playfair">
                    {metrics.totalActivitiesCount}
                  </span>
                  <span className="text-[10px] text-blue-600 font-bold block mt-0.5">
                    Live Audit Events
                  </span>
                </div>
              </div>

              {/* Metric 3 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Verified OTPs</span>
                  <div className="size-7 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 font-playfair">
                    {metrics.verifiedOtpsCount}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-bold block mt-0.5">
                    Authentications
                  </span>
                </div>
              </div>

              {/* Metric 4 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Unique Users</span>
                  <div className="size-7 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                    <User className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-purple-700 font-playfair">
                    {metrics.uniqueUsersCount}
                  </span>
                  <span className="text-[10px] text-purple-600 font-bold block mt-0.5">
                    Engaged Contacts
                  </span>
                </div>
              </div>

              {/* Metric 5 */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Failed OTPs</span>
                  <div className="size-7 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                    <AlertTriangle className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-red-600 font-playfair">
                    {metrics.failedOtpsCount}
                  </span>
                  <span className="text-[10px] text-red-500 font-bold block mt-0.5">
                    Wrong attempts
                  </span>
                </div>
              </div>

              {/* Metric 6 - Blocked Users */}
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase font-bold text-slate-500">Blocked Users</span>
                  <div className="size-7 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center">
                    <Ban className="size-4" />
                  </div>
                </div>
                <div className="mt-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-rose-600 font-playfair">
                    {metrics.blockedCount}
                  </span>
                  <span className="text-[10px] text-rose-600 font-bold block mt-0.5">
                    Access Restricted
                  </span>
                </div>
              </div>
            </div>

            {/* TAB SELECTOR & FILTER TOOLBAR */}
            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-4">
              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setActiveTab("activities")}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2",
                      activeTab === "activities"
                        ? "bg-[#b8862e] text-white shadow-md shadow-[#b8862e]/25"
                        : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <Activity className="size-3.5" />
                    <span>Live Activity Tracker ({filteredActivities.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("leads")}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2",
                      activeTab === "leads"
                        ? "bg-[#b8862e] text-white shadow-md shadow-[#b8862e]/25"
                        : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <FileText className="size-3.5" />
                    <span>EOI Leads CRM ({filteredLeads.length})</span>
                  </button>

                  <button
                    onClick={() => setActiveTab("users")}
                    className={cn(
                      "px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2",
                      activeTab === "users"
                        ? "bg-purple-700 text-white shadow-md shadow-purple-700/25"
                        : "text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    <ShieldAlert className="size-3.5" />
                    <span>User Control & Access ({filteredUsers.length})</span>
                  </button>
                </div>

                <div className="text-xs text-slate-400 font-semibold">
                  Last updated: {lastRefreshedAt.toLocaleTimeString()}
                </div>
              </div>

              {/* Filters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Search box */}
                <div className="relative">
                  <Search className="absolute left-3 top-2.5 size-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, phone, email, event, URL..."
                    className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:border-[#b8862e] outline-none transition-colors"
                  />
                </div>

                {/* Published Projects Filter (Dynamically fetched from Sanity) */}
                <div className="relative">
                  <Building2 className="absolute left-3 top-2.5 size-4 text-slate-400" />
                  <select
                    value={selectedProjectFilter}
                    onChange={(e) => setSelectedProjectFilter(e.target.value)}
                    className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:border-[#b8862e] outline-none transition-colors appearance-none cursor-pointer font-medium"
                  >
                    <option value="all">All Live / Published Projects ({publishedProjects.length || "All"})</option>
                    {publishedProjects.map((p) => {
                      const idVal = (p.experienceUrl ? p.experienceUrl.replace("/", "") : p._id.replace("project-", "")).toLowerCase();
                      return (
                        <option key={p._id} value={idVal}>
                          {p.name} {p.location ? `(${p.location})` : ""} — Published
                        </option>
                      );
                    })}
                    {publishedProjects.length === 0 && (
                      <>
                        <option value="ernika">Guru Punvaanii Ernika</option>
                        <option value="ekansh">Guru Punvaanii Ekansh</option>
                        <option value="exotica">Guru Punvaanii Exotica</option>
                        <option value="ananda">Guru Punvaanii Ananda</option>
                        <option value="aashiyana">Guru Punvaanii Aashiyana</option>
                        <option value="aarush">Guru Punvaanii Aarush</option>
                      </>
                    )}
                  </select>
                </div>

                {/* Action Type Filter or Metrics */}
                {activeTab === "activities" ? (
                  <div className="relative">
                    <Filter className="absolute left-3 top-2.5 size-4 text-slate-400" />
                    <select
                      value={selectedActionFilter}
                      onChange={(e) => setSelectedActionFilter(e.target.value)}
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 text-xs bg-slate-50 focus:bg-white focus:border-[#b8862e] outline-none transition-colors appearance-none cursor-pointer"
                    >
                      <option value="all">All Event Actions</option>
                      <option value="Navigated to Tab">Tab Views / Plot Availability</option>
                      <option value="Visited Page">Page Visits / URLs</option>
                      <option value="OTP Verified">OTP Verifications</option>
                      <option value="OTP Requested">OTP Requests</option>
                      <option value="User Logged In">User Logins</option>
                      <option value="User Logged Out">User Logouts</option>
                      <option value="Submitted EOI">EOI Submissions</option>
                      <option value="Blocked">Admin Block Events</option>
                      <option value="failed">Failed Actions / OTP</option>
                    </select>
                  </div>
                ) : activeTab === "leads" ? (
                  <div className="flex items-center justify-end">
                    <span className="text-xs font-bold text-[#8a6020]">
                      Showing {filteredLeads.length} of {leads.length} Applications
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center justify-end">
                    <span className="text-xs font-bold text-purple-700">
                      Managing {filteredUsers.length} Unique Users
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* ============================================================ */}
            {/* TAB 1: USER ACTIVITY STREAM & AUDIT LOGS */}
            {/* ============================================================ */}
            {activeTab === "activities" && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                {/* Header with Clear All Activities Action */}
                <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-2">
                      <Activity className="size-4 text-[#b8862e]" />
                      <span>Real-Time Activity Audit Trail ({filteredActivities.length})</span>
                    </h3>
                    <span className="text-[11px] text-slate-500 hidden sm:inline">• Live logs from Sanity cloud</span>
                  </div>

                  {filteredActivities.length > 0 && (
                    <button
                      onClick={() => setConfirmAction({ type: "clear_activities", contact: "all user activities" })}
                      className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
                      title="Clear all user activity audit logs (keeps login details and leads safe)"
                    >
                      <Trash2 className="size-3.5 text-red-600" />
                      <span>Clear All Activities</span>
                    </button>
                  )}
                </div>

                {filteredActivities.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    <Activity className="size-10 mx-auto mb-2 opacity-40" />
                    <p className="font-bold text-sm">No activity logs found</p>
                    <p className="text-xs text-slate-400 mt-1">Activities will appear automatically when users browse or verify OTP.</p>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {filteredActivities.map((act, index) => {
                      const isFailed = act.status === "failed" || (act.action || "").toLowerCase().includes("failed");
                      const isEoi = (act.action || "").toLowerCase().includes("eoi");
                      const isOtpSuccess = (act.action || "").toLowerCase().includes("verified");
                      const isBlocked = blockedContactsSet.has((act.contact || "").toLowerCase());

                      return (
                        <div
                          key={act._id || index}
                          className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                "size-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold shadow-2xs",
                                isFailed
                                  ? "bg-red-100 text-red-600 border border-red-200"
                                  : isEoi
                                  ? "bg-amber-100 text-[#8a6020] border border-[#c9a84c]"
                                  : isOtpSuccess
                                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                                  : "bg-blue-50 text-blue-700 border border-blue-200"
                              )}
                            >
                              {isFailed ? "⚠️" : isEoi ? "📝" : isOtpSuccess ? "✓" : "👁️"}
                            </div>

                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-bold text-xs text-slate-900">
                                  {act.action || "Action"}
                                </span>

                                <span
                                  className={cn(
                                    "px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase",
                                    isFailed
                                      ? "bg-red-100 text-red-700"
                                      : isEoi
                                      ? "bg-amber-100 text-amber-900 border border-amber-300"
                                      : isOtpSuccess
                                      ? "bg-emerald-100 text-emerald-800"
                                      : "bg-slate-100 text-slate-700"
                                  )}
                                >
                                  {act.status || "success"}
                                </span>

                                {act.projectName && (
                                  <span className="bg-[#fdf6e3] text-[#8a6020] border border-[#c9a84c]/40 px-2 py-0.5 rounded text-[10.5px] font-bold">
                                    {act.projectName}
                                  </span>
                                )}

                                {isBlocked && (
                                  <span className="bg-red-100 text-red-700 border border-red-300 px-2 py-0.5 rounded text-[10px] font-extrabold flex items-center gap-1">
                                    <Ban className="size-2.5" />
                                    BLOCKED USER
                                  </span>
                                )}
                              </div>

                              <div className="text-xs text-slate-600 leading-relaxed font-mono">
                                {act.details || "No metadata"}
                              </div>

                              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 font-medium">
                                <span className="flex items-center gap-1">
                                  <User className="size-3 text-slate-400" />
                                  <strong>{act.userName || "User"}</strong> ({act.contact || "N/A"})
                                </span>

                                {act.contact && !act.contact.includes("Guest") && (
                                  <button
                                    onClick={() => handleOpenUserJourney(act.contact)}
                                    className="text-[#b8862e] hover:text-[#8a6020] font-bold underline cursor-pointer flex items-center gap-1"
                                    title="View entire click history for this user"
                                  >
                                    <Footprints className="size-3" />
                                    <span>View Click Journey</span>
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Timestamp & Actions */}
                          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0">
                            <div className="text-left sm:text-right">
                              <span className="text-xs font-bold text-slate-700 block font-mono">
                                {act.timestamp
                                  ? new Date(act.timestamp).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                      second: "2-digit",
                                    })
                                  : new Date(act._createdAt).toLocaleTimeString()}
                              </span>
                              <span className="text-[10px] text-slate-400 block font-medium">
                                {act.timestamp
                                  ? new Date(act.timestamp).toLocaleDateString([], {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                    })
                                  : new Date(act._createdAt).toLocaleDateString()}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {act.contact && !act.contact.includes("Guest") && (
                                isBlocked ? (
                                  <button
                                    onClick={() => setConfirmAction({ type: "unblock", contact: act.contact })}
                                    className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-300 text-[10px] font-bold hover:bg-emerald-100 cursor-pointer"
                                    title="Unblock this user"
                                  >
                                    Unblock
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => setConfirmAction({ type: "block", contact: act.contact, userName: act.userName })}
                                    className="px-2 py-0.5 rounded bg-red-50 text-red-600 border border-red-200 text-[10px] font-bold hover:bg-red-100 cursor-pointer"
                                    title="Block this user from logging in"
                                  >
                                    Block
                                  </button>
                                )
                              )}

                              {/* Single Activity Delete */}
                              <button
                                onClick={() => setConfirmAction({ type: "delete_activity", contact: act.action || "Log", id: act._id })}
                                className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                                title="Delete this activity log from Sanity"
                              >
                                <Trash2 className="size-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 2: EOI LEADS & APPLICATIONS CRM REPORT */}
            {/* ============================================================ */}
            {activeTab === "leads" && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-2">
                    <FileText className="size-4 text-[#b8862e]" />
                    <span>EOI Application Records ({filteredLeads.length})</span>
                  </h3>
                  <button
                    onClick={handleExportCSV}
                    className="px-3 py-1 rounded bg-[#b8862e] text-white text-xs font-bold hover:bg-[#8a6020] transition-colors cursor-pointer flex items-center gap-1.5 shadow-2xs"
                  >
                    <Download className="size-3" />
                    <span>Download CSV Spreadsheet</span>
                  </button>
                </div>

                {filteredLeads.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    <FileText className="size-10 mx-auto mb-2 opacity-40" />
                    <p className="font-bold text-sm">No EOI Leads Found</p>
                    <p className="text-xs text-slate-400 mt-1">Applications submitted on the portal will appear here in real-time.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100/70 border-b border-slate-200 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-600">
                          <th className="p-3.5">Ref No</th>
                          <th className="p-3.5">Applicant Name</th>
                          <th className="p-3.5">Contact (Mobile & Email)</th>
                          <th className="p-3.5">Project</th>
                          <th className="p-3.5">Plot Size</th>
                          <th className="p-3.5">Source</th>
                          <th className="p-3.5">Verification</th>
                          <th className="p-3.5">Submitted On</th>
                          <th className="p-3.5 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredLeads.map((lead, idx) => {
                          const contact = lead.email || lead.mobile || "";
                          const isBlocked = blockedContactsSet.has(contact.toLowerCase());

                          return (
                            <tr key={lead._id || idx} className="hover:bg-amber-50/40 transition-colors">
                              <td className="p-3.5 font-mono font-bold text-[#8a6020]">
                                {lead.eoiReferenceNumber || "N/A"}
                              </td>
                              <td className="p-3.5 font-bold text-slate-900">
                                {lead.fullName || "Applicant"}
                                {lead.city && <span className="block text-[10px] text-slate-400 font-normal">{lead.city}, {lead.state || "KA"}</span>}
                              </td>
                              <td className="p-3.5">
                                <span className="font-semibold text-slate-800 block">{lead.mobile || "—"}</span>
                                <span className="text-[11px] text-slate-500 font-mono block">{lead.email || "—"}</span>
                              </td>
                              <td className="p-3.5">
                                <span className="bg-[#fdf6e3] text-[#8a6020] border border-[#c9a84c]/40 px-2 py-0.5 rounded text-[11px] font-bold">
                                  {lead.projectName || "Ernika"}
                                </span>
                              </td>
                              <td className="p-3.5 font-semibold text-slate-700">
                                {lead.plotSize || "Standard"}
                              </td>
                              <td className="p-3.5">
                                <span className="capitalize text-slate-700 font-medium">
                                  {lead.sourceType || "Direct"}
                                </span>
                                {lead.partnerName && (
                                  <span className="text-[10px] text-[#8a6020] block font-bold">CP: {lead.partnerName}</span>
                                )}
                              </td>
                              <td className="p-3.5">
                                <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">
                                  <CheckCircle2 className="size-3 text-emerald-600" />
                                  <span>OTP Verified</span>
                                </span>
                              </td>
                              <td className="p-3.5 text-slate-500 font-mono text-[11px]">
                                {lead.submittedAt
                                  ? new Date(lead.submittedAt).toLocaleDateString([], {
                                      month: "short",
                                      day: "numeric",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : "Recent"}
                              </td>
                              <td className="p-3.5 text-right">
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    onClick={() => handleOpenUserJourney(contact)}
                                    className="px-2 py-1 bg-amber-50 text-[#8a6020] hover:bg-amber-100 border border-[#c9a84c]/50 rounded text-[10.5px] font-bold transition-colors cursor-pointer flex items-center gap-1"
                                    title="View User Journey History"
                                  >
                                    <Footprints className="size-3" />
                                    <span>Journey</span>
                                  </button>
                                  {isBlocked ? (
                                    <button
                                      onClick={() => setConfirmAction({ type: "unblock", contact })}
                                      className="px-2 py-1 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-300 rounded text-[10.5px] font-bold cursor-pointer"
                                    >
                                      Unblock
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => setConfirmAction({ type: "block", contact, userName: lead.fullName })}
                                      className="px-2 py-1 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded text-[10.5px] font-bold cursor-pointer"
                                    >
                                      Block
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ============================================================ */}
            {/* TAB 3: USER CONTROL & ACCESS MANAGEMENT (Block, Reset, Forget) */}
            {/* ============================================================ */}
            {activeTab === "users" && (
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs space-y-4">
                <div className="p-4 bg-slate-50/80 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-xs uppercase tracking-wider text-purple-900 flex items-center gap-2">
                      <ShieldAlert className="size-4 text-purple-700" />
                      <span>User Access Control & Journey Management</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Block unwanted users from logging in, view full chronological clickstreams, or reset/forget user histories.
                    </p>
                  </div>
                  <span className="text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
                    {filteredUsers.length} Unique Users Registered
                  </span>
                </div>

                {filteredUsers.length === 0 ? (
                  <div className="p-12 text-center text-slate-400">
                    <User className="size-10 mx-auto mb-2 opacity-40" />
                    <p className="font-bold text-sm">No users found</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-100/70 border-b border-slate-200 text-[10.5px] font-extrabold uppercase tracking-wider text-slate-600">
                          <th className="p-3.5">User Identity</th>
                          <th className="p-3.5">Contact (Mobile/Email)</th>
                          <th className="p-3.5">Access Status</th>
                          <th className="p-3.5">Total Activities</th>
                          <th className="p-3.5">EOI Submitted</th>
                          <th className="p-3.5">Last Active Event</th>
                          <th className="p-3.5 text-right">User Control Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredUsers.map((usr, idx) => (
                          <tr key={usr.contact || idx} className="hover:bg-purple-50/30 transition-colors">
                            <td className="p-3.5 font-bold text-slate-900">
                              <div className="flex items-center gap-2">
                                <div className="size-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs shrink-0">
                                  {usr.userName.charAt(0).toUpperCase()}
                                </div>
                                <span>{usr.userName}</span>
                              </div>
                            </td>
                            <td className="p-3.5 font-mono text-slate-700 font-semibold">
                              {usr.contact}
                            </td>
                            <td className="p-3.5">
                              {usr.isBlocked ? (
                                <span className="inline-flex items-center gap-1 bg-red-100 text-red-700 border border-red-300 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                  <Ban className="size-2.5" />
                                  <span>BLOCKED</span>
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase">
                                  <Check className="size-2.5" />
                                  <span>ACTIVE ACCESS</span>
                                </span>
                              )}
                            </td>
                            <td className="p-3.5 font-bold text-blue-700">
                              {usr.totalActivities} events
                            </td>
                            <td className="p-3.5 font-bold text-[#8a6020]">
                              {usr.totalLeads > 0 ? (
                                <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded text-[10.5px]">
                                  {usr.totalLeads} Lead(s)
                                </span>
                              ) : (
                                <span className="text-slate-400 font-normal">None</span>
                              )}
                            </td>
                            <td className="p-3.5">
                              <span className="font-semibold text-slate-700 block truncate max-w-[180px]">{usr.lastAction}</span>
                              <span className="text-[10px] text-slate-400 font-mono block">
                                {usr.lastSeen ? new Date(usr.lastSeen).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "—"}
                              </span>
                            </td>
                            <td className="p-3.5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                {/* View Journey */}
                                <button
                                  onClick={() => handleOpenUserJourney(usr.contact)}
                                  className="px-2.5 py-1 bg-amber-50 text-[#8a6020] hover:bg-amber-100 border border-[#c9a84c]/60 rounded-md text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                                  title="View complete clickstream & path"
                                >
                                  <Footprints className="size-3" />
                                  <span>Journey</span>
                                </button>

                                {/* Block / Unblock Toggle */}
                                {usr.isBlocked ? (
                                  <button
                                    onClick={() => setConfirmAction({ type: "unblock", contact: usr.contact })}
                                    className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                                    title="Unblock user"
                                  >
                                    <Check className="size-3" />
                                    <span>Unblock</span>
                                  </button>
                                ) : (
                                  <button
                                    onClick={() => setConfirmAction({ type: "block", contact: usr.contact, userName: usr.userName })}
                                    className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-md text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                                    title="Block login and OTP access"
                                  >
                                    <Ban className="size-3" />
                                    <span>Block</span>
                                  </button>
                                )}

                                {/* Reset / Forget User */}
                                <button
                                  onClick={() => setConfirmAction({ type: "reset", contact: usr.contact })}
                                  className="px-2.5 py-1 bg-purple-100 hover:bg-purple-200 text-purple-800 border border-purple-300 rounded-md text-[11px] font-bold transition-colors cursor-pointer flex items-center gap-1 shadow-2xs"
                                  title="Reset & Wipe user logs and history"
                                >
                                  <RotateCcw className="size-3" />
                                  <span>Reset</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

          </main>
        </div>
      )}
    </div>
  );
}
