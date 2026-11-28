import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false, // Set false so updates in Sanity Studio appear instantly without CDN cache delay
  apiVersion: "2024-03-20",
});

const SANITY_WRITE_TOKEN =
  typeof process !== "undefined" && process.env?.SANITY_TOKEN
    ? process.env.SANITY_TOKEN
    : "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq";

export const sanityWriteClient = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  token: SANITY_WRITE_TOKEN,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// Interface for Real Estate Projects from Sanity
export interface SanityProject {
  _id: string;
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
  logoUrl?: {
    asset: {
      _ref: string;
    };
  } | string;
}

// Interface for Lead Data to save in Sanity
export interface LeadData {
  fullName: string;
  mobile: string;
  email: string;
  projectName: string;
  projectId: string;
  eoiReferenceNumber?: string;
  plotSize?: string;
  bhkChoice?: string;
  sourceType?: string;
  partnerName?: string;
  pan?: string;
  aadhaar?: string;
  occupation?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  coFullName?: string;
  coMobile?: string;
  coEmail?: string;
  coRelation?: string;
  verifiedViaOtp?: boolean;
}

// Interface for Activity Log to save in Sanity
export interface ActivityData {
  contact: string;
  userName?: string;
  action: string;
  status: "success" | "failed" | "pending";
  projectName?: string;
  projectId?: string;
  details?: string;
}

/**
 * Save EOI Lead to Sanity
 */
export async function saveLeadToSanity(data: LeadData) {
  try {
    const doc = {
      _type: "lead",
      fullName: data.fullName || "",
      mobile: data.mobile || "",
      email: data.email || "",
      projectName: data.projectName || "",
      projectId: data.projectId || "",
      eoiReferenceNumber: data.eoiReferenceNumber || "",
      plotSize: data.plotSize || "",
      bhkChoice: data.bhkChoice || "",
      sourceType: data.sourceType || "direct",
      partnerName: data.partnerName || "",
      pan: data.pan || "",
      aadhaar: data.aadhaar || "",
      occupation: data.occupation || "",
      address: data.address || "",
      city: data.city || "Bengaluru",
      state: data.state || "Karnataka",
      pincode: data.pincode || "",
      coFullName: data.coFullName || "",
      coMobile: data.coMobile || "",
      coEmail: data.coEmail || "",
      coRelation: data.coRelation || "",
      verifiedViaOtp: data.verifiedViaOtp ?? true,
      status: "verified",
      submittedAt: new Date().toISOString(),
    };

    const res = await sanityWriteClient.create(doc);
    console.log("✅ Lead successfully saved in Sanity:", res._id);
    return { success: true, id: res._id };
  } catch (error: any) {
    if (error?.statusCode === 403 || error?.message?.includes("Insufficient permissions")) {
      console.warn("Sanity lead logging skipped (Viewer token lacks create permissions).");
      return { success: false, skipped: true };
    }
    console.warn("❌ Failed to save lead in Sanity:", error?.message || error);
    return { success: false, error };
  }
}

/**
 * Save User Activity / OTP Log to Sanity
 */
export async function saveActivityToSanity(data: ActivityData) {
  try {
    const doc = {
      _type: "userActivity",
      contact: data.contact || "",
      userName: data.userName || "",
      action: data.action || "",
      status: data.status || "success",
      projectName: data.projectName || "",
      projectId: data.projectId || "",
      details: data.details || "",
      timestamp: new Date().toISOString(),
    };

    const res = await sanityWriteClient.create(doc);
    console.log("✅ Activity logged in Sanity:", res._id);
    return { success: true, id: res._id };
  } catch (error: any) {
    if (error?.statusCode === 403 || error?.message?.includes("Insufficient permissions")) {
      console.warn("Sanity activity logging skipped (Viewer token lacks create permissions).");
      return { success: false, skipped: true };
    }
    console.warn("❌ Failed to log activity in Sanity:", error?.message || error);
    return { success: false, error };
  }
}

/**
 * Cross-match user previous leads and activities by mobile or email
 */
export async function crossMatchUser(contact: string) {
  if (!contact) return null;
  try {
    const cleanContact = contact.trim().toLowerCase();
    const query = `*[_type in ["lead", "userActivity"] && (mobile == $contact || email == $contact || contact == $contact)] | order(_createdAt desc)`;
    const results = await sanityClient.fetch(query, { contact: cleanContact });
    return results;
  } catch (error) {
    console.error("❌ Failed to cross-match user in Sanity:", error);
    return null;
  }
}

