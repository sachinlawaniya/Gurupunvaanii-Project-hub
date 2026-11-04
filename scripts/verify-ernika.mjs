import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "60n3tu0m",
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-20",
});

async function check() {
  const doc = await client.fetch(`*[_id == "project-ernika"][0]{
    _id,
    name,
    "imagesCount": count(galleryUploads),
    "images": galleryUploads[]{
      title,
      "url": asset->url
    }
  }`);
  console.log("Ernika Sanity Status:", doc);
}

check();
