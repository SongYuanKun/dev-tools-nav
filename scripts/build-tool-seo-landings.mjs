#!/usr/bin/env node
/**
 * One-shot / regenerable writer for tools/{slug}/index.html SEO shells.
 * Mirrors the hand-authored timestamp/base64/regex landing pattern.
 */
import { writeFileSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

const BLOG_LINKS = [
  {
    href: "https://juejin.cn/user/1767670425871703",
    title: "掘金",
    desc: "作者在掘金的公开主页与技术文章",
  },
  {
    href: "https://blog.csdn.net/syk123839070",
    title: "CSDN 博客",
    desc: "作者在 CSDN 的公开主页与原创文章",
  },
];

/** @type {Array<Record<string, any>>} */
const LANDINGS = [
  {
    slug: "jwt",
    kicker: "本机工具 · 安全",
    h1: "在线 JWT 解码器",
    title: "在线 JWT 解码器 - JSON Web Token 解析工具 | Koen的工具箱",
    description:
      "免费在线 JWT 解码器：解析 Header/Payload、安全检查、HS256/384/512 HMAC 与 RS256 验签、Token 生成。数据仅在浏览器本地处理。",
    keywords: "JWT解码,JWT验签,JSON Web Token,HS256,RS256,在线JWT",
    ogDescription: "浏览器本地解析 JWT，支持安全检查、HMAC/RS256 验签与 Token 生成，不上传服务器。",
    twitterTitle: "在线 JWT 解码器 | Koen的工具箱",
    twitterDescription: "浏览器本地解析 JWT，支持验签与生成。",
    appDescription:
      "在浏览器中解码 JWT、查看标准声明中文说明、执行安全检查，并用 HS256/384/512 或 RS256（PEM/JWKS）验签；也可本地生成 HMAC Token。",
    workbenchTitle: "JWT 解码器",
    workbenchDesc: "解码、验签与生成，本地处理。",
    lead:
      "粘贴 JSON Web Token，立即拆分 Header / Payload，查看标准声明的中文说明，并运行 alg=none、过期时间等安全检查。支持 HS256/384/512 HMAC 与 RS256（粘贴 PEM 或浏览器直连 JWKS）验签，也可在本地用共享密钥生成 Token。密钥与 Token 都留在当前浏览器。",
    steps: [
      { title: "粘贴 Token", text: "支持带 Bearer 前缀；工具会自动去掉前缀再解析三段结构。" },
      { title: "阅读声明与安全提示", text: "查看 Header/Payload JSON，并留意过期、alg=none 等检查项。" },
      { title: "验签或生成", text: "用 HMAC 密钥或 RS256 公钥/JWKS 验签；或在「生成」页用 HS* 算法签发新 Token。" },
    ],
    faqs: [
      {
        q: "Token 或密钥会上传到服务器吗？",
        a: "不会。解码、安全检查、HMAC/RS256 验签与生成都在当前浏览器完成；JWKS 由浏览器直连目标站拉取，本站不代拉密钥。",
      },
      {
        q: "支持哪些验签算法？",
        a: "HMAC 支持 HS256 / HS384 / HS512；非对称验签当前支持 RS256（粘贴 PEM 公钥，或填写可被浏览器 CORS 访问的 JWKS URL）。生成器仅支持 HS*。",
      },
      {
        q: "安全检查会看哪些问题？",
        a: "会提示缺少 alg、alg=none、签名缺失、过期/未生效时间声明，以及 HMAC 与 PEM 混用等容易踩坑的配置。",
      },
      {
        q: "为什么 JWKS 拉取失败？",
        a: "常见原因是目标 JWKS 站点未允许浏览器跨域。可改用粘贴 PEM 公钥，或让 JWKS 站点开放 CORS。",
      },
    ],
    related: [
      { href: "../json/", title: "JSON 工作台", desc: "编辑或美化 Payload JSON" },
      { href: "../timestamp/", title: "时间戳转换", desc: "核对 iat / exp 等 Unix 时间" },
      { href: "../base64/", title: "Base64 编解码", desc: "JWT 各段本身是 Base64URL" },
    ],
  },
  {
    slug: "uuid",
    kicker: "本机工具 · 标识符",
    h1: "在线 UUID 生成器",
    title: "在线 UUID 生成器 - UUID v4 / v7 | Koen的工具箱",
    description:
      "免费在线 UUID / GUID 生成器：批量生成 UUID v4（随机）与 UUID v7（时间排序），支持大小写与连字符开关，浏览器本地运行。",
    keywords: "UUID生成器,GUID,UUID v4,UUID v7,在线UUID",
    ogDescription: "批量生成 UUID v4 / v7，可切换大小写与连字符，本地处理。",
    twitterTitle: "在线 UUID 生成器 | Koen的工具箱",
    twitterDescription: "UUID v4 / v7 批量生成，本地运行。",
    appDescription:
      "在浏览器中批量生成 UUID v4 或 RFC 9562 UUID v7，支持大写与去连字符格式，一键复制列表。",
    workbenchTitle: "UUID 生成器",
    workbenchDesc: "批量生成 UUID v4 / v7，本地处理。",
    lead:
      "按需批量生成 UUID（GUID）。默认 UUID v4 适合随机主键；UUID v7 把时间戳编进标识，便于按时间排序。可切换大写、去掉连字符，并一键复制整份列表。随机源优先使用浏览器 Web Crypto，数据不出本机。",
    steps: [
      { title: "选择版本与数量", text: "在 UUID v4（随机）与 UUID v7（时间排序）之间切换，并设置生成条数。" },
      { title: "调整格式", text: "按需要开启大写，或去掉连字符以适配部分系统字段。" },
      { title: "复制结果", text: "生成后一键复制全部 UUID 列表，粘贴到代码、配置或数据库脚本。" },
    ],
    faqs: [
      {
        q: "生成的 UUID 会上传吗？",
        a: "不会。生成与格式化都在当前浏览器完成，不会发往服务端。",
      },
      {
        q: "v4 和 v7 有什么区别？",
        a: "v4 几乎全是随机位；v7 按 RFC 9562 把 Unix 毫秒时间写入前缀，更适合需要大致时间序的主键。",
      },
      {
        q: "随机性是否可靠？",
        a: "优先使用 crypto.randomUUID / getRandomValues；在不支持时才回退到手写构造。",
      },
      {
        q: "能去掉连字符或改成大写吗？",
        a: "可以。页面提供大写与连字符开关，适合不同语言库或存储格式。",
      },
    ],
    related: [
      { href: "../hash/", title: "哈希生成器", desc: "需要摘要而不是随机 ID 时用哈希" },
      { href: "../jwt/", title: "JWT 解码", desc: "查看 Token 里的 jti 等标识声明" },
      { href: "../json/", title: "JSON 工作台", desc: "把 UUID 填进接口样例 JSON" },
    ],
  },
  {
    slug: "hash",
    kicker: "本机工具 · 摘要",
    h1: "在线哈希生成器",
    title: "在线哈希生成器 - MD5 / SHA | Koen的工具箱",
    description:
      "免费在线哈希生成器：计算 MD5、SHA-1、SHA-256、SHA-384、SHA-512 摘要，支持 Hex / Base64 输出与 ≤2MB 小文件，浏览器本地处理。",
    keywords: "哈希生成器,MD5,SHA-256,SHA-512,在线摘要,文件哈希",
    ogDescription: "MD5 / SHA 系列摘要，Hex 或 Base64 输出，支持小文件，本地处理。",
    twitterTitle: "在线哈希生成器 | Koen的工具箱",
    twitterDescription: "MD5 / SHA 本地计算，支持文本与小文件。",
    appDescription:
      "在浏览器中计算文本或小文件的 MD5、SHA-1、SHA-256、SHA-384、SHA-512 摘要，输出 Hex 或 Base64。",
    workbenchTitle: "哈希生成器",
    workbenchDesc: "MD5 / SHA 摘要，本地处理。",
    lead:
      "输入文本或选择不超过 2MB 的本地文件，即可计算 MD5、SHA-1、SHA-256、SHA-384、SHA-512 摘要。输出可选小写 Hex 或 Base64，适合核对下载完整性、对比配置指纹。计算在浏览器完成，文件不会上传。",
    steps: [
      { title: "选择算法与输出格式", text: "按场景选择 MD5 或 SHA 系列，并指定 Hex / Base64。" },
      { title: "输入文本或选择文件", text: "直接粘贴字符串，或读取 ≤2MB 的本地文件内容。" },
      { title: "复制摘要", text: "查看结果后一键复制，用于校验或写入文档。" },
    ],
    faqs: [
      {
        q: "原文或文件会上传吗？",
        a: "不会。摘要计算只在当前浏览器执行；文件也仅在本机读取。",
      },
      {
        q: "支持哪些算法？",
        a: "支持 MD5，以及 SHA-1、SHA-256、SHA-384、SHA-512。SHA 系列走 Web Crypto；MD5 为本地实现。",
      },
      {
        q: "文件大小有限制吗？",
        a: "页面按小文件场景设计，建议不超过 2MB，避免浏览器内存压力。",
      },
      {
        q: "MD5 还能用来做安全校验吗？",
        a: "MD5 已不适合抗碰撞安全场景，但仍常用于非安全完整性核对；安全场景请优先 SHA-256 及以上。",
      },
    ],
    related: [
      { href: "../base64/", title: "Base64 编解码", desc: "需要编码传输而不是摘要时" },
      { href: "../uuid/", title: "UUID 生成器", desc: "需要随机标识而不是内容指纹" },
      { href: "../diff/", title: "文本 Diff", desc: "对比两段文本内容差异" },
    ],
  },
  {
    slug: "url-encode",
    kicker: "本机工具 · 编码解码",
    h1: "在线 URL 编解码",
    title: "在线 URL 编解码 - encodeURIComponent / 表单编码 | Koen的工具箱",
    description:
      "免费在线 URL 编解码：支持 encodeURIComponent、encodeURI 与表单编码（空格为 +）互转，百分号解码，浏览器本地运行。",
    keywords: "URL编码,URL解码,encodeURIComponent,百分号编码,表单编码,application/x-www-form-urlencoded",
    ogDescription: "encodeURIComponent / encodeURI / 表单编码互转，本地处理。",
    twitterTitle: "在线 URL 编解码 | Koen的工具箱",
    twitterDescription: "百分号编码与表单编码互转，本地运行。",
    appDescription:
      "在浏览器中在 encodeURIComponent、encodeURI 与表单编码（空格→+）之间转换，并支持对应解码。",
    workbenchTitle: "URL 编解码",
    workbenchDesc: "百分号与表单编码互转，本地处理。",
    lead:
      "在查询参数、路径片段与 application/x-www-form-urlencoded 表单编码之间快速转换。可选 encodeURIComponent（编码最多）、encodeURI（保留 :/?# 等）或空格变成 + 的表单编码，并支持对应解码。全程本地，适合调试前端路由与接口参数。",
    steps: [
      { title: "选择模式", text: "编码或解码，并区分 Component、URI 与表单（+ 空格）三种规则。" },
      { title: "粘贴文本", text: "输入原始字符串或已百分号编码的内容。" },
      { title: "复制结果", text: "一键复制转换结果，粘贴到地址栏、表单或代码。" },
    ],
    faqs: [
      {
        q: "内容会上传吗？",
        a: "不会。编解码都在当前浏览器完成。",
      },
      {
        q: "encodeURIComponent 和 encodeURI 差在哪？",
        a: "encodeURIComponent 会编码更多保留字符，适合单个参数值；encodeURI 保留 :/?#[]@ 等，更接近「整段 URL」编码。",
      },
      {
        q: "表单编码为什么把空格变成 +？",
        a: "这是 application/x-www-form-urlencoded 的常见写法；解码时会把 + 还原为空格。",
      },
      {
        q: "和 Base64 工具有什么区别？",
        a: "本页专注百分号 / 表单编码；Base64、Unicode、HTML 实体等请用 Base64 编解码页。",
      },
    ],
    related: [
      { href: "../base64/", title: "Base64 编解码", desc: "Base64 / Unicode / HTML 实体" },
      { href: "../jwt/", title: "JWT 解码", desc: "Token 查询参数常需 URL 解码" },
      { href: "../regex/", title: "正则测试", desc: "抽取或校验 URL 片段" },
    ],
  },
  {
    slug: "sql-formatter",
    kicker: "本机工具 · 数据库",
    h1: "在线 SQL 格式化工具",
    title: "在线 SQL 格式化工具 - SQL 美化与整理 | Koen的工具箱",
    description:
      "免费在线 SQL 格式化与压缩：支持 MySQL / PostgreSQL 方言关键词提示、结构分析与 DELETE/UPDATE 无 WHERE 等风险提醒，浏览器本地处理。",
    keywords: "SQL格式化,SQL美化,SQL压缩,MySQL,PostgreSQL,在线SQL",
    ogDescription: "SQL 格式化 / 压缩 / 结构分析，含方言提示与基础风险提醒，本地处理。",
    twitterTitle: "在线 SQL 格式化工具 | Koen的工具箱",
    twitterDescription: "格式化、压缩并分析 SQL，本地运行。",
    appDescription:
      "在浏览器中格式化或压缩 SQL，识别常见表名结构，并提示 MySQL/PostgreSQL 方言相关关键词与基础风险。",
    workbenchTitle: "SQL 格式化",
    workbenchDesc: "格式化、压缩与结构分析，本地处理。",
    lead:
      "把难读的 SQL 整理成缩进清晰的语句，或压缩成单行便于日志检索。可选 MySQL / PostgreSQL 方言以增强关键词识别，并查看结构分析与基础风险提醒（如 DELETE/UPDATE 缺少 WHERE、SELECT *）。语句只在浏览器中处理。",
    steps: [
      { title: "粘贴 SQL", text: "把查询、更新或脚本粘贴到输入区，必要时选择方言。" },
      { title: "格式化或压缩", text: "用格式化模式美化缩进，或切换压缩模式得到单行输出。" },
      { title: "查看分析与风险", text: "阅读结构摘要，留意无 WHERE 的写操作等基础提醒后再复制结果。" },
    ],
    faqs: [
      {
        q: "SQL 会上传到服务器吗？",
        a: "不会。格式化、压缩与分析都在当前浏览器完成。",
      },
      {
        q: "方言选项做什么？",
        a: "可切换 MySQL 或 PostgreSQL，以补充方言关键词识别；也会提供 standard 通用模式。",
      },
      {
        q: "风险提醒准确吗？",
        a: "只做启发式检查，例如 DELETE/UPDATE 未检测到 WHERE、以及 SELECT *。不能替代真正的 SQL 审查或执行计划分析。",
      },
      {
        q: "能执行查询吗？",
        a: "不能。本工具只做本地文本整理与分析，不会连接任何数据库。",
      },
    ],
    related: [
      { href: "../json/", title: "JSON 工作台", desc: "整理接口返回或查询结果 JSON" },
      { href: "../diff/", title: "文本 Diff", desc: "对比格式化前后的 SQL" },
      { href: "../regex/", title: "正则测试", desc: "从日志里抽取 SQL 片段" },
    ],
  },
  {
    slug: "qrcode",
    kicker: "本机工具 · 生成",
    h1: "在线二维码生成器",
    title: "在线二维码生成器 - 文本转 SVG | Koen的工具箱",
    description:
      "免费在线二维码生成器：将文本或 URL 生成为 SVG 二维码，可选 L/M/Q/H 纠错级别，支持下载与复制 SVG，浏览器本地生成。",
    keywords: "二维码生成器,QR Code,SVG二维码,纠错级别,在线二维码",
    ogDescription: "文本 / URL 生成 SVG 二维码，可调纠错级别，本地处理。",
    twitterTitle: "在线二维码生成器 | Koen的工具箱",
    twitterDescription: "本地生成 SVG 二维码，可下载或复制。",
    appDescription:
      "在浏览器中把文本或 URL 编码为 SVG 二维码，可选 L/M/Q/H 纠错级别，并支持下载或复制。",
    workbenchTitle: "二维码生成器",
    workbenchDesc: "文本转 SVG 二维码，本地处理。",
    lead:
      "输入文本或链接即可生成可缩放的 SVG 二维码。纠错级别可选 L / M / Q / H（约 7%–30%），生成后可预览、下载 qrcode.svg 或复制 SVG 源码。编码过程在浏览器本地完成，适合分享站点链接或短文本。",
    steps: [
      { title: "输入内容", text: "粘贴 URL 或任意短文本；默认可填本站地址做预览。" },
      { title: "选择纠错级别", text: "内容越短、环境越脏（打印/遮挡）越可提高纠错级别。" },
      { title: "下载或复制", text: "下载 SVG 文件，或复制 SVG 标记嵌入网页。" },
    ],
    faqs: [
      {
        q: "内容会上传吗？",
        a: "不会。二维码在当前浏览器生成，不会发往业务后端。",
      },
      {
        q: "输出是什么格式？",
        a: "SVG 矢量图，可缩放；可下载为 qrcode.svg，也可复制 SVG 源码。",
      },
      {
        q: "纠错级别怎么选？",
        a: "L≈7%、M≈15%、Q≈25%、H≈30%。级别越高越耐污损，但图案更密、容量更紧。",
      },
      {
        q: "适合放很长的文本吗？",
        a: "二维码容量有限；过长文本可能导致生成失败。优先放短链接或关键标识。",
      },
    ],
    related: [
      { href: "../url-encode/", title: "URL 编解码", desc: "先整理要写入二维码的链接参数" },
      { href: "../hash/", title: "哈希生成器", desc: "为下载包生成校验摘要" },
      { href: "../base64/", title: "Base64 编解码", desc: "处理 data URI 或其他编码载荷" },
    ],
  },
  {
    slug: "diff",
    kicker: "本机工具 · 对比",
    h1: "在线文本 Diff 对比工具",
    title: "在线文本 Diff 对比工具 | Koen的工具箱",
    description:
      "免费在线文本 Diff：左右对照行级差异，增删高亮与统计，并导出 Unified Diff，浏览器本地处理。",
    keywords: "文本对比,Diff,Unified Diff,在线对比,行级差异",
    ogDescription: "左右文本行级对比，增删高亮，导出 Unified Diff，本地处理。",
    twitterTitle: "在线文本 Diff | Koen的工具箱",
    twitterDescription: "行级文本对比与 Unified Diff，本地运行。",
    appDescription:
      "在浏览器中对两段文本做行级对比，高亮新增与删除，并导出 Unified Diff。",
    workbenchTitle: "文本 Diff",
    workbenchDesc: "左右对照与 Unified Diff，本地处理。",
    lead:
      "把旧版与新版文本分别贴到左右两侧，立即看到行级新增、删除与不变内容，并统计变更行数。同时生成 Unified Diff，方便贴进评审或工单。适合对比配置、日志片段与代码草稿，数据不出浏览器。",
    steps: [
      { title: "粘贴左右文本", text: "左侧通常放旧内容，右侧放新内容。" },
      { title: "查看高亮差异", text: "浏览增删行高亮，并参考变更统计。" },
      { title: "复制 Unified Diff", text: "需要时导出标准 unified 格式，用于评审或归档。" },
    ],
    faqs: [
      {
        q: "文本会上传吗？",
        a: "不会。对比与导出都在当前浏览器完成。",
      },
      {
        q: "是字符级还是行级 Diff？",
        a: "当前实现按行对比并高亮增删行，同时输出 Unified Diff。",
      },
      {
        q: "能对比 JSON 结构吗？",
        a: "可以把 JSON 当文本对比；若需要结构感知的 JSON Diff，请使用 JSON 工作台的「对比」模式。",
      },
      {
        q: "导出的 Unified Diff 怎么用？",
        a: "是常见 --- / +++ / @@ 形式的补丁文本，便于粘贴到代码评审或工单里说明变更。",
      },
    ],
    related: [
      { href: "../json/", title: "JSON 工作台", desc: "结构感知的 JSON 对比模式" },
      { href: "../regex/", title: "正则测试", desc: "先抽取再对比关键片段" },
      { href: "../sql-formatter/", title: "SQL 格式化", desc: "先美化 SQL 再 Diff" },
    ],
  },
  {
    slug: "color",
    kicker: "本机工具 · 设计",
    h1: "在线颜色转换工具",
    title: "在线颜色转换工具 - HEX / RGB / HSL | Koen的工具箱",
    description:
      "免费在线颜色转换：HEX、RGB、HSL、HWB 实时互转，WCAG 对比度检测与 CSS 变量复制，浏览器本地运行。",
    keywords: "颜色转换,HEX,RGB,HSL,HWB,WCAG对比度,CSS变量",
    ogDescription: "HEX / RGB / HSL / HWB 互转，WCAG 对比度检测，本地处理。",
    twitterTitle: "在线颜色转换工具 | Koen的工具箱",
    twitterDescription: "色彩互转与 WCAG 对比度，本地运行。",
    appDescription:
      "在浏览器中完成 HEX、RGB、HSL、HWB 互转，检测 WCAG 对比度并复制 CSS 变量。",
    workbenchTitle: "颜色转换",
    workbenchDesc: "色彩互转与对比度检测，本地处理。",
    lead:
      "在 HEX、RGB、HSL、HWB 之间实时互转并预览色块。填写前景色与背景色即可检测 WCAG 对比度是否达标，还可复制常用 CSS 自定义属性。适合校对设计稿与前端主题变量，全部在本机完成。",
    steps: [
      { title: "输入任一格式", text: "改 HEX、RGB、HSL 或 HWB 之一，其余格式会同步更新。" },
      { title: "检测对比度", text: "设置前景 / 背景色，查看 WCAG 对比度结果。" },
      { title: "复制 CSS", text: "把需要的颜色值或 CSS 变量复制到样式表。" },
    ],
    faqs: [
      {
        q: "颜色值会上传吗？",
        a: "不会。互转与对比度计算都在当前浏览器完成。",
      },
      {
        q: "支持哪些色彩表示？",
        a: "支持 HEX、RGB、HSL 与 HWB（CSS Color 中的色调-白-黑模型）互转。",
      },
      {
        q: "对比度依据什么标准？",
        a: "使用 WCAG 相对亮度公式计算对比度，帮助判断文本可读性。",
      },
      {
        q: "能生成完整设计系统吗？",
        a: "本工具专注单色互转与对比度；色板体系请在设计工具中扩展。",
      },
    ],
    related: [
      { href: "../qrcode/", title: "二维码生成器", desc: "生成链接二维码做落地页测试" },
      { href: "../hash/", title: "哈希生成器", desc: "为资源生成校验摘要" },
      { href: "../diff/", title: "文本 Diff", desc: "对比主题 CSS 变更" },
    ],
  },
  {
    slug: "cron",
    kicker: "本机工具 · 定时任务",
    h1: "在线 Cron 表达式生成器",
    title: "在线 Cron 表达式生成器 - 定时任务表达式工具 | Koen的工具箱",
    description:
      "免费在线 Cron 生成与解析：支持 Linux 五段与 Quartz 六段、中文说明、下次执行预览，以及 Kubernetes / GitHub Actions / Spring 片段，浏览器本地处理。",
    keywords: "Cron生成器,crontab,Quartz,Kubernetes CronJob,GitHub Actions,定时任务",
    ogDescription: "Linux 五段 / Quartz 六段 Cron 可视化生成，含执行预览与部署片段。",
    twitterTitle: "在线 Cron 表达式生成器 | Koen的工具箱",
    twitterDescription: "生成与解析 Cron，本地预览下次执行时间。",
    appDescription:
      "在浏览器中可视化生成或解析 Linux 五段 / Quartz 六段 Cron，查看中文说明与下次执行时间，并复制 K8s、GitHub Actions、Spring 片段。",
    workbenchTitle: "Cron 生成器",
    workbenchDesc: "五段 / 六段 Cron，本地预览。",
    lead:
      "用字段选择器或直接粘贴表达式，生成适用于 Linux crontab、Kubernetes CronJob、GitHub Actions 与 Spring @Scheduled 的 Cron。支持五段（分时日月周）与 Quartz 六段（含秒），并给出中文语义说明与本地时区下的下次执行预览。",
    steps: [
      { title: "选择 Linux 或 Quartz", text: "五段适合 crontab / Actions；六段适合 Quartz / Spring。" },
      { title: "组合字段或粘贴表达式", text: "用可视化字段生成，也可粘贴已有表达式做解析。" },
      { title: "预览并复制片段", text: "确认中文说明与下次触发时间后，复制 K8s / Actions / Spring 片段。" },
    ],
    faqs: [
      {
        q: "表达式会上传吗？",
        a: "不会。生成、解析与执行预览都在当前浏览器完成。",
      },
      {
        q: "五段和六段有什么区别？",
        a: "Linux crontab 常见为「分 时 日 月 周」五段；Quartz / Spring 常见为带秒的六段，且日/周可用 ?。",
      },
      {
        q: "下次执行时间按哪个时区？",
        a: "按浏览器本地时区估算接下来若干次触发时间，便于人工核对。",
      },
      {
        q: "能直接改集群里的定时任务吗？",
        a: "不能。工具只生成文本片段，需要你自行粘贴到 crontab、清单或工作流文件。",
      },
    ],
    related: [
      { href: "../timestamp/", title: "时间戳转换", desc: "核对执行时间对应的 Unix 时间" },
      { href: "../regex/", title: "正则测试", desc: "从日志抽取 cron 相关字段" },
      { href: "../json/", title: "JSON 工作台", desc: "编辑 K8s / Actions 配置片段" },
    ],
  },
];

const EXISTING_BLOG_TARGETS = ["timestamp", "base64", "regex", "json"];

function escJson(s) {
  return JSON.stringify(s);
}

function blogSection(idPrefix, { jsonStyle = false } = {}) {
  if (jsonStyle) {
    return `
    <section class="json-related" aria-labelledby="${idPrefix}-blog-title">
      <div class="json-section-heading"><p>AUTHOR</p><h2 id="${idPrefix}-blog-title">相关文章 / 作者博客</h2></div>
      <div class="json-related-grid">
        ${BLOG_LINKS.map(
          (b) =>
            `<a href="${b.href}" target="_blank" rel="noopener noreferrer"><strong>${b.title}</strong><span>${b.desc}</span><b aria-hidden="true">↗</b></a>`,
        ).join("\n        ")}
      </div>
    </section>`;
  }
  return `
    <section class="tool-seo-section" aria-labelledby="${idPrefix}-blog-title">
      <p class="tool-seo-section-label">相关文章 / 作者博客</p>
      <h2 id="${idPrefix}-blog-title">作者博客</h2>
      <div class="tool-seo-related tool-seo-blog">
        ${BLOG_LINKS.map(
          (b) =>
            `<a href="${b.href}" target="_blank" rel="noopener noreferrer"><strong>${b.title}</strong><span>${b.desc}</span></a>`,
        ).join("\n        ")}
      </div>
    </section>`;
}

function renderLanding(cfg) {
  const faqJson = cfg.faqs
    .map(
      (f) => `      {
        "@type": "Question",
        "name": ${escJson(f.q)},
        "acceptedAnswer": {
          "@type": "Answer",
          "text": ${escJson(f.a)}
        }
      }`,
    )
    .join(",\n");

  const stepsHtml = cfg.steps
    .map(
      (s, i) => `        <li>
          <span>${String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3>${s.title}</h3>
            <p>${s.text}</p>
          </div>
        </li>`,
    )
    .join("\n");

  const faqHtml = cfg.faqs
    .map(
      (f, i) => `      <details${i === 0 ? " open" : ""}>
        <summary>${f.q}</summary>
        <p>${f.a}</p>
      </details>`,
    )
    .join("\n");

  const relatedHtml = cfg.related
    .map((r) => `        <a href="${r.href}"><strong>${r.title}</strong><span>${r.desc}</span></a>`)
    .join("\n");

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <script>
    (function () {
      try {
        var t = localStorage.getItem("dev-tools-theme");
        if (!t) t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", t);
      } catch (e) {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    })();
  </script>

  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="author" content="任我坤（Koen）" />
  <meta name="robots" content="index,follow,max-image-preview:large" />
  <meta name="description" content="${cfg.description}" />
  <meta name="keywords" content="${cfg.keywords}" />
  <meta property="og:title" content="${cfg.title}" />
  <meta property="og:description" content="${cfg.ogDescription}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://tools.songyuankun.top/tools/${cfg.slug}/" />
  <meta property="og:image" content="https://tools.songyuankun.top/assets/avatar.jpg" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${cfg.twitterTitle}" />
  <meta name="twitter:description" content="${cfg.twitterDescription}" />
  <meta name="twitter:image" content="https://tools.songyuankun.top/assets/avatar.jpg" />
  <link rel="canonical" href="https://tools.songyuankun.top/tools/${cfg.slug}/" />
  <link rel="me" href="https://github.com/SongYuanKun" />
  <title>${cfg.title}</title>
  <link rel="icon" href="../../assets/logo.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="../../css/style.css?v=__ASSET_VERSION__" />
  <link rel="stylesheet" href="../../css/tools.css?v=__ASSET_VERSION__" />
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": ${escJson(cfg.h1)},
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Any",
    "browserRequirements": "Requires JavaScript",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "CNY" },
    "inLanguage": "zh-CN",
    "description": ${escJson(cfg.appDescription)},
    "url": "https://tools.songyuankun.top/tools/${cfg.slug}/",
    "author": { "@type": "Person", "name": "任我坤（Koen）", "url": "https://github.com/SongYuanKun" }
  }
  </script>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
${faqJson}
    ]
  }
  </script>
  <script defer src="../../js/base.js?v=__ASSET_VERSION__"></script>