const DRAFT_PREVIEW_HOSTS = new Set([
  "localhost",
  "127.0.0.1",
  "projecthubgurupunvaanii.vercel.app",
  "gurupunvaanii-project-hub.vercel.app",
]);

/**
 * Returns true on local dev servers, explicit preview query params, or authorized draft preview hosts.
 */
export function isDraftPreviewEnvironment(): boolean {
  if (typeof window !== "undefined") {
    const { hostname, search } = window.location;
    if (
      DRAFT_PREVIEW_HOSTS.has(hostname) ||
      hostname.startsWith("192.168.") ||
      hostname.endsWith(".local") ||
      search.includes("preview=true") ||
      search.includes("draft=true")
    ) {
      return true;
    }
  }
  return (
    (typeof process !== "undefined" && process.env?.NODE_ENV !== "production") ||
    Boolean((import.meta as any).env?.DEV)
  );
}

/**
 * Fetch all published / live projects from Sanity (excluding drafts and hidden)
 */
export async function fetchPublishedProjectsFromSanity() {
  try {
    const filter = isDraftPreviewEnvironment()
      ? `*[_type == "project" && !(_id in path("drafts.**"))]`
      : `*[_type == "project" && isHidden != true && !(_id in path("drafts.**"))]`;
    const query = `${filter} | order(select(defined(priority) => priority, defined(order) => order, 999) asc, name asc){
      _id,
      name,
      priority,
      category,
      status,
      location,
      tag,
      price,
      totalAcres,
      totalUnits,
      launchingDate,
      experienceUrl,
      isFeatured,
      logoUrl,
      isHidden
    }`;
    const results = await sanityClient.fetch(query);
    return results || [];
  } catch (error) {
    console.error("❌ Failed to fetch published projects from Sanity:", error);
    return [];
  }
}

/**
 * Check if a user is blocked by administrator
 */
export async function isUserBlocked(contact: string): Promise<boolean> {
  if (!contact) return false;
  try {
    const cleanContact = contact.trim().toLowerCase();
    const query = `*[_type == "blockedUser" && contact == $contact && isBlocked == true][0]`;
    const result = await sanityClient.fetch(query, { contact: cleanContact });
    return !!result;
  } catch (error) {
    console.error("❌ Failed to check blocked user status in Sanity:", error);
    return false;
  }
}

/**
 * Block user from logging in / receiving OTP
 */
export async function blockUserInSanity(contact: string, userName = "", reason = "Blocked by Administrator") {
  if (!contact) return { success: false, message: "Contact is required" };
  try {
    const cleanContact = contact.trim().toLowerCase();
    const docId = `blocked-${cleanContact.replace(/[^a-zA-Z0-9]/g, "_")}`;

    await sanityWriteClient.createOrReplace({
      _id: docId,
      _type: "blockedUser",
      contact: cleanContact,
      userName: userName || "User",
      reason: reason || "Blocked by Administrator",
      isBlocked: true,
      blockedAt: new Date().toISOString(),
      blockedBy: "marketing.gurupunvaanii@gmail.com",
    });

    // Also log this admin action in audit trail
    await saveActivityToSanity({
      contact: cleanContact,
      userName: userName || "User",
      action: "User Blocked by Admin",
      status: "failed",
      details: `User access blocked: ${reason}`,
    });

    return { success: true, message: `User ${contact} has been blocked.` };
  } catch (error: any) {
    console.error("❌ Failed to block user in Sanity:", error);
    return { success: false, message: error.message || "Failed to block user" };
  }
}

/**
 * Unblock a previously blocked user
 */
export async function unblockUserInSanity(contact: string) {
  if (!contact) return { success: false, message: "Contact is required" };
  try {
    const cleanContact = contact.trim().toLowerCase();
    const docId = `blocked-${cleanContact.replace(/[^a-zA-Z0-9]/g, "_")}`;

    await sanityWriteClient.patch(docId).set({ isBlocked: false }).commit().catch(async () => {
      await sanityWriteClient.delete(docId);
    });

    // Also log this admin action
    await saveActivityToSanity({
      contact: cleanContact,
      action: "User Unblocked by Admin",
      status: "success",
      details: "Admin restored user access permission.",
    });

    return { success: true, message: `User ${contact} unblocked successfully.` };
  } catch (error: any) {
    console.error("❌ Failed to unblock user in Sanity:", error);
    return { success: false, message: error.message || "Failed to unblock user" };
  }
}

