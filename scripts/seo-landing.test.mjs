import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { collectStaticUrls } from "./generate-sitemap.mjs";
import { CANONICAL_ORIGIN } from "./site-host.mjs";

const LANDINGS = [
  {
    slug: "timestamp",
    titleRe: /时间戳转换/,
    h1Re: /<h1[^>]*>\s*在线时间戳转换工具\s*<\/h1>/i,
  },
  {
    slug: "base64",
    titleRe: /Base64/,
    h1Re: /<h1[^>]*>\s*在线 Base64 编码解码工具\s*<\/h1>/i,
  },
  {
    slug: "regex",
    titleRe: /正则/,
    h1Re: /<h1[^>]*>\s*在线正则表达式测试工具\s*<\/h1>/i,
  },
];

function metaContent(html, attrName, attrValue) {
  const re = new RegExp(
    `<meta\\b[^>]*\\b${attrName}=["']${attrValue}["'][^>]*\\bcontent=["']([^"']*)["'][^>]*>` +
      `|` +
      `<meta\\b[^>]*\\bcontent=["']([^"']*)["'][^>]*\\b${attrName}=["']${attrValue}["'][^>]*>`,
    "i",
  );
  const m = html.match(re);
  return m ? (m[1] ?? m[2] ?? "") : null;
}

test("SEO landing shells expose unique static H1, FAQ, related links, and GitHub profile", () => {
  for (const landing of LANDINGS) {
    const path = `tools/${landing.slug}/index.html`;
    const html = readFileSync(path, "utf8");
    assert.match(html, landing.titleRe, path);
    assert.match(html, landing.h1Re, path);
    assert.doesNotMatch(html, /<h1[^>]*>\s*加载中/i, path);
    assert.match(html, /tool-seo-faq/i, path);
    assert.match(html, /FAQPage/i, path);
    assert.match(html, /SoftwareApplication/i, path);
    assert.match(html, /使用步骤/i, path);
    assert.match(html, /href=["']\.\.\/["']/i, path);
    assert.match(html, /href=["']\.\.\/\.\.\/index\.html["']/i, path);
    assert.match(html, /https:\/\/github\.com\/SongYuanKun(?!\/)/, path);
    assert.match(html, /https:\/\/koen\.songyuankun\.top/, path);
    assert.equal(metaContent(html, "name", "robots"), "index,follow,max-image-preview:large");
    assert.equal(
      html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i)?.[1]
        || html.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*\brel=["']canonical["']/i)?.[1],
      `${CANONICAL_ORIGIN}/tools/${landing.slug}/`,
    );
  }
});

test("legacy pages/tools implementations are noindex so sitemap keeps a single canonical per tool", () => {
  const locations = collectStaticUrls(process.cwd()).map(({ loc }) => loc);
  for (const landing of LANDINGS) {
    assert.ok(locations.includes(`${CANONICAL_ORIGIN}/tools/${landing.slug}/`));
    assert.ok(!locations.includes(`${CANONICAL_ORIGIN}/pages/tools/${landing.slug}.html`));
    const html = readFileSync(`pages/tools/${landing.slug}.html`, "utf8");
    assert.match(html, /noindex/i);
  }
  // Remaining redirect shells should also stay out of the sitemap.
  assert.ok(!locations.some((loc) => /\/pages\/tools\/(?!index\.html).+\.html$/.test(loc.replace(CANONICAL_ORIGIN, ""))));
});

test("shared footer advertises the GitHub profile homepage", () => {
  const footer = readFileSync("js/footer.js", "utf8");
  assert.match(footer, /https:\/\/github\.com\/SongYuanKun(?!\/)/);
  assert.match(footer, /https:\/\/github\.com\/SongYuanKun\/dev-tools-nav/);
  assert.match(footer, /https:\/\/koen\.songyuankun\.top/);
});

test("homepage ships absolute social images and WebSite structured data", () => {
  const html = readFileSync("index.html", "utf8");
  assert.equal(metaContent(html, "property", "og:image"), `${CANONICAL_ORIGIN}/assets/avatar.jpg`);
  assert.equal(metaContent(html, "name", "twitter:image"), `${CANONICAL_ORIGIN}/assets/avatar.jpg`);
  assert.match(html, /application\/ld\+json[\s\S]*WebSite/);
  assert.match(html, /rel=["']me["'][^>]*href=["']https:\/\/github\.com\/SongYuanKun["']/i);
  assert.match(html, /https:\/\/github\.com\/SongYuanKun(?!\/)/);
});

test("tools-shell preserves static SEO document titles", () => {
  const source = readFileSync("js/tools-shell.js", "utf8");
  assert.match(source, /在线工具 · Koen的工具箱/);
  assert.match(source, /currentTitle/);
});
