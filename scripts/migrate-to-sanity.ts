import { createClient } from "@sanity/client";

// Ye temporary client hai jisme token chahiye data write karne ke liye
const client = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  // IMPORTANT: Yahan apna Sanity write token dalein jo aapko Sanity dashboard se milega
  token: process.env.SANITY_TOKEN || "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq",
});

const MASTER_PROJECTS = [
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
    logoUrl: "/ernika-logo.webp",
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
    experienceUrl: "/elegance",
    logoUrl: 'https://elegance-proximities.gurupunvaanii.com/element-logo.png'
  },
  {
    id: "eka",
    name: "Eka",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Anekal - Hosur Rd, Bengaluru",
    tag: "Residential Plot Development",
    totalAcres: "48 Acres",
    totalUnits: "656 Plots",
    experienceUrl: "/eka",
    logoUrl: "https://eka-proximities.gurupunvaanii.com/ernika-logo.png"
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
    experienceUrl: "/eureka",
    logoUrl: "https://eureka-proximities.gurupunvaanii.com/ernika-logo.png"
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
    experienceUrl: "/shyam_residency",
    logoUrl: "https://shyam-residency-proximity.gurupunvaanii.com/ernika-logo.png"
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
    experienceUrl: "/exotica",
    logoUrl: "/exotica-logo.png",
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
    experienceUrl: "/ekansh",
    logoUrl: "/ekansh-logo.png",
  },
  {
    id: "spn",
    name: "SPN",
    category: "Residential Plots",
    status: "ONGOING",
    location: "Spn, kolar",
    tag: "Residential Plot Development",
    totalAcres: "14.5 Acres",
    totalUnits: "165 Plots",
    experienceUrl: "/spn",
    logoUrl: "",
  },
];

async function migrateData() {
  console.log("Migration started...");

  for (const project of MASTER_PROJECTS) {
    const sanityDoc = {
      _type: "project",
      _id: `project-${project.id}`,
      name: project.name,
      category: project.category,
      status: project.status,
      location: project.location,
      tag: project.tag,
      totalAcres: project.totalAcres,
      totalUnits: project.totalUnits,
      experienceUrl: project.experienceUrl || null,
      isFeatured: project.isFeatured || false,
      logoUrl: project.logoUrl, // Note: Strings URL used here for simplicity. Later can be uploaded as Real Footage.
    };

    try {
      // 1. Create if not exists first
      await client.createIfNotExists(sanityDoc);

      // 2. Only patch experienceUrl if missing, never overwrite existing fields/menus
      await client
        .patch(sanityDoc._id)
        .setIfMissing({ experienceUrl: project.experienceUrl || `/${project.id}` })
        .commit();

      console.log(`✅ Migrated / Patched project safely: ${project.name}`);
    } catch (error) {
      console.error(`❌ Failed to migrate ${project.name}:`, error);
    }
  }
  console.log("Migration complete!");
}

migrateData();
