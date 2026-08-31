import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: "60n3tu0m", // Aapka Project ID
  dataset: "production",
  useCdn: true, // `false` karein agar aapko hamesha fresh data chahiye
  apiVersion: "2024-03-20", // Aaj ki date use karein
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: any) {
  return builder.image(source);
}

// Ye interface aapke existng RealEstateProject se match karta hai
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
  } | string; // It could be a string if we just store URLs initially
}
