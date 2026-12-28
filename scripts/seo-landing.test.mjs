import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { collectStaticUrls } from "./generate-sitemap.mjs";
import { CANONICAL_ORIGIN } from "./site-host.mjs";

const LANDINGS = [
  { slug: "json", titleRe: /JSON/, h1Re: /<h1[^>]*>\s*JSON 工作台\s*<\/h1>/i },
  { slug: "timestamp", titleRe: /时间戳转换/, h1Re: /<h1[^>]*>\s*在线时间戳转换工具\s*<\/h1>/i },
  { slug: "base64", titleRe: /Base64/, h1Re: /<h1[^>]*>\s*在线 Base64 编码解码工具\s*<\/h1>/i },
  { slug: "regex", titleRe: /正则/, h1Re: /<h1[^>]*>\s*在线正则表达式测试工具\s*<\/h1>/i },
  { slug: "jwt", titleRe: /JWT/, h1Re: /<h1[^>]*>\s*在线 JWT 解码器\s*<\/h1>/i },
  { slug: "uuid", titleRe: /UUID/, h1Re: /<h1[^>]*>\s*在线 UUID 生成器\s*<\/h1>/i },
  { slug: "hash", titleRe: /哈希/, h1Re: /<h1[^>]*>\s*在线哈希生成器\s*<\/h1>/i },
  { slug: "url-encode", titleRe: /URL/, h1Re: /<h1[^>]*>\s*在线 URL 编解码\s*<\/h1>/i },
  { slug: "sql-formatter", titleRe: /SQL/, h1Re: /<h1[^>]*>\s*在线 SQL 格式化工具\s*<\/h1>/i },
  { slug: "qrcode", titleRe: /二维码/, h1Re: /<h1[^>]*>\s*在线二维码生成器\s*<\/h1>/i },
  { slug: "diff", titleRe: /Diff/, h1Re: /<h1[^>]*>\s*在线文本 Diff 对比工具\s*<\/h1>/i },
  { slug: "color", titleRe: /颜色/, h1Re: /<h1[^>]*>\s*在线颜色转换工具\s*<\/h1>/i },
  { slug: "cron", titleRe: /Cron/, h1Re: /<h1[^>]*>\s*在线 Cron 表达式生成器\s*<\/h1>/i },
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

function canonicalHref(html) {
  return (
    html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*\bhref=["']([^"']+)["']/i)?.[1]
    || html.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*\brel=["']canonical["']/i)?.[1]
    || null
  );
}

test("all 13 tool shells expose static H1, FAQ, blog links, and unique SEO meta", () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const landing of LANDINGS) {
    const path = `tools/${landing.slug}/index.html`;
    const html = readFileSync(path, "utf8");
    assert.match(html, landing.titleRe, path);
    assert.match(html, landing.h1Re, path);
    assert.doesNotMatch(html, /<h1[^>]*>\s*加载中/i, path);
    assert.doesNotMatch(html, /id=["']toolTitle["'][^>]*>\s*加载中/i, path);
    assert.match(html, /FAQPage/i, path);
    assert.match(html, /SoftwareApplication|WebApplication/i, path);
    assert.match(html, /使用步骤|怎么用/i, path);
    assert.match(html, /相关文章\s*\/\s*作者博客|作者博客/i, path);
    assert.match(html, /https:\/\/juejin\.cn\/user\/1767670425871703/, path);
    assert.match(html, /https:\/\/blog\.csdn\.net\/syk123839070/, path);
    assert.match(html, /href=["']\.\.\/[^"']+\/["']/i, path);
    assert.equal(metaContent(html, "name", "robots"), "index,follow,max-image-preview:large", path);
    assert.equal(canonicalHref(html), `${CANONICAL_ORIGIN}/tools/${landing.slug}/`, path);
    assert.ok(metaContent(html, "name", "description"), path);
    assert.ok(metaContent(html, "property", "og:title"), path);
    assert.ok(metaContent(html, "property", "og:description"), path);
    assert.equal(metaContent(html, "property", "og:url"), `${CANONICAL_ORIGIN}/tools/${landing.slug}/`, path);
    assert.ok(metaContent(html, "property", "og:image"), path);

    const title = html.match(/<title>([^<]*)<\/title>/i)?.[1] || "";
    const desc = metaContent(html, "name", "description") || "";
    assert.ok(title, path);
    assert.ok(!titles.has(title), `duplicate title: ${title}`);
    assert.ok(!descriptions.has(desc), `duplicate description on ${path}`);
    titles.add(title);
    descriptions.add(desc);
  }
  assert.equal(LANDINGS.length, 13);
});

test("legacy pages/tools implementations are noindex so sitemap keeps a single canonical per tool", () => {
  const locations = collectStaticUrls(process.cwd()).map(({ loc }) => loc);
  for (const landing of LANDINGS) {
    assert.ok(locations.includes(`${CANONICAL_ORIGIN}/tools/${landing.slug}/`));
    const legacyPath = `pages/tools/${landing.slug}.html`;
    assert.ok(!locations.includes(`${CANONICAL_ORIGIN}/${legacyPath}`));
    const html = readFileSync(legacyPath, "utf8");
    assert.match(html, /noindex/i);
  }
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

test("tool SEO landings stay in sync with tools directory inventory", () => {
  const slugs = readdirSync("tools", { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(slugs, LANDINGS.map((item) => item.slug).sort());
});
