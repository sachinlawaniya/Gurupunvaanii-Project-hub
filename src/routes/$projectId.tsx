import { createFileRoute } from "@tanstack/react-router";
import { IndexComponent } from "./index";

interface ProjectMetaInfo {
  title: string;
  description: string;
  image: string;
}

const PROJECT_META: Record<string, ProjectMetaInfo> = {
  eka: {
    title: "Guru Punvaanii EKA — Project Experience Center",
    description:
      "A grand plotted destination on Anekal–Hosur Road, Bengaluru. 50 acres, 657 premium villa plots across 3 phases. BMRDA approved.",
    image: "https://projects.gurupunvaanii.com/eka-preview.jpg",
  },
  exotica: {
    title: "Guru Punvaanii EXOTICA — Tranquil Luxury Plotted Retreat",
    description:
      "A tranquil luxury sanctuary off Anekal–Attibele Road, Bengaluru. 6.2 acres, 73 premium villa plots. BMRDA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/exotica-preview.jpg",
  },
  elegance: {
    title: "Guru Punvaanii ELEGANCE — Climate-Controlled Luxury Villas",
    description:
      "A 6.2-acre climate-controlled luxury villa township in Bidadi, Bengaluru with 103 premium 4 BHK triplex villas. BMICAPA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/elegance-preview.jpg",
  },
  ernika: {
    title: "Guru Punvaanii ERNIKA — Amazon-Themed Plotted Sanctuary",
    description:
      "An Amazon-themed sanctuary in Anekal, Bengaluru. 12.5 acres, 220 premium villa plots. Biophilic rainforest living. BMRDA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/ernika-preview.jpg",
  },
  eureka: {
    title: "Guru Punvaanii EUREKA — Modern Plotted Township",
    description:
      "A modern plotted sanctuary off Bengaluru–Mysuru Expressway, Bidadi, Greater Bengaluru. 17.5 acres, 243 premium villa plots. BMRDA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/eureka-preview.jpg",
  },
  shyam_residency: {
    title: "Guru Punvaanii Shyam Residency — BDA Approved Plotted Sanctuary",
    description:
      "A 7.5-acre BDA-approved plotted enclave off Andrahalli, Magadi Road, Bengaluru featuring 115 exclusive villa plots with wide RCC concrete roads.",
    image: "https://projects.gurupunvaanii.com/shyam-residency-preview.jpg",
  },
  "shyam-residency": {
    title: "Guru Punvaanii Shyam Residency — BDA Approved Plotted Sanctuary",
    description:
      "A 7.5-acre BDA-approved plotted enclave off Andrahalli, Magadi Road, Bengaluru featuring 115 exclusive villa plots with wide RCC concrete roads.",
    image: "https://projects.gurupunvaanii.com/shyam-residency-preview.jpg",
  },
  etash: {
    title: "Guru Punvaanii Etasha — Island-Themed Plotted Sanctuary",
    description:
      "A 13.5-acre island-themed plotted sanctuary in Sondekoppa, Tumkur Road, Bengaluru featuring 191 premium villa plots. BMRDA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/etash-preview.jpg",
  },
  etasha: {
    title: "Guru Punvaanii Etasha — Island-Themed Plotted Sanctuary",
    description:
      "A 13.5-acre island-themed plotted sanctuary in Sondekoppa, Tumkur Road, Bengaluru featuring 191 premium villa plots. BMRDA & RERA approved.",
    image: "https://projects.gurupunvaanii.com/etash-preview.jpg",
  },
  ekansh: {
    title: "Guru Punvaanii Ekansh — MDA Approved Plotted Enclave",
    description:
      "A 5-acre MDA-approved plotted enclave in Mysuru off Hunsur Road featuring 79 premium villa plots with wide tree-lined roads and modern amenities.",
    image: "https://projects.gurupunvaanii.com/ekansh-preview.jpg",
  },
  spn: {
    title: "Guru Punvaanii SPN — RERA Approved Highway Township",
    description:
      "A 14.5-acre RERA-approved plotted sanctuary on NH-75, Mulbagal, Kolar with 165 exclusive residential plots, landscaped gardens, and round-the-clock utilities.",
    image: "https://projects.gurupunvaanii.com/spn-preview.jpg",
  },
  kumbalgodu: {
    title: "Guru Punvaanii Prangan — Exclusive Plotted Enclave in Kumbalgodu",
    description:
      "An exclusive 4 Acres 22 Guntas residential plotted enclave featuring 69 premium villa plots in Kumbalgodu, Mysuru Road, Bengaluru.",
    image: "https://projects.gurupunvaanii.com/og-preview.png",
  },
  prangan: {
    title: "Guru Punvaanii Prangan — Exclusive Plotted Enclave in Kumbalgodu",
    description:
      "An exclusive 4 Acres 22 Guntas residential plotted enclave featuring 69 premium villa plots in Kumbalgodu, Mysuru Road, Bengaluru.",
    image: "https://projects.gurupunvaanii.com/og-preview.png",
  },
  florenza: {
    title: "Guru Punvaanii Florenza — Luxury Plotted Enclave in Anekal",
    description:
      "A premium 5 Acre 15.08 Guntas residential plotted retreat in Samandur Village, Kasaba Hobli, Anekal, Bengaluru.",
    image: "https://projects.gurupunvaanii.com/og-preview.png",
  },
  floreza: {
    title: "Guru Punvaanii Florenza — Luxury Plotted Enclave in Anekal",
    description:
      "A premium 5 Acre 15.08 Guntas residential plotted retreat in Samandur Village, Kasaba Hobli, Anekal, Bengaluru.",
    image: "https://projects.gurupunvaanii.com/og-preview.png",
  },
  enso: {
    title: "Guru Punvaanii ENSO — Zen-Inspired Plotted Retreat in Anekal",
    description:
      "A serene 5-acre Zen-inspired plotted sanctuary in Lingapura Village, Kasaba Hobli, Anekal, Bengaluru. Harmony, tranquility, and mindful living.",
    image: "https://projects.gurupunvaanii.com/og-preview.png",
  },
};

export const Route = createFileRoute("/$projectId")({
  head: (ctx) => {
    const rawId = (ctx as { params?: { projectId?: string } })?.params?.projectId?.toLowerCase() || "";
    const meta = PROJECT_META[rawId] || {
      title: rawId
        ? `Guru Punvaanii ${rawId.toUpperCase()} — Project Experience Center`
        : "Guru Punvaanii — Project Experience Center",
      description:
        "Explore Guru Punvaanii premium plotted developments, live inventory, master layouts, 3D walkthroughs, and brochures.",
      image: "https://projects.gurupunvaanii.com/og-preview.png",
    };

    return {
      meta: [
        { name: "robots", content: "noindex, nofollow, noarchive" },
        { name: "googlebot", content: "noindex, nofollow" },
        { title: meta.title },
        { name: "description", content: meta.description },
        { property: "og:site_name", content: "Guru Punvaanii Properties" },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: meta.image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:url", content: `https://projects.gurupunvaanii.com/${rawId}` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
        { name: "twitter:image", content: meta.image },
      ],
    };
  },
  component: IndexComponent,
});
