import { execSync } from "node:child_process";
import { existsSync } from "node:fs";

// Auto-build during `npm install` only in production hosting environments
// (e.g. Hostinger Web App when Build command is locked to "None").
// Skipped during local development installs.
if (
  process.env.NODE_ENV !== "production" ||
  process.env.GWN_BUILDING === "1" ||
  process.env.SKIP_POSTINSTALL_BUILD === "1"
) {
  process.exit(0);
}

const env = { ...process.env, GWN_BUILDING: "1", npm_config_include: "dev" };

// Ensure build tools (typescript, vite, prisma) are installed even when the host
// ran `npm install` with NODE_ENV=production.
if (
  !existsSync("node_modules/.bin/tsc") ||
  !existsSync("node_modules/.bin/prisma") ||
  !existsSync("node_modules/.bin/vite")
) {
  console.log("[postinstall] Installing devDependencies required for build...");
  execSync("npm install --include=dev --no-audit --no-fund", {
    stdio: "inherit",
    env,
  });
}

console.log("[postinstall] Production environment detected — running npm run build...");
execSync("npm run build", { stdio: "inherit", env });
