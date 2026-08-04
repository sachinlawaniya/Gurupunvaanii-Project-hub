import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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

  const PORT = 4321;
  console.log(`✓ Prerendering HTML from local Nitro server on port ${PORT}...`);

  const serverProc = spawn("node", [serverEntry], {
    cwd: rootDir,
    env: { ...process.env, PORT: String(PORT), HOST: "127.0.0.1" },
    stdio: "pipe",
  });

  let serverReady = false;
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/`);
      if (res.ok) {
        const html = await res.text();
        const indexPath = path.join(distDir, "index.html");
        await fs.promises.writeFile(indexPath, html, "utf-8");
        console.log(`✓ Successfully generated dist/index.html (${(html.length / 1024).toFixed(1)} KB)`);

        // Also prerender /ernika
        try {
          const ernikaRes = await fetch(`http://127.0.0.1:${PORT}/ernika`);
          const ernikaHtml = ernikaRes.ok ? await ernikaRes.text() : html;
          
          // Generate dist/ernika.html
          await fs.promises.writeFile(path.join(distDir, "ernika.html"), ernikaHtml, "utf-8");
          
          // Generate dist/ernika/index.html
          const ernikaDir = path.join(distDir, "ernika");
          await fs.promises.mkdir(ernikaDir, { recursive: true });
          await fs.promises.writeFile(path.join(ernikaDir, "index.html"), ernikaHtml, "utf-8");
          
          console.log(`✓ Successfully generated dist/ernika.html & dist/ernika/index.html (${(ernikaHtml.length / 1024).toFixed(1)} KB)`);
        } catch (e) {
          console.warn("Notice: /ernika fallback prerender using root html");
        }

        serverReady = true;
        break;
      }
    } catch {
      await new Promise((r) => setTimeout(r, 400));
    }
  }

  serverProc.kill("SIGTERM");
  if (process.platform === "win32") {
    try {
      spawn("taskkill", ["/pid", String(serverProc.pid), "/f", "/t"]);
    } catch {}
  }

  if (!serverReady) {
    console.error("Failed to capture rendered HTML from Nitro server.");
    process.exit(1);
  }

  console.log("\n Build complete! Static site is inside folder: 'dist'");
}

main().catch((err) => {
  console.error("Build static failed:", err);
  process.exit(1);
});
