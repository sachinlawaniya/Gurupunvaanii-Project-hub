import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  token: "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq",
});

async function main() {
  console.log("Checking existing Ernika document in Sanity...");
  const existing = await client.fetch(`*[_type == "project" && (_id == "project-ernika" || _id == "ernika" || slug.current == "ernika" || experienceUrl == "/ernika")][0]`);
  console.log("Existing document:", existing ? existing._id : "None found (will create new)");

  const docId = existing ? existing._id : "project-ernika";

  const ernikaDoc = {
    _id: docId,
    _type: "project",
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
    priceStartingFrom: "₹ 45 Lakhs Onwards",
    experienceUrl: "/ernika",
    isFeatured: true,
    logoUrl: existing?.logoUrl || "/ernika-logo.webp",
    inventoryUrl: "https://ernika-inventory.gurupunvaanii.com/",
    proximityUrl: "https://ernika-proximities.gurupunvaanii.com/",
    videoUrl: "https://www.youtube.com/embed/VNnsHctRUx0?autoplay=1&loop=1&playlist=VNnsHctRUx0&rel=0",
    constructionVideoUrl: "https://www.youtube.com/embed/p8lf1kNTEJI?autoplay=1&loop=1&playlist=p8lf1kNTEJI&rel=0",
    testimonialUrl: "/Kotari Sridhar Landscape.mp4",
    masterPlanUrl: "/Ernika_approved-layout.pdf",
    brochureUrl: "/ernika-brochure.pdf",
    reraCertificateUrl: "/ErnikaReraCertificate.pdf",
    description: "Ernika is an exclusive premium residential plotted development located strategically near Anekal, Bengaluru, offering world-class amenities and lush greenery.",
    sidebarNavigation: [
      {
        _key: "nav_inventory",
        id: "inventory",
        label: "Plot Availability",
        kind: "URL",
        icon: "LayoutGrid",
        src: "https://ernika-inventory.gurupunvaanii.com/"
      },
      {
        _key: "nav_proximity",
        id: "proximity",
        label: "Nearby Landmarks",
        kind: "URL",
        icon: "MapPin",
        src: "https://ernika-proximities.gurupunvaanii.com/"
      },
      {
        _key: "nav_gallery",
        id: "gallery",
        label: "Visual Gallery",
        kind: "Dropdown",
        icon: "ImageIcon",
        dropdownItems: [
          {
            _key: "sub_real_images",
            id: "real-images",
            label: "Real Footage",
            kind: "Gallery",
            icon: "ImageIcon"
          },
          {
            _key: "sub_render",
            id: "render",
            label: "3D Renders",
            kind: "Gallery",
            icon: "ImageIcon"
          }
        ]
      },
      {
        _key: "nav_walkthrough",
        id: "walkthrough",
        label: "Virtual Explore",
        kind: "Dropdown",
        icon: "Video",
        dropdownItems: [
          {
            _key: "sub_3d_video",
            id: "3d-video",
            label: "3D Walkthrough",
            kind: "URL",
            icon: "Video",
            src: "https://www.youtube.com/embed/VNnsHctRUx0?autoplay=1&loop=1&playlist=VNnsHctRUx0&rel=0"
          },
          {
            _key: "sub_2d_construction",
            id: "2d-construction",
            label: "Construction Updates",
            kind: "URL",
            icon: "Tv",
            src: "https://www.youtube.com/embed/p8lf1kNTEJI?autoplay=1&loop=1&playlist=p8lf1kNTEJI&rel=0"
          }
        ]
      },
      {
        _key: "nav_layout",
        id: "layout",
        label: "Approved Layout",
        kind: "Document",
        icon: "Map",
        src: "/Ernika_approved-layout.pdf"
      },
      {
        _key: "nav_brochure",
        id: "brochure",
        label: "Brochure",
        kind: "Document",
        icon: "FileText",
        src: "/ernika-brochure.pdf"
      },
      {
        _key: "nav_rera",
        id: "rera-certificate",
        label: "RERA Certificate",
        kind: "Document",
        icon: "FileText",
        src: "/ErnikaReraCertificate.pdf"
      },
      {
        _key: "nav_testimonial",
        id: "testimonial",
        label: "Testimonial",
        kind: "VideoSlider",
        icon: "Quote",
        src: "/Kotari Sridhar Landscape.mp4"
      }
    ]
  };

  console.log("Saving Ernika document to Sanity with ID:", docId);
  const res = await client.createOrReplace(ernikaDoc);
  console.log("Successfully saved Ernika to Sanity:", res._id);
}

main().catch(err => {
  console.error("Error saving Ernika to Sanity:", err);
  process.exit(1);
});
