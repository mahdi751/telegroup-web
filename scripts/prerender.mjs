import { readFile, writeFile, rm, access, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");
const SITE = "https://telegroup.ca";

const problems = [];
const fail = (msg) => problems.push(msg);

const SCHEMA_ALLOWLIST = {
  HomeAndConstructionBusiness: {
    props: ["@context", "@type", "@id", "name", "legalName", "url", "logo", "image", "telephone", "email", "address", "openingHoursSpecification", "areaServed", "sameAs"],
    required: ["name", "address", "url", "telephone"],
  },
  PostalAddress: {
    props: ["@type", "streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"],
    required: ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"],
  },
  OpeningHoursSpecification: { props: ["@type", "dayOfWeek", "opens", "closes"], required: ["dayOfWeek", "opens", "closes"] },
  City: { props: ["@type", "name"], required: ["name"] },
  Service: {
    props: ["@context", "@type", "name", "serviceType", "description", "url", "provider", "areaServed"],
    required: ["name", "serviceType", "provider", "areaServed"],
  },
  FAQPage: { props: ["@context", "@type", "mainEntity"], required: ["mainEntity"] },
  Question: { props: ["@type", "name", "acceptedAnswer"], required: ["name", "acceptedAnswer"] },
  Answer: { props: ["@type", "text"], required: ["text"] },
  ItemList: { props: ["@context", "@type", "name", "itemListElement"], required: ["itemListElement"] },
  ListItem: { props: ["@type", "position", "name", "url"], required: ["position", "url"] },
};

function checkNode(node, where) {
  if (Array.isArray(node)) return node.forEach((n) => checkNode(n, where));
  if (!node || typeof node !== "object") return;
  const keys = Object.keys(node);
  if (!("@type" in node)) {
    if (keys.length === 1 && keys[0] === "@id") return;
    fail(`${where}: JSON-LD object without @type: ${JSON.stringify(node).slice(0, 80)}`);
    return;
  }
  const rule = SCHEMA_ALLOWLIST[node["@type"]];
  if (!rule) {
    fail(`${where}: JSON-LD type not in allowlist: ${node["@type"]}`);
    return;
  }
  for (const k of keys) {
    if (!rule.props.includes(k)) fail(`${where}: property "${k}" not allowed on ${node["@type"]}`);
  }
  for (const k of rule.required) {
    if (node[k] === undefined || node[k] === "" || (Array.isArray(node[k]) && !node[k].length)) {
      fail(`${where}: ${node["@type"]} is missing required "${k}"`);
    }
  }
  for (const k of keys) if (typeof node[k] === "object") checkNode(node[k], where);
}

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");

function checkJsonLd(html, where) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
  const parsed = [];
  for (const [, raw] of blocks) {
    try {
      parsed.push(JSON.parse(raw));
    } catch (e) {
      fail(`${where}: JSON-LD does not parse (${e.message})`);
    }
  }
  const body = html.slice(html.indexOf("<body"));
  for (const node of parsed) {
    checkNode(node, where);
    if (node["@type"] === "FAQPage") {
      for (const q of node.mainEntity) {
        if (!body.includes(escapeHtml(q.name))) fail(`${where}: FAQ question not visible on page: ${q.name}`);
        if (!body.includes(escapeHtml(q.acceptedAnswer.text))) fail(`${where}: FAQ answer not visible on page: ${q.name}`);
      }
    }
    for (const key of ["logo", "image"]) if (typeof node[key] === "string") assetRefs.add(node[key]);
  }
  return parsed;
}

const assetRefs = new Set();

function collectAssets(html) {
  for (const m of html.matchAll(/\s(?:src|href)="([^"]+)"/g)) {
    const tag = html.lastIndexOf("<", m.index);
    const tagName = html.slice(tag + 1, tag + 8).toLowerCase();
    if (tagName.startsWith("a ") || tagName.startsWith("a\n")) continue;
    assetRefs.add(m[1]);
  }
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/gi)) {
    for (const part of m[1].split(",")) assetRefs.add(part.trim().split(/\s+/)[0]);
  }
  for (const m of html.matchAll(/<meta[^>]+(?:property|name)="(?:og:image|twitter:image)"[^>]*content="([^"]+)"/g)) {
    assetRefs.add(m[1]);
  }
}

