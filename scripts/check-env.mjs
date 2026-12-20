import fs from "node:fs";
import path from "node:path";

/**
 * Safe environment check script (`npm run check:env`).
 * Reports ONLY yes/no presence and URL format check — never prints any values
 * and never connects to or modifies the database.
 */
function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const parsed = {};
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, "");
    if (key) {
      parsed[key] = value;
    }
  }
  return parsed;
}

const envLocalPath = path.join(process.cwd(), ".env.local");
const envFileExists = fs.existsSync(envLocalPath);
const fromFile = loadEnvLocal();

const url = (
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  fromFile.NEXT_PUBLIC_SUPABASE_URL ||
  ""
).trim();
const serviceKey = (
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  fromFile.SUPABASE_SERVICE_ROLE_KEY ||
  ""
).trim();

const urlSet = url.length > 0;
const urlValid = /^https:\/\/[a-zA-Z0-9-]+\.supabase\.co\/?$/.test(url);
const keySet = serviceKey.length > 0;

let keyLooksWrong = false;
if (keySet) {
  if (serviceKey.startsWith("sb_publishable_")) {
    keyLooksWrong = true;
  } else if (serviceKey.split(".").length === 3) {
    try {
      const payload = JSON.parse(
        Buffer.from(serviceKey.split(".")[1], "base64url").toString("utf8")
      );
      if (payload && payload.role === "anon") {
        keyLooksWrong = true;
      }
    } catch {
      // ignore non-JSON payload
    }
  }
}

console.log(".env.local present in project root:", envFileExists ? "yes" : "no");
console.log("NEXT_PUBLIC_SUPABASE_URL set:", urlSet ? "yes" : "no");
console.log(
  "NEXT_PUBLIC_SUPABASE_URL looks like https://<project-ref>.supabase.co:",
  urlValid ? "yes" : "no"
);
console.log("SUPABASE_SERVICE_ROLE_KEY set:", keySet ? "yes" : "no");
if (keySet && keyLooksWrong) {
  console.log(
    "WARNING: SUPABASE_SERVICE_ROLE_KEY appears to be a publishable/anon key instead of the service_role secret key."
  );
}

if (!urlSet || !urlValid || !keySet || keyLooksWrong) {
  process.exitCode = 1;
}
