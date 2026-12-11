import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const required = [
  "out/.nojekyll",
  "out/_headers",
  "out/index.html",
  "out/404.html",
  "out/projects/index.html",
  "out/docs/index.html",
  "out/llms.txt",
  "out/agent-gateway.json",
  "out/.well-known/kimetsu-agents.json",
  "out/well-known/kimetsu-agents.json",
  "out/schemas/agent-directory-v1.schema.json",
  "out/sitemap.xml",
];

await Promise.all(required.map((path) => access(path)));

const gateway = JSON.parse(await readFile("out/agent-gateway.json", "utf8"));
if (
  gateway.authentication?.required !== false ||
  gateway.constraints?.read_only !== true
) {
  throw new Error(
    "Static agent gateway must remain credential-free and read-only.",
  );
}

// Check the built HTML, not the metadata source: layout metadata is inherited
// and previously made every documentation page canonicalize to the homepage.
const sitemap = await readFile("out/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => new URL(match[1]),
);
assert.ok(urls.length > 2, "The sitemap must include documentation pages.");

for (const url of urls) {
  assert.equal(url.origin, "https://kimetsu.dev");
  assert.ok(url.pathname.endsWith("/"), `Trailing slash missing: ${url}`);
  const html = await readFile(`out${url.pathname}index.html`, "utf8");
  const canonical = [...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/g)];
  assert.equal(canonical.length, 1, `Expected one canonical URL: ${url}`);
  assert.ok(
    canonical[0][0].includes(`href="${url.href}"`),
    `Canonical URL does not match the sitemap: ${url}`,
  );
  const openGraphUrl = [
    ...html.matchAll(/<meta\b[^>]*\bproperty="og:url"[^>]*>/g),
  ];
  assert.equal(openGraphUrl.length, 1, `Expected one Open Graph URL: ${url}`);
  assert.ok(
    openGraphUrl[0][0].includes(`content="${url.href}"`),
    `Open Graph URL does not match the sitemap: ${url}`,
  );
}

console.log(`verified canonical and Open Graph URLs for ${urls.length} pages`);
console.log(`verified ${required.length} required static routes`);
