import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const BRIEF = [
  {
    file: "index.html",
    title: "Security Systems & Access Control Windsor ON | TeleGroup Security",
    description:
      "Access control, security cameras, alarms and intercoms for businesses and homes in Windsor & Essex County. Call 519-258-1888 for a free quote.",
    h1: "Security Systems & Access Control in Windsor, Ontario",
  },
  {
    file: "solutions.html",
    title: "Security Solutions Windsor | Cameras, Access Control, Alarms",
    description:
      "Card access, CCTV, alarm monitoring, video intercoms and network cabling, designed and installed by TeleGroup Security in Windsor-Essex.",
    h1: "Security Solutions for Windsor-Essex Businesses",
  },
  {
    file: "industries.html",
    title: "Commercial Security Windsor | Industries We Serve | TeleGroup",
    description:
      "Security and access control for offices, condos, retail, industrial, healthcare and parking facilities across Windsor & Essex County.",
    h1: "Security Systems for Every Industry in Windsor-Essex",
  },
  {
    file: "about.html",
    title: "About TeleGroup Security | Windsor Security Company",
    description:
      "Family-owned Windsor security company. Installers of access control, cameras, alarms and intercoms. 2473 Ouellette Ave, Suite 4.",
    h1: "About TeleGroup Security",
  },
  {
    file: "contact.html",
    title: "Contact TeleGroup Security | Free Security Quote Windsor",
    description:
      "Call 519-258-1888 or visit 2473 Ouellette Ave, Suite 4, Windsor. Free quotes on security cameras, access control and alarms.",
    h1: "Contact TeleGroup Security",
  },
  {
    file: "access-control.html",
    title: "Access Control Systems Windsor ON | Card & Keypad Entry | TeleGroup",
    h1: "Access Control Installation in Windsor, Ontario",
  },
  {
    file: "security-cameras.html",
    title: "Security Camera Installation Windsor ON | CCTV | TeleGroup",
    h1: "Security Camera & CCTV Installation in Windsor",
  },
  {
    file: "alarm-monitoring.html",
    title: "Alarm Systems & 24/7 Monitoring Windsor | TeleGroup Security",
    h1: "Alarm Systems and 24/7 Monitoring in Windsor-Essex",
  },
  {
    file: "intercoms.html",
    title: "Video Intercom & Door Entry Systems Windsor | TeleGroup",
    h1: "Video Intercom and Door Entry Systems in Windsor",
  },
  {
    file: "network-cabling.html",
    title: "Low Voltage & Network Cabling Windsor | TeleGroup Security",
    h1: "Low Voltage Wiring and Network Cabling in Windsor",
  },
  { file: "privacy-policy.html", h1: "Privacy Policy" },
];

const FOOTER_NAP =
  "TeleGroup Security, 2473 Ouellette Ave, Suite 4, Windsor, ON N8X 1L5, (519) 258-1888";

const decode = (s) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/<!-- -->/g, "")
    .replace(/\s+/g, " ")
    .trim();

let failures = 0;
const check = (ok, msg) => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${msg}`);
  if (!ok) failures++;
};

for (const page of BRIEF) {
  const html = await readFile(path.join(dist, page.file), "utf8");
  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const desc = decode(html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/)?.[1] ?? "");
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<!-- -->/g, "")));
  if (page.title) check(title === page.title, `${page.file} title: "${title}"`);
  if (page.description) check(desc === page.description, `${page.file} description matches brief`);
  check(h1s.length === 1 && h1s[0] === page.h1, `${page.file} H1: ${JSON.stringify(h1s)}`);
  const footer = decode(html.slice(html.indexOf('<footer'), html.indexOf("</footer>")).replace(/<!-- -->/g, ""));
  check(footer.includes(FOOTER_NAP), `${page.file} footer NAP line exact`);
  check(/href="\/privacy-policy"/.test(html), `${page.file} links to /privacy-policy`);
}

const home = await readFile(path.join(dist, "index.html"), "utf8");
const solutions = await readFile(path.join(dist, "solutions.html"), "utf8");
for (const slug of ["access-control", "security-cameras", "alarm-monitoring", "intercoms", "network-cabling"]) {
  check(home.includes(`href="/${slug}"`), `home links to /${slug}`);
  check(solutions.includes(`href="/${slug}"`), `solutions links to /${slug}`);
}

const contact = await readFile(path.join(dist, "contact.html"), "utf8");
check(
  decode(contact).includes("By sending this form you agree to our Privacy Policy."),
  "contact form privacy line present"
);
check(!/<iframe/i.test(contact), "contact page has no iframe before interaction");

const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
check(locs.length === 11 && new Set(locs).size === 11, `sitemap has 11 unique URLs (${locs.length})`);

console.log(failures ? `\n${failures} check(s) failed` : "\nAll checks passed");
process.exit(failures ? 1 : 0);