</head>
<body>
  <header>
    <nav class="navbar" role="navigation" aria-label="主导航">
      <div class="navbar-inner">
        <a href="../../index.html" class="logo" aria-label="Koen的工具箱 首页">
          <img src="../../assets/logo.svg" alt="K" class="logo-img" />
          <span class="logo-text">Koen<span>'s</span> 工具箱</span>
        </a>
        <div class="nav-links">
          <a href="../../index.html" class="nav-link">首页</a>
          <a href="../" class="nav-link">工具</a>
        </div>
        <button id="themeToggle" class="theme-toggle" aria-label="切换暗色模式" title="切换暗色模式">🌙</button>
      </div>
    </nav>
  </header>

  <main class="tool-seo-landing">
    <header class="tool-seo-hero">
      <p class="tool-seo-kicker">${cfg.kicker}</p>
      <h1>${cfg.h1}</h1>
      <p class="tool-seo-lead">
        ${cfg.lead}
      </p>
      <p class="tool-seo-actions">
        <a href="#toolWorkbench">立即使用工具</a>
        <a href="../">返回工具中心</a>
        <a href="../../index.html">回到首页</a>
      </p>
    </header>

    <section class="tool-workbench" id="toolWorkbench" aria-label="${cfg.h1}工作台">
      <header class="tool-workbench-bar">
        <div class="tool-workbench-leading">
          <a class="tool-workbench-back" href="../" aria-label="返回在线工具">← 工具</a>
          <div class="tool-workbench-identity">
            <p id="toolTitle" class="tool-workbench-title">${cfg.workbenchTitle}</p>
            <div id="toolTags" class="tool-workbench-tags" aria-label="标签"></div>
          </div>
        </div>
        <div class="tool-workbench-actions">
          <button id="favBtn" type="button" class="tool-workbench-icon-btn" aria-label="收藏" title="收藏">☆</button>
          <a id="legacyLink" class="tool-workbench-icon-btn" href="#" target="_blank" rel="noopener noreferrer" aria-label="在新标签页打开" title="在新标签页打开">↗</a>
        </div>
      </header>
      <p id="toolDesc" class="tool-workbench-desc">${cfg.workbenchDesc}</p>
      <div id="toolError" class="tools-empty" hidden>加载失败，可尝试在新标签页打开。</div>
      <div class="tool-workbench-stage">
        <iframe id="toolFrame" class="tool-workbench-frame" title="${cfg.h1}"></iframe>
      </div>
      <footer class="tool-workbench-foot">
        <span class="tool-workbench-privacy">数据仅在浏览器本地处理，不会上传</span>
      </footer>
    </section>

    <section class="tool-seo-section" aria-labelledby="${cfg.slug}-guide-title">
      <p class="tool-seo-section-label">使用步骤</p>
      <h2 id="${cfg.slug}-guide-title">怎么用这个工具</h2>
      <ol class="tool-seo-steps">
