# SEO 审计报告（2026-12）

审计对象：`SongYuanKun/dev-tools-nav` 仓库与线上站点 [https://tools.songyuankun.top/](https://tools.songyuankun.top/)（GitHub Pages 镜像 [https://songyuankun.github.io/dev-tools-nav/](https://songyuankun.github.io/dev-tools-nav/)）。  
方法：对照仓库 HTML / `robots.txt` / `sitemap.xml` 与线上响应；**不编造搜索量或流量数字**。  
与 PR #55（JSON FAQ / CodeMirror 查找面板，已关闭）的重叠：本 PR **不修改** `css/json-workbench.css`、`js/json-workbench.*`、`scripts/json-page.test.mjs`；仅通过 `generate-sitemap` 重写 `sitemap.xml`（可能顺带刷新 lastmod），未改 JSON 页业务逻辑。

---

## 一、现状摘要

| 项 | 结论 |
|----|------|
| 首页 title / description / canonical | 有；canonical 指向 `tools.songyuankun.top` |
| 首页 OG / Twitter | 有 OG；审计时 `og:image` 为相对路径，缺 `twitter:image` |
| 自研工具 URL | 13 个 `/tools/{slug}/` 独立路径，各有唯一 title / description / canonical |
| 工具页正文可索引性 | JSON 为完整落地页；多数壳层 H1 曾为「加载中…」，正文依赖 iframe + JS |
| `robots.txt` | 存在；Sitemap 指向自定义域 |
| `sitemap.xml` | 存在；loc 均为 `https://tools.songyuankun.top/...`，不含 github.io |
| 结构化数据 | JSON / 部分 `pages/tools` / 博客 / details 有；首页此前缺失 WebSite |
| 镜像重复内容 | 镜像页已自指 canonical 到自定义域；sitemap 不列镜像 |
| 页脚 GitHub | 统一页脚原链到**仓库**；个人主页 `https://github.com/SongYuanKun` 不够显式 |

---

## 二、按影响排序的发现

### P0 · 工具壳层几乎无可抓正文（高）

`/tools/timestamp/` 等壳层虽有独立 meta，但首屏 H1 为「加载中…」，主体在 iframe 中从 `pages/tools/*.html?embed=1` 加载。不执行 JS 的抓取器看不到简介、步骤、FAQ。  
**本 PR**：为时间戳 / Base64 / 正则三个壳层补齐静态 H1、简介、步骤、FAQ、相关内链与 JSON-LD。

### P0 · 壳层 JS 覆盖 SEO title（高）

`js/tools-shell.js` 曾把 `document.title` 统一写成「{工具名} · 在线工具」，覆盖 HTML 中更完整的关键词标题。  
**本 PR**：仅在标题仍为通用占位时才回退覆盖。

### P1 · sitemap 同时收录跳转壳与规范 URL（中）

`pages/tools/*.html`（除 json）可索引且进 sitemap，同时 JS 跳转到 `/tools/{slug}/` 且 canonical 相同 → 重复收录噪音。  
**本 PR**：将这些兼容页改为 `noindex,follow`，由 `generate-sitemap` 自动移出 sitemap。

### P1 · 首页分享图与品牌实体（中）

相对路径 `og:image` 在部分爬虫/IM 预览下解析失败；缺 `twitter:image`；缺站点级结构化数据与 `rel="me"`。  
**本 PR**：绝对 OG/Twitter 图、WebSite JSON-LD、`rel="me"` → GitHub 主页。

### P1 · GitHub 个人主页可见性（中）

需求是链到 [https://github.com/SongYuanKun](https://github.com/SongYuanKun)。统一页脚原「GitHub」指向仓库。  
**本 PR**：页脚「GitHub」→ 个人主页，另增「本仓库」；首页静态脚注同步；三个落地页静态脚注含个人页 + GitHub。

### P2 · github.io 镜像重复（低–中，已部分缓解）

线上镜像 HTML 的 canonical / og:url 已指向自定义域；`robots.txt` Sitemap 也指向自定义域。  
**本 PR**：在 `robots.txt` 注释标明规范主机与镜像关系。剩余：Search Console 属性验证、必要时镜像侧加强约束（见「未做」）。

### P2 · 其余工具壳层仍偏薄（中，部分未做）

jwt、sql、uuid、qrcode 等仍是薄壳。JSON 已有完整落地页，本轮未再动（避开 PR #55 触达面）。

### P2 · 其他观察（低）

- 首页 keywords meta 存在（搜索引擎权重很低，可保留）。
- `search-console.html` 等运维页仍在 sitemap；是否保留需产品决定。
- 工具中心 `/tools/` 标题与首页略有品牌写法差异，无功能影响。

---

## 三、本 PR 已修复

1. **审计文档**：本文件。
2. **GitHub 主页链接**：`js/footer.js` + 首页静态脚注 + 三个落地页脚注。
3. **低风险 SEO**：首页绝对 OG/Twitter 图、WebSite JSON-LD、`rel="me"`；`tools-shell` 保留 SEO title；`pages/tools` 兼容页 noindex；`robots.txt` 注释；再生 `sitemap.xml`。
4. **三个 SEO 落地页**（规范 URL 即工具壳层，内嵌原工具）：
   - `/tools/timestamp/` — 时间戳转换
   - `/tools/base64/` — Base64 编码解码
   - `/tools/regex/` — 正则表达式测试

### 选型理由（定性，无虚构数字）

公开的中文「开发者在线工具」合集（如 AllUtility、dopng、danfio、同类开源工具箱）几乎都把 **JSON 格式化、时间戳转换、Base64、正则测试** 放在核心套件。JSON 本站已有完整落地页，故本轮选另外三个高频词对应工具，并保持与仓库实装一致。

---

## 四、刻意未做 / 后续建议

| 项 | 原因 |
|----|------|
| 其余 9 个薄壳落地页 | 控制 PR 范围；可按同一模板继续 |
| 改 JSON 页 / json-workbench | 避开与 PR #55 同文件冲突 |
| 提交 Search Console / 百度站长 | 需站长账号，超出代码改动 |
| 镜像 301 到自定义域 | 属 DNS/Pages/1Panel 运维，非本仓库静态可单独完成 |
| 外链外推、内容外发 | 非本 PR 范围 |
| 编造关键词搜索量 | 审计原则禁止 |

---

## 五、预览方式

```bash
npx --yes serve -l 4173 .
# 打开：
# http://127.0.0.1:4173/
# http://127.0.0.1:4173/tools/timestamp/
# http://127.0.0.1:4173/tools/base64/
# http://127.0.0.1:4173/tools/regex/
```

自检：`npm test`；涉及生成物时 `npm run check:generated`。
