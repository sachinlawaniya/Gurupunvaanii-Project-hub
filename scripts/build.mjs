import { spawn } from "node:child_process";

process.env.NITRO_PRESET = "node-server";

console.log("Building project with Nitro node-server preset...");

const viteProcess = spawn("npx", ["vite", "build"], {
  stdio: "inherit",
  env: process.env,
  shell: true,
});

viteProcess.on("close", (code) => {
  if (code !== 0) {
    process.exit(code);
  }

  const staticProcess = spawn("node", ["scripts/build-static.mjs"], {
    stdio: "inherit",
    env: process.env,
    shell: true,
  });

  staticProcess.on("close", (staticCode) => {
    process.exit(staticCode);
  });
});