${stepsHtml}
      </ol>
    </section>

    <section class="tool-seo-section tool-seo-faq" aria-labelledby="${cfg.slug}-faq-title">
      <p class="tool-seo-section-label">FAQ</p>
      <h2 id="${cfg.slug}-faq-title">常见问题</h2>
${faqHtml}
    </section>

    <section class="tool-seo-section" aria-labelledby="${cfg.slug}-related-title">
      <p class="tool-seo-section-label">相关工具</p>
      <h2 id="${cfg.slug}-related-title">接下来可能用到</h2>
      <div class="tool-seo-related">
${relatedHtml}
      </div>
    </section>
${blogSection(cfg.slug)}
  </main>

  <footer class="footer">
    <div class="footer-content">
      <div class="footer-brand">
        <img src="../../assets/logo.svg" alt="K" class="footer-logo" />
        <span class="footer-brand-name">Koen's 工具箱</span>
      </div>
      <div class="footer-links">
        <a href="../../index.html">首页</a>
        <span class="footer-divider">|</span>
        <a href="https://koen.songyuankun.top" target="_blank" rel="noopener noreferrer">个人页</a>
        <span class="footer-divider">|</span>
        <a href="https://github.com/SongYuanKun" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <p class="footer-copyright">Made with code by Koen · 数据仅在本地处理</p>
    </div>
  </footer>

  <script src="../../data/tools.js?v=__ASSET_VERSION__"></script>
  <script src="../../js/theme-mini.js?v=__ASSET_VERSION__"></script>
  <script src="../../js/tools-prefs.js?v=__ASSET_VERSION__"></script>
  <script src="../../js/tools-shell.js?v=__ASSET_VERSION__"></script>
  <script defer src="../../js/footer.js?v=__ASSET_VERSION__"></script>
