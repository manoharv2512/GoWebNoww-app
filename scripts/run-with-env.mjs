import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const [, , mode, ...cmdParts] = process.argv;

if (!mode || !["development", "production"].includes(mode) || cmdParts.length === 0) {
  console.error("Usage: node scripts/run-with-env.mjs <development|production> <command...>");
  process.exit(1);
}

const envFileRel = `apps/api/.env.${mode}`;
const envFilePath = resolve(process.cwd(), envFileRel);

if (!existsSync(envFilePath)) {
  console.error(
    `[env] Missing ${envFileRel}.\n` +
      `[env] Copy ${envFileRel}.example to ${envFileRel} and fill in your ${mode} values.`,
  );
  process.exit(1);
}

// Parse simple KEY=VALUE lines (no external dependencies needed)
const loaded = {};
const content = readFileSync(envFilePath, "utf8");
for (const rawLine of content.split(/\r?\n/)) {
  const line = rawLine.trim();
  if (!line || line.startsWith("#")) continue;
  const eqIndex = line.indexOf("=");
  if (eqIndex === -1) continue;
  const key = line.slice(0, eqIndex).trim();
  let value = line.slice(eqIndex + 1).trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }
  loaded[key] = value;
}

// Safe masked DB target preview (never prints password)
let dbPreview = "<not set>";
if (loaded.DATABASE_URL) {
  try {
    const parsed = new URL(loaded.DATABASE_URL);
    dbPreview = `${parsed.hostname}:${parsed.port || "3306"}${parsed.pathname} (user: ${parsed.username})`;
  } catch {
    dbPreview = "<invalid DATABASE_URL format — check URL-encoding of special chars>";
  }
}

console.log(`[env] MODE=${mode} | FILE=${envFileRel} | DB=${dbPreview}`);

const mergedEnv = {
  ...process.env,
  ...loaded,
  APP_ENV: mode,
};

const result = spawnSync(cmdParts.join(" "), {
  stdio: "inherit",
  shell: true,
  env: mergedEnv,
});

process.exit(result.status ?? 1);
