import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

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
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch("http://127.0.0.1:3000/");
      if (res.ok) {
        const html = await res.text();
        const indexPath = path.join(distDir, "index.html");
        await fs.promises.writeFile(indexPath, html, "utf-8");
        console.log(`✓ Successfully generated dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);

        // Also prerender /ernika
        try {
          const ernikaRes = await fetch("http://127.0.0.1:3000/ernika");
          const ernikaHtml = ernikaRes.ok ? await ernikaRes.text() : html;
          
          await fs.promises.writeFile(path.join(distDir, "ernika.html"), ernikaHtml, "utf-8");
          const ernikaDir = path.join(distDir, "ernika");
          await fs.promises.mkdir(ernikaDir, { recursive: true });
          await fs.promises.writeFile(path.join(ernikaDir, "index.html"), ernikaHtml, "utf-8");
          
          console.log(`✓ Successfully generated dist/ernika.html & dist/ernika/index.html (${(ernikaHtml.length / 1024).toFixed(1)} KB)`);
        } catch (e) {
          console.warn("Notice: /ernika fallback prerender using root html");
        }

        // Also prerender /admin
        try {
          const adminRes = await fetch("http://127.0.0.1:3000/admin");
          const adminHtml = adminRes.ok ? await adminRes.text() : html;
          
          await fs.promises.writeFile(path.join(distDir, "admin.html"), adminHtml, "utf-8");
          const adminDir = path.join(distDir, "admin");
          await fs.promises.mkdir(adminDir, { recursive: true });
          await fs.promises.writeFile(path.join(adminDir, "index.html"), adminHtml, "utf-8");
          
          console.log(`✓ Successfully generated dist/admin.html & dist/admin/index.html (${(adminHtml.length / 1024).toFixed(1)} KB)`);
        } catch (e) {
          console.warn("Notice: /admin fallback prerender using root html");
        }

        serverReady = true;
        break;
      }
    } catch {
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
