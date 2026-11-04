import React, { useState, useEffect } from "react";
import { X, Mail, ArrowRight, Home, ShieldCheck, KeyRound, Edit2, RotateCw, Sparkles } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { trackEvent } from "@/lib/tracking";
import { sendOtpEmail, verifyOtpLocally } from "@/lib/email-service";
import { saveActivityToSanity } from "@/lib/sanity";

type Step = "input" | "otp";

export function AuthModal({
  isOpen,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) {
  const { setSession, setIsSessionExpired, isSessionExpired } = useAuth();
  const [step, setStep] = useState<Step>("input");
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Computed full email strictly restricted to @gurupunvaanii.com
  const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const fullEmail = cleanUsername ? `${cleanUsername}@gurupunvaanii.com` : "";

  // Reset or initialize on open
  useEffect(() => {
    if (isOpen) {
      setError("");
      setLoading(false);
      setOtp("");
    }
  }, [isOpen]);

  // Resend countdown timer
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  if (!isOpen) return null;

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    // Auto-strip domain if user pastes full email or types @
    if (val.includes("@")) {
      val = val.split("@")[0];
    }
    setUsername(val);
    if (error) setError("");
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cleanUsername) {
      setError("Please enter your username/ID");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const result = await sendOtpEmail(fullEmail);
      if (!result.success) {
        setError(result.message || "Failed to send OTP. Please try again.");
      } else {
        trackEvent("otp_sent", { contact: fullEmail });
        saveActivityToSanity({
          contact: fullEmail,
          action: "OTP Requested",
          status: "success",
          details: `Sent OTP verification code to ${fullEmail}`,
        });
        setStep("otp");
        setResendTimer(30);
      }
    } catch (err: any) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOtp = otp.trim();
    if (cleanOtp.length !== 6) {
      setError("Please enter the complete 6-digit OTP code");
      return;
    }

    setError("");
    setLoading(true);
    try {
      // 1. Check client session storage for locally stored/generated OTP
      const localCheck = verifyOtpLocally(fullEmail, cleanOtp);
      let isValid = localCheck.valid;

      // 2. Server verification fallback for PHP / Node backend
      if (!isValid) {
        try {
          const res = await fetch("/api/auth/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: fullEmail, otp: cleanOtp }),
          });
          const contentType = res.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await res.json();
            if (res.ok && (data.valid || data.success || data.user)) {
              isValid = true;
            }
          }
        } catch (err) {
          console.warn("Server verify endpoint fallback error:", err);
        }
      }

      if (!isValid) {
        setError(localCheck.message || "Invalid or expired OTP code. Please check the code sent to your email.");
        saveActivityToSanity({
          contact: fullEmail,
          action: "OTP Verification Failed",
          status: "failed",
          details: `Entered OTP ${cleanOtp}`,
        });
      } else {
        const rawName = cleanUsername.replace(/[._-]/g, " ");
        const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
        const verifiedUser = {
          id: `usr_${Date.now()}`,
          name: formattedName || "Guru Punvaanii User",
          email: fullEmail,
          emailVerified: true,
        };
        const authToken = `token_${Date.now()}_${Math.random().toString(36).substring(2)}`;
        
        setSession(authToken, verifiedUser, 3600);
        setIsSessionExpired(false);
        trackEvent("otp_verified", { contact: fullEmail, userName: verifiedUser.name });
        saveActivityToSanity({
          contact: fullEmail,
          userName: verifiedUser.name,
          action: "OTP Verified Successfully",
          status: "success",
          details: "User verified OTP and unlocked Plot Availability experience",
        });
        onSuccess();
      }
    } catch (err: any) {
      setError(err.message || "Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fadeIn">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] border border-amber-500/20 overflow-hidden relative">
        {/* Subtle decorative gold top bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

        <div className="relative p-6 sm:p-8">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all cursor-pointer"
            title="Close"
          >
            <X className="size-5" />
          </button>

          {/* Header */}
          <div className="text-center mb-6">
            <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 border border-amber-500/20 shadow-xs">
              {step === "input" ? (
                <ShieldCheck className="size-6 text-[#b8862e]" />
              ) : (
                <KeyRound className="size-6 text-[#b8862e]" />
              )}
            </div>

            <h2 className="text-2xl font-bold font-playfair text-[#1a1a1a] tracking-tight">
              {step === "input" ? "Authorized Access" : "Enter Verification Code"}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xs mx-auto">
              {step === "input"
                ? "Enter your Guru Punvaanii workspace handle to receive your login OTP."
                : "Enter the 6-digit code sent to your official email."}
            </p>
          </div>

          {/* 1-Hour Session Expired Alert */}
          {isSessionExpired && (
            <div className="mb-4 p-3 bg-amber-50/90 border border-amber-300 rounded-xl text-xs text-amber-900 font-semibold flex items-start gap-2 shadow-xs">
              <span className="text-base leading-none">⏳</span>
              <div>
                <span className="font-bold block">1-Hour Session Expired</span>
                <span className="text-amber-800 font-normal">
                  Your session has timed out. Please verify your OTP to continue.
                </span>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 text-xs sm:text-sm rounded-xl border border-red-200 flex items-start gap-2 font-medium">
              <span className="text-red-500 font-bold">•</span>
              <span>{error}</span>
            </div>
          )}

          {/* Step 1: Username Input with fixed @gurupunvaanii.com */}
          {step === "input" && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Official Email Address
                </label>
                
                <div className="flex items-stretch rounded-xl border border-gray-300 focus-within:ring-2 focus-within:ring-[#b8862e] focus-within:border-[#b8862e] overflow-hidden bg-white shadow-xs transition-all">
                  <div className="pl-3.5 pr-2 flex items-center text-gray-400 bg-transparent shrink-0">
                    <Mail className="size-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={handleUsernameChange}
                    className="w-full py-2.5 px-2 text-black font-semibold text-sm outline-none placeholder:text-gray-400 placeholder:font-normal bg-transparent"
                    placeholder="yourname"
                    autoFocus
                  />
                  <div className="flex items-center px-3 sm:px-3.5 bg-gradient-to-r from-amber-50 to-amber-100/70 border-l border-amber-200 text-amber-900 font-bold text-xs sm:text-sm select-none shrink-0 tracking-tight">
                    @gurupunvaanii.com
                  </div>
                </div>
                <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1">
                  <Sparkles className="size-3 text-amber-500 shrink-0" />
                  <span>Access is exclusively authorized for @gurupunvaanii.com IDs.</span>
                </p>
              </div>

              <button
                type="submit"
                disabled={loading || !cleanUsername}
                className="w-full py-3 bg-gradient-to-r from-[#b8862e] via-[#c99738] to-[#d4a84b] text-white font-bold rounded-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Send Verification OTP</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2 px-3 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Home className="size-3.5" />
                  <span>Return to Experience</span>
                </button>
              </div>
            </form>
          )}

          {/* Step 2: 6-Digit OTP Verification */}
          {step === "otp" && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              {/* Target Email Display with Change Button */}
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between gap-2">
                <div className="truncate text-left">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">
                    Verification Sent To
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-gray-900 truncate block">
                    {fullEmail}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep("input");
                    setError("");
                  }}
                  className="shrink-0 p-1.5 text-xs text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                  title="Change Email"
                >
                  <Edit2 className="size-3" />
                  <span>Edit</span>
                </button>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2 text-center">
                  6-Digit OTP Code
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="one-time-code"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ""))}
                  className="w-full text-center tracking-[0.4em] sm:tracking-[0.6em] text-black text-2xl sm:text-3xl font-mono font-bold py-3 px-2 border-2 border-gray-300 rounded-xl focus:border-[#b8862e] focus:ring-2 focus:ring-[#b8862e]/20 outline-none bg-white shadow-inner"
                  placeholder="------"
                  autoFocus
                />
              </div>

              <button
                type="submit"
                disabled={loading || otp.length !== 6}
                className="w-full py-3 bg-gradient-to-r from-[#b8862e] via-[#c99738] to-[#d4a84b] text-white font-bold rounded-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading ? (
                  <>
                    <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Verifying Code...</span>
                  </>
                ) : (
                  <>
                    <span>Verify & Access</span>
                    <ArrowRight className="size-4" />
                  </>
                )}
              </button>

              {/* Resend & Back Actions */}
              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  disabled={resendTimer > 0 || loading}
                  onClick={() => handleSendOtp()}
                  className="text-amber-800 font-semibold hover:underline disabled:opacity-50 disabled:no-underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCw className="size-3" />
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setStep("input");
                    setError("");
                  }}
                  className="text-gray-500 font-medium hover:text-gray-800 cursor-pointer"
                >
                  ← Back to Email
                </button>
              </div>

              <div className="pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2 px-3 border border-gray-200 rounded-xl text-xs font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Home className="size-3.5" />
                  <span>Return to Experience</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function InlinePlotAuth({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const { setSession, setIsSessionExpired, isSessionExpired } = useAuth();
  const [step, setStep] = useState<Step>("input");
  const [username, setUsername] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  const cleanUsername = username.trim().toLowerCase().replace(/[^a-z0-9._-]/g, "");
  const fullEmail = cleanUsername ? `${cleanUsername}@gurupunvaanii.com` : "";

  // Resend countdown timer
  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (val.includes("@")) {
      val = val.split("@")[0];
    }
    setUsername(val);
    if (error) setError("");
  };

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!cleanUsername) {
      setError("Please enter your username/ID");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const result = await sendOtpEmail(fullEmail);
      if (!result.success) {
        setError(result.message || "Failed to send OTP. Please try again.");
      } else {
        trackEvent("otp_sent", { contact: fullEmail });
        saveActivityToSanity({
          contact: fullEmail,
          action: "OTP Requested",
          status: "success",
          details: `Sent OTP verification code to ${fullEmail}`,
        });
        setStep("otp");
        setResendTimer(30);
      }
    } catch (err: any) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanOtp = otp.trim();
    if (cleanOtp.length !== 6) {
      setError("Please enter the complete 6-digit OTP code");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const localCheck = verifyOtpLocally(fullEmail, cleanOtp);
      let isValid = localCheck.valid;

      if (!isValid) {
        try {
          const res = await fetch("/api/auth/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: fullEmail, otp: cleanOtp }),
          });
          const contentType = res.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            const data = await res.json();
            if (res.ok && (data.valid || data.success || data.user)) {
              isValid = true;
            }
          }
        } catch (err) {
          console.warn("Server verify endpoint fallback error:", err);
        }
      }

      if (!isValid) {
        setError(localCheck.message || "Invalid or expired OTP code. Please check the code sent to your email.");
        saveActivityToSanity({
          contact: fullEmail,
          action: "OTP Verification Failed",
          status: "failed",
          details: `Entered OTP ${cleanOtp}`,
        });
      } else {
        const rawName = cleanUsername.replace(/[._-]/g, " ");
        const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
        const verifiedUser = {
          id: `usr_${Date.now()}`,
          name: formattedName || "Guru Punvaanii User",
          email: fullEmail,
          emailVerified: true,
        };
        const authToken = `token_${Date.now()}_${Math.random().toString(36).substring(2)}`;

        setSession(authToken, verifiedUser, 3600);
        setIsSessionExpired(false);
        trackEvent("otp_verified", { contact: fullEmail, userName: verifiedUser.name });
        saveActivityToSanity({
          contact: fullEmail,
          userName: verifiedUser.name,
          action: "OTP Verified Successfully",
          status: "success",
          details: "User verified OTP and unlocked Plot Availability experience",
        });
        if (onSuccess) onSuccess();
      }
    } catch (err: any) {
      setError(err.message || "Verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] border border-amber-500/30 overflow-hidden relative backdrop-blur-xl animate-fadeIn">
      {/* Gold top accent bar */}
      <div className="h-1.5 w-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600" />

      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-600 border border-amber-500/20 shadow-xs">
            {step === "input" ? (
              <ShieldCheck className="size-6 text-[#b8862e]" />
            ) : (
              <KeyRound className="size-6 text-[#b8862e]" />
            )}
          </div>

          <h2 className="text-2xl font-bold font-playfair text-[#1a1a1a] tracking-tight">
            {step === "input" ? "Authorized Access" : "Enter Verification Code"}
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-xs mx-auto">
            {step === "input"
              ? "Enter your official Guru Punvaanii email ID to view live plot availability."
              : "Enter the 6-digit code sent to your official email."}
          </p>
        </div>

        {/* 1-Hour Session Expired Alert */}
        {isSessionExpired && (
          <div className="mb-4 p-3 bg-amber-50/90 border border-amber-300 rounded-xl text-xs text-amber-900 font-semibold flex items-start gap-2 shadow-xs">
            <span className="text-base leading-none">⏳</span>
            <div>
              <span className="font-bold block">1-Hour Session Expired</span>
              <span className="text-amber-800 font-normal">
                Your session has timed out. Please verify your OTP to continue.
              </span>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 text-xs sm:text-sm rounded-xl border border-red-200 flex items-start gap-2 font-medium">
            <span className="text-red-500 font-bold">•</span>
            <span>{error}</span>
          </div>
        )}

        {/* Step 1: Email / Username Input */}
        {step === "input" && (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-1.5 text-left">
                Official Email Address
              </label>

              <div className="flex items-stretch rounded-xl border border-gray-300 focus-within:ring-2 focus-within:ring-[#b8862e] focus-within:border-[#b8862e] overflow-hidden bg-white shadow-xs transition-all">
                <div className="pl-3.5 pr-2 flex items-center text-gray-400 bg-transparent shrink-0">
                  <Mail className="size-4" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={handleUsernameChange}
                  className="w-full py-2.5 px-2 text-black font-semibold text-sm outline-none placeholder:text-gray-400 placeholder:font-normal bg-transparent"
                  placeholder="yourname"
                  autoFocus
                />
                <div className="flex items-center px-3 sm:px-3.5 bg-gradient-to-r from-amber-50 to-amber-100/70 border-l border-amber-200 text-amber-900 font-bold text-xs sm:text-sm select-none shrink-0 tracking-tight">
                  @gurupunvaanii.com
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-1.5 flex items-center gap-1 text-left">
                <Sparkles className="size-3 text-amber-500 shrink-0" />
                <span>Access is exclusively authorized for @gurupunvaanii.com IDs.</span>
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || !cleanUsername}
              className="w-full py-3 bg-gradient-to-r from-[#b8862e] via-[#c99738] to-[#d4a84b] text-white font-bold rounded-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <>
                  <span>Send Verification OTP</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>
        )}

        {/* Step 2: 6-Digit OTP Verification */}
        {step === "otp" && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div className="p-3 bg-gray-50 rounded-xl border border-gray-200 flex items-center justify-between gap-2">
              <div className="truncate text-left">
                <span className="text-[10px] uppercase font-bold text-gray-400 block tracking-wider">
                  Verification Sent To
                </span>
                <span className="text-xs sm:text-sm font-bold text-gray-900 truncate block">
                  {fullEmail}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep("input");
                  setError("");
                }}
                className="shrink-0 p-1.5 text-xs text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100 rounded-lg font-semibold flex items-center gap-1 transition-colors cursor-pointer"
                title="Change Email"
              >
                <Edit2 className="size-3" />
                <span>Edit</span>
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 uppercase tracking-wider mb-2 text-center">
                6-Digit OTP Code
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                required
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ""))}
                className="w-full text-center tracking-[0.4em] sm:tracking-[0.6em] text-black text-2xl sm:text-3xl font-mono font-bold py-3 px-2 border-2 border-gray-300 rounded-xl focus:border-[#b8862e] focus:ring-2 focus:ring-[#b8862e]/20 outline-none bg-white shadow-inner"
                placeholder="------"
                autoFocus
              />
            </div>

            <button
              type="submit"
              disabled={loading || otp.length !== 6}
              className="w-full py-3 bg-gradient-to-r from-[#b8862e] via-[#c99738] to-[#d4a84b] text-white font-bold rounded-xl hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <div className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Verifying Code...</span>
                </>
              ) : (
                <>
                  <span>Verify & Access</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>

            {/* Resend & Back Actions */}
            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                disabled={resendTimer > 0 || loading}
                onClick={() => handleSendOtp()}
                className="text-amber-800 font-semibold hover:underline disabled:opacity-50 disabled:no-underline flex items-center gap-1 cursor-pointer"
              >
                <RotateCw className="size-3" />
                {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend OTP"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStep("input");
                  setError("");
                }}
                className="text-gray-500 font-medium hover:text-gray-800 cursor-pointer"
              >
                ← Back to Email
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
