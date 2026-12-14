import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIVE_POLICY_URL = "https://telegroup.ca/privacy-policy";
const POLICY_DATE_MARKER = "data-policy-date";

function torontoDate(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

async function readPinnedDate() {
  const src = await readFile(path.join(root, "src", "data", "privacyPolicy.ts"), "utf8");
  const m = src.match(/lastUpdated:\s*(null|"(\d{4}-\d{2}-\d{2})")/);
  if (!m) throw new Error("Could not find privacyPolicy.lastUpdated in src/data/privacyPolicy.ts");
  return m[2] ?? null;
}

async function policyAlreadyLive() {
  const res = await fetch(LIVE_POLICY_URL, {
    redirect: "follow",
    headers: { "cache-control": "no-cache" },
  });
  const body = await res.text();
  return res.ok && body.includes(POLICY_DATE_MARKER);
}

async function main() {
  const deployEnv = process.env.VERCEL_ENV || "local";
  const sha = process.env.VERCEL_GIT_COMMIT_SHA || "local";
  const pinned = await readPinnedDate();

  let policyDate = null;
  let provisional = false;

  if (pinned) {
    policyDate = pinned;
  } else if (deployEnv === "production") {
    let live;
    try {
      live = await policyAlreadyLive();
    } catch (err) {
      throw new Error(
        `Release guard could not reach ${LIVE_POLICY_URL} (${err.message}). ` +
          "Failing safe so an unverified policy date is never published. Retry the deploy."
      );
    }
    if (live) {
      throw new Error(
        "The privacy policy is already published but privacyPolicy.lastUpdated is still null. " +
          "Pin lastUpdated to the publication date before deploying to production again."
      );
    }
    policyDate = torontoDate(new Date());
    provisional = true;
  }

  const info = {
    deployEnv,
    sha,
    buildYear: Number(torontoDate(new Date()).slice(0, 4)),
    policyDate,
    provisional,
  };
  await writeFile(path.join(root, ".release.json"), JSON.stringify(info, null, 2) + "\n");
  console.log("release-info:", info);
}

main().catch((err) => {
  console.error(`release-info: ${err.message}`);
  process.exit(1);
});
