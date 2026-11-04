import { saveActivityToSanity } from "./sanity";

export interface TrackEventDetails {
  page?: string;
  projectId?: string;
  tab?: string;
  contact?: string;
  userName?: string;
  metadata?: Record<string, any>;
}

export async function trackEvent(eventType: string, details?: TrackEventDetails) {
  try {
    let contact = details?.contact;
    let userName = details?.userName;
    const currentPath = typeof window !== "undefined" ? window.location.pathname : "/";

    // If contact not provided, retrieve from localStorage
    if (typeof window !== "undefined") {
      try {
        const storedUser = localStorage.getItem("gp_auth_user");
        if (storedUser) {
          const user = JSON.parse(storedUser);
          if (!contact) contact = user.email || user.mobile;
          if (!userName) userName = user.name;
        }
      } catch (e) {}
    }

    // Friendly action label
    let friendlyAction = eventType;
    if (eventType === "tab_view") friendlyAction = `Navigated to Tab: ${details?.tab || "General"}`;
    else if (eventType === "login") friendlyAction = "User Logged In";
    else if (eventType === "logout") friendlyAction = "User Logged Out";
    else if (eventType === "otp_verified") friendlyAction = "OTP Verified Successfully";
    else if (eventType === "eoi_submit") friendlyAction = "Submitted EOI Application";
    else if (eventType === "page_view") friendlyAction = `Visited Page: ${details?.page || currentPath}`;

    // 1. Send to internal API endpoint
    fetch("/api/tracking/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        eventType,
        page: details?.page || currentPath,
        projectId: details?.projectId,
        tab: details?.tab,
        metadata: details?.metadata ? JSON.stringify(details.metadata) : undefined,
      }),
    }).catch(() => {});

    // 2. Also record in Sanity for real-time CRM audit logs
    saveActivityToSanity({
      contact: contact || "Guest / Anonymous",
      userName: userName || "Visitor",
      action: friendlyAction,
      status: "success",
      projectName: details?.projectId || (details?.page ? `Page: ${details.page}` : undefined),
      projectId: details?.projectId,
      details: details?.metadata
        ? JSON.stringify({ path: currentPath, tab: details?.tab, ...details?.metadata })
        : details?.tab
        ? `Tab: ${details.tab} | URL: ${currentPath}`
        : `URL: ${currentPath} | Event: ${eventType}`,
    }).catch(() => {});
  } catch (err) {
    console.warn("Event tracking error:", err);
  }
}