</body>
</html>
`;
}

function ensureBlogBlock(slug) {
  const path = join(ROOT, "tools", slug, "index.html");
  if (!existsSync(path)) throw new Error(`missing ${path}`);
  let html = readFileSync(path, "utf8");
  if (html.includes("juejin.cn/user/1767670425871703")) return false;

  if (slug === "json") {
    const block = blogSection("json", { jsonStyle: true });
    if (!html.includes('class="json-related"')) {
      throw new Error("json page missing related section");
    }
    // Insert after the related tools section (before closing </main>)
    html = html.replace(
      /(\s*<section class="json-related"[\s\S]*?<\/section>)/,
      `$1${block}`,
    );
  } else {
    const block = blogSection(slug);
    if (!html.includes("tool-seo-related")) {
      throw new Error(`${slug} missing related section`);
    }
    html = html.replace(
      /(\s*<section class="tool-seo-section"[^>]*aria-labelledby="[^"]*-related-title"[\s\S]*?<\/section>)/,
      `$1${block}`,
    );
  }
  writeFileSync(path, html);
  return true;
}

function main() {
  for (const cfg of LANDINGS) {
    const out = join(ROOT, "tools", cfg.slug, "index.html");
    writeFileSync(out, renderLanding(cfg));
    console.log("wrote", out);
  }
  for (const slug of EXISTING_BLOG_TARGETS) {
    const changed = ensureBlogBlock(slug);
    console.log(changed ? `patched blog on ${slug}` : `blog already present on ${slug}`);
  }
}

main();