async function verifyAssets() {
  const cssFiles = (await readdir(path.join(dist, "assets"))).filter((f) => f.endsWith(".css"));
  for (const f of cssFiles) {
    const css = await readFile(path.join(dist, "assets", f), "utf8");
    for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
      if (m[1].startsWith("/")) assetRefs.add(m[1]);
    }
  }
  for (const ref of assetRefs) {
    let local = null;
    if (ref.startsWith(SITE + "/")) local = ref.slice(SITE.length);
    else if (ref.startsWith("/") && !ref.startsWith("//")) local = ref;
    if (!local) continue;
    local = decodeURIComponent(local.split(/[?#]/)[0]);
    if (local === "/" || !path.extname(local)) continue;
    try {
      await access(path.join(dist, local));
    } catch {
      fail(`Missing asset referenced in output: ${ref}`);
    }
  }
}

/* Preview deploys mark the privacy policy noindex while its date is still
   "pending publication"; every other build must index it normally. */
const PREVIEW_NOINDEX = new Set(["/privacy-policy"]);

function checkPage(html, route, deployEnv) {
  const where = route.path;
  const body = html.slice(html.indexOf("<body"));
  const h1s = (body.match(/<h1[\s>]/g) || []).length;
  if (h1s !== 1) fail(`${where}: expected exactly 1 <h1>, found ${h1s}`);
  const titles = html.match(/<title[^>]*>[^<]+<\/title>/g) || [];
  if (titles.length !== 1) fail(`${where}: expected exactly 1 <title>, found ${titles.length}`);
  const descs = html.match(/<meta[^>]+name="description"/g) || [];
  if (descs.length !== 1) fail(`${where}: expected exactly 1 meta description, found ${descs.length}`);
  const previewNoindex = deployEnv === "preview" && PREVIEW_NOINDEX.has(route.path);
  if (previewNoindex) {
    if (!/name="robots"[^>]+noindex/.test(html)) fail(`${where}: preview build should be noindex`);
  } else if (route.indexable) {
    const expected = route.path === "/" ? `${SITE}/` : `${SITE}${route.path}`;
    const canon = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/);
    if (!canon || canon[1] !== expected) fail(`${where}: canonical should be ${expected}, got ${canon?.[1]}`);
    if (/name="robots"[^>]+noindex/.test(html)) fail(`${where}: indexable page is marked noindex`);
  }
  for (const prop of ["og:title", "og:description", "og:image", "og:type"]) {
    if (!html.includes(`property="${prop}"`)) fail(`${where}: missing ${prop}`);
  }
  if (/<(?:iframe|script|img|link)\b[^>]+(?:google\.[a-z.]+\/maps|maps\.gstatic\.com|maps\.googleapis\.com)/i.test(html)) {
    fail(`${where}: Google Maps resource present before user interaction`);
  }
  const text = body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  if (text.length < 400) fail(`${where}: rendered body text looks empty (${text.length} chars)`);
}

function inject(template, { html, head, htmlAttributes }, extraHead) {
  if (!template.includes('<div id="root"></div>')) throw new Error("Template is missing <div id=\"root\"></div>");
  let out = template.replace("</head>", `${head}${extraHead}</head>`);
  out = out.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (htmlAttributes) out = out.replace('<html lang="en">', `<html lang="en" ${htmlAttributes}>`);
  return out;
}

function routeAssets(manifest, moduleKey) {
  if (!moduleKey) return "";
  if (!manifest[moduleKey]) {
    fail(`Vite manifest has no entry for ${moduleKey}`);
    return "";
  }
  const css = new Set();
  const js = new Set();
  const visit = (key, isRoot) => {
    const chunk = manifest[key];
    if (!chunk || chunk.isEntry) return;
    if (isRoot || !js.has(chunk.file)) {
      js.add(chunk.file);
      (chunk.css || []).forEach((f) => css.add(f));
      (chunk.imports || []).forEach((k) => visit(k, false));
    }
  };
  visit(moduleKey, true);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
  ].join("");
}

function sitemapXml(routes, release) {
  const urls = routes
    .filter((r) => r.indexable)
    .map((r) => {
      const loc = r.path === "/" ? `${SITE}/` : `${SITE}${r.path}`;
      const lastmod = r.lastmod === "release" ? release.policyDate : r.lastmod;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
        `    <priority>${r.priority.toFixed(1)}</priority>`,
        "  </url>",
      ]
        .filter(Boolean)
        .join("\n");
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

async function main() {
  const release = JSON.parse(await readFile(path.join(root, ".release.json"), "utf8"));
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  const entry = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);
  const { render, routes, NOT_FOUND_PATH, NOT_FOUND_MODULE } = entry;
  const manifestPath = path.join(dist, ".vite", "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

  const releaseMeta = `<meta name="tg-release" content="${release.sha}" />`;
  const seen = new Set();

  for (const route of routes) {
    if (seen.has(route.path)) fail(`Duplicate route ${route.path}`);
    seen.add(route.path);
    const result = await render(route.path);
    const html = inject(template, result, releaseMeta + routeAssets(manifest, route.module));
    checkPage(html, route, release.deployEnv);
    checkJsonLd(html, route.path);
    collectAssets(html);
    const file = route.path === "/" ? "index.html" : `${route.path.slice(1)}.html`;
    await writeFile(path.join(dist, file), html);
    console.log(`prerendered ${route.path} -> dist/${file}`);
  }

  const nf = await render(NOT_FOUND_PATH);
  const nfHtml = inject(template, nf, releaseMeta + routeAssets(manifest, NOT_FOUND_MODULE));
  if (!/name="robots"[^>]+noindex/.test(nfHtml)) fail("404 page is not noindex");
  if ((nfHtml.match(/<h1[\s>]/g) || []).length !== 1) fail("404 page should have exactly 1 <h1>");
  collectAssets(nfHtml);
  await writeFile(path.join(dist, "404.html"), nfHtml);
  console.log("prerendered 404 -> dist/404.html");

  await writeFile(path.join(dist, "sitemap.xml"), sitemapXml(routes, release));
  console.log(`sitemap.xml: ${routes.filter((r) => r.indexable).length} URLs`);

  await verifyAssets();
  await rm(serverDir, { recursive: true, force: true });
  await rm(path.join(dist, ".vite"), { recursive: true, force: true });

  if (problems.length) {
    console.error(`\nPrerender checks failed (${problems.length}):`);
    for (const p of problems) console.error(`  - ${p}`);
    process.exit(1);
  }
  console.log(`All prerender checks passed (${assetRefs.size} asset references verified).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
