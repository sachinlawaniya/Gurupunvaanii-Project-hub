import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, degrees } from "pdf-lib";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

async function rotatePdf(filePath) {
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  const pdfBytes = fs.readFileSync(filePath);
  const pdfDoc = await PDFDocument.load(pdfBytes);
  const pages = pdfDoc.getPages();

  for (const page of pages) {
    const currentRotation = page.getRotation().angle;
    page.setRotation(degrees((currentRotation + 180) % 360));
  }

  const modifiedPdfBytes = await pdfDoc.save();
  fs.writeFileSync(filePath, modifiedPdfBytes);
  console.log(`✓ Successfully rotated PDF pages in ${path.basename(filePath)} by 180 degrees.`);
}

async function main() {
  const assetPdf = path.join(rootDir, "src", "assets", "Ernika_approved-layout.pdf");
  const publicPdf = path.join(rootDir, "public", "Ernika_approved-layout.pdf");

  await rotatePdf(assetPdf);
  await rotatePdf(publicPdf);
}

main().catch((err) => {
  console.error("PDF Rotation error:", err);
  process.exit(1);
});
