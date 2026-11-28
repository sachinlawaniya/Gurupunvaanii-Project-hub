import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

// Suppress non-fatal Prisma DLL Application Control blocks during static prerendering
process.on("unhandledRejection", (reason) => {
  if (reason && (reason.name === "PrismaClientInitializationError" || String(reason).includes("query_engine"))) {
    return;
  }
  console.warn("[unhandledRejection]", reason);
});

const PROJECT_META = {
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
      "A 6.2-acre climate-controlled luxury villa township in Bidadi, Bengaluru with 103 premium 4 BHK villas. BMICAPA & RERA approved.",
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

function injectProjectMeta(htmlStr, route) {
  const meta = PROJECT_META[route.toLowerCase()];
  if (!meta || !htmlStr) return htmlStr;

  let updated = htmlStr;
  updated = updated.replace(/<title>.*?<\/title>/i, `<title>${meta.title}</title>`);
  if (/name="description"/i.test(updated)) {
    updated = updated.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${meta.description}"/>`);
  }
  if (/property="og:title"/i.test(updated)) {
    updated = updated.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${meta.title}"/>`);
  }
  if (/property="og:description"/i.test(updated)) {
    updated = updated.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${meta.description}"/>`);
  }
  if (/property="og:image"/i.test(updated)) {
    updated = updated.replace(/<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i, `<meta property="og:image" content="${meta.image}"/>`);
  }
  if (/name="twitter:title"/i.test(updated)) {
    updated = updated.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${meta.title}"/>`);
  }
  if (/name="twitter:description"/i.test(updated)) {
    updated = updated.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${meta.description}"/>`);
  }
  if (/name="twitter:image"/i.test(updated)) {
    updated = updated.replace(/<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:image" content="${meta.image}"/>`);
  }

  return updated;
}

async function copyDir(src, dest) {
  await fs.promises.mkdir(dest, { recursive: true });
  const entries = await fs.promises.readdir(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else {
      await fs.promises.copyFile(srcPath, destPath);
    }
  }
}

async function main() {
  console.log(" Preparing static distribution in 'dist'...");
  const outputPublic = path.join(rootDir, ".output", "public");
  const distDir = path.join(rootDir, "dist");
  const serverEntry = path.join(rootDir, ".output", "server", "index.mjs");

  if (fs.existsSync(distDir)) {
    await fs.promises.rm(distDir, { recursive: true, force: true });
  }

  if (!fs.existsSync(outputPublic) || !fs.existsSync(serverEntry)) {
    console.error("Error: .output directory build artifacts are missing.");
    process.exit(1);
  }

  // Copy .output/public -> dist
  await copyDir(outputPublic, distDir);
  console.log("✓ Copied static assets to dist/");

  console.log("✓ Starting Nitro SSR server to render HTML pages...");
  try {
    await import(pathToFileURL(serverEntry).href);
  } catch (err) {
    console.error("Failed to import Nitro server entry:", err);
  }

  let serverReady = false;
  const nitroApp = globalThis.__nitro__?.default;
  const renderPath = async (pathname) => {
    const url = `http://localhost:3000${pathname.startsWith("/") ? pathname : "/" + pathname}`;
    if (nitroApp?.fetch) {
      try {
        const res = await nitroApp.fetch(new Request(url));
        if (res && res.status >= 200 && res.status < 400) {
          return await res.text();
        }
      } catch (err) {
        console.warn(`In-process render failed for ${pathname}:`, err?.message || err);
      }
    }
    const res = await fetch(url);
    if (res.ok) {
      return await res.text();
    }
    throw new Error(`HTTP ${res.status}`);
  };

  for (let i = 0; i < 30; i++) {
    try {
      const html = await renderPath("/");
      if (html && html.length > 0) {
        const indexPath = path.join(distDir, "index.html");
        await fs.promises.writeFile(indexPath, html, "utf-8");
        console.log(`✓ Successfully generated dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);

        // Prerender all project pages and routes
        const routesToPrerender = [
          "eka",
          "ernika",
          "admin",
          "eureka",
          "shyam_residency",
          "shyam-residency",
          "exotica",
          "elegance",
          "etash",
          "etasha",
          "ekansh",
          "spn",
          "kumbalgodu",
          "prangan",
          "florenza",
          "floreza",
          "enso",
          "coming-soon"
        ];

        for (const route of routesToPrerender) {
          try {
            const rawRouteHtml = await renderPath(`/${route}`);
            const finalHtml = injectProjectMeta(rawRouteHtml || html, route);
            await fs.promises.writeFile(path.join(distDir, `${route}.html`), finalHtml, "utf-8");
            const routeDir = path.join(distDir, route);
            await fs.promises.mkdir(routeDir, { recursive: true });
            await fs.promises.writeFile(path.join(routeDir, "index.html"), finalHtml, "utf-8");
            
            console.log(`✓ Successfully generated dist/${route}.html & dist/${route}/index.html (${(finalHtml.length / 1024).toFixed(1)} KB)`);
          } catch (e) {
            const fallbackHtml = injectProjectMeta(html, route);
            await fs.promises.writeFile(path.join(distDir, `${route}.html`), fallbackHtml, "utf-8");
            const routeDir = path.join(distDir, route);
            await fs.promises.mkdir(routeDir, { recursive: true });
            await fs.promises.writeFile(path.join(routeDir, "index.html"), fallbackHtml, "utf-8");
            console.log(`✓ Fallback generated dist/${route}.html & dist/${route}/index.html (${(fallbackHtml.length / 1024).toFixed(1)} KB)`);
          }
        }

        serverReady = true;
        break;
      }
    } catch (err) {
      if (i === 0 || i === 10 || i === 20 || i === 29) {
        console.log(`Render attempt ${i + 1} error:`, err?.message || err);
      }
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  // Ensure public/api is copied to dist/api
  const publicApiDir = path.join(rootDir, "public", "api");
  const distApiDir = path.join(distDir, "api");
  if (fs.existsSync(publicApiDir)) {
    await copyDir(publicApiDir, distApiDir);
    console.log("✓ Copied public/api PHP endpoints to dist/api/");
  }

  // Create .htaccess for Hostinger routing
  const htaccessContent = `<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # Direct API endpoints to PHP mailer and auth handlers on Hostinger
  RewriteRule ^api/auth/send-otp/?$ api/send-otp.php [L,QSA]
  RewriteRule ^api/send-otp/?$ api/send-otp.php [L,QSA]
  RewriteRule ^api/auth/verify-otp/?$ api/verify-otp.php [L,QSA]
  RewriteRule ^api/verify-otp/?$ api/verify-otp.php [L,QSA]
  RewriteRule ^api/auth/me/?$ api/me.php [L,QSA]
  RewriteRule ^api/me/?$ api/me.php [L,QSA]
  RewriteRule ^api/auth/logout/?$ api/logout.php [L,QSA]
  RewriteRule ^api/logout/?$ api/logout.php [L,QSA]
  RewriteRule ^api/tracking/event/?$ api/event.php [L,QSA]

  # Allow direct access to existing files and directories
  RewriteRule ^index\\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
`;
  await fs.promises.writeFile(path.join(distDir, ".htaccess"), htaccessContent, "utf-8");
  console.log("✓ Generated dist/.htaccess with API routes for Hostinger");

  if (!serverReady) {
    console.error("Failed to capture rendered HTML from Nitro server.");
    process.exit(1);
  }

  console.log("\n✨ Build complete! Production files are ready in folder: 'dist'");
  setTimeout(() => {
    process.exit(0);
  }, 300);
}

main().catch((err) => {
  console.error("Build static failed:", err);
  process.exit(1);
});