/**
 * Fetch all blocked users
 */
export async function fetchBlockedUsersFromSanity() {
  try {
    const query = `*[_type == "blockedUser" && isBlocked == true] | order(blockedAt desc)`;
    const results = await sanityClient.fetch(query);
    return results || [];
  } catch (error) {
    console.error("❌ Failed to fetch blocked users from Sanity:", error);
    return [];
  }
}

/**
 * Reset / Forget User: Clears user's activity logs and previous leads
 */
export async function forgetOrResetUserInSanity(contact: string) {
  if (!contact) return { success: false, message: "Contact is required" };
  try {
    const cleanContact = contact.trim().toLowerCase();

    // Fetch all activity and lead documents for this contact
    const query = `*[_type in ["userActivity", "lead"] && (contact == $contact || mobile == $contact || email == $contact)]{_id}`;
    const docs = await sanityClient.fetch(query, { contact: cleanContact });

    if (docs && docs.length > 0) {
      const transaction = sanityWriteClient.transaction();
      docs.forEach((d: any) => transaction.delete(d._id));
      await transaction.commit();
    }

    // Unblock if blocked
    const docId = `blocked-${cleanContact.replace(/[^a-zA-Z0-9]/g, "_")}`;
    await sanityWriteClient.delete(docId).catch(() => { });

    return { success: true, message: `Reset and purged ${docs?.length || 0} history records for ${contact}.` };
  } catch (error: any) {
    console.error("❌ Failed to reset user in Sanity:", error);
    return { success: false, message: error.message || "Failed to reset user" };
  }
}

/**
 * Fetch detailed chronological Clickstream & Journey history for a single user
 */
export async function fetchUserJourneyTimeline(contact: string) {
  if (!contact) return [];
  try {
    const cleanContact = contact.trim().toLowerCase();
    const query = `*[_type in ["userActivity", "lead"] && (contact == $contact || mobile == $contact || email == $contact)] | order(timestamp asc, submittedAt asc, _createdAt asc)`;
    const results = await sanityClient.fetch(query, { contact: cleanContact });
    return results || [];
  } catch (error) {
    console.error("❌ Failed to fetch user journey timeline:", error);
    return [];
  }
}

/**
 * Fetch all user activities for Admin Activity Dashboard
 */
export async function fetchAllActivitiesFromSanity(limit = 300) {
  try {
    const query = `*[_type == "userActivity"] | order(timestamp desc)[0...$limit]`;
    const results = await sanityClient.fetch(query, { limit });
    return results || [];
  } catch (error) {
    console.error("❌ Failed to fetch activities from Sanity:", error);
    return [];
  }
}

/**
 * Fetch all leads for Admin CRM Report
 */
export async function fetchAllLeadsFromSanity(limit = 300) {
  try {
    const query = `*[_type == "lead"] | order(submittedAt desc)[0...$limit]`;
    const results = await sanityClient.fetch(query, { limit });
    return results || [];
  } catch (error) {
    console.error("❌ Failed to fetch leads from Sanity:", error);
    return [];
  }
}

/**
 * Delete all user clickstream activities from Sanity (keeps leads and login details safe)
 */
export async function deleteAllActivitiesFromSanity() {
  try {
    const query = `*[_type == "userActivity"]{_id}`;
    const docs = await sanityClient.fetch(query);
    if (!docs || docs.length === 0) {
      return { success: true, message: "No activity records found to delete." };
    }

    const transaction = sanityWriteClient.transaction();
    docs.forEach((doc: any) => transaction.delete(doc._id));
    await transaction.commit();

    return { success: true, message: `Successfully cleared ${docs.length} activity audit logs. Login accounts and Leads remain safe.` };
  } catch (error: any) {
    console.error("❌ Failed to clear activities from Sanity:", error);
    return { success: false, message: error.message || "Failed to clear activities" };
  }
}

/**
 * Delete a single user activity record from Sanity
 */
export async function deleteSingleActivityFromSanity(activityId: string) {
  if (!activityId) return { success: false, message: "Activity ID required" };
  try {
    await sanityWriteClient.delete(activityId);
    return { success: true, message: "Activity log removed." };
  } catch (error: any) {
    console.error("❌ Failed to delete activity from Sanity:", error);
    return { success: false, message: error.message || "Failed to delete activity" };
  }
}




