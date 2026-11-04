import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";

const client = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
  token: "skAdaRjCNJwhZzja7VhiIlukRu8rQlKj0SbeEVfUFiF6qr2zPWHSTIe5hfoupZLxZ1p1wbWoES1PH8AZUvgEUgZQXR0TrUFlKdvyCT1rv0yfwzPj4O5REQBAje95GDTEKd9WhtH3zZsVPAX1fQR0m3RMfDUkRuM7dGAHJCFrV2Hp42J7OoDq",
});

const titleMap = {
  "AArch.jpeg": "Entrance Arch",
  "AMPYTHEETR.jpg": "Amphitheater",
  "DRONEV 2.png": "Drone View",
  "Jogging Park.jpg": "Jogging Park",
  "MODERN_VILLA.jpg": "Modern Villa",
  "NATURE_TRAIL (1).jpg": "Nature Trail",
  "RUGBY.jpg": "Rugby Court",
  "SKATING.jpg": "Skating Rink",
  "STREET VIEW.jpg": "Street View",
  "SUNDAIL.jpg": "Sundial",
  "baseball.jpg": "Baseball Court",
  "butterfly garden.jpg": "Butterfly Garden"
};

async function uploadGallery() {
  const galleryDir = path.resolve("./src/assets/gallery");
  const files = fs.readdirSync(galleryDir).filter(f => /\.(jpg|jpeg|png|webp)$/i.test(f));
  
  console.log(`Found ${files.length} images in gallery folder...`);
  
  // Sort with Entrance Arch first
  files.sort((a, b) => {
    if (a.includes("AArch")) return -1;
    if (b.includes("AArch")) return 1;
    return a.localeCompare(b);
  });

  const uploadedItems = [];

  for (let i = 0; i < files.length; i++) {
    const filename = files[i];
    const filePath = path.join(galleryDir, filename);
    const title = titleMap[filename] || filename.replace(/\.[^/.]+$/, "");
    
    console.log(`[${i + 1}/${files.length}] Uploading ${filename} ("${title}")...`);
    
    const stream = fs.createReadStream(filePath);
    const asset = await client.assets.upload("image", stream, {
      filename: filename,
    });
    
    console.log(` -> Uploaded: ${asset._id} (${asset.url})`);
    
    uploadedItems.push({
      _key: `gallery_${i}_${Date.now()}`,
      _type: "image",
      title: title,
      asset: {
        _type: "reference",
        _ref: asset._id
      }
    });
  }

  console.log("\nAttaching uploaded images to Ernika in Sanity...");
  
  await client
    .patch("project-ernika")
    .set({
      realImageUploads: uploadedItems,
      galleryUploads: uploadedItems
    })
    .commit();

  console.log("Successfully attached all gallery images to Ernika in Sanity!");
}

uploadGallery().catch(err => {
  console.error("Upload error:", err);
  process.exit(1);
});
