/**
 * ประกอบเล่มรายงาน CMU Marathon 2026
 *
 * ใช้หน้าตาเดียวกับ docs/design-system.html คือหนึ่ง <section class="page">
 * เท่ากับกระดาษ A4 หนึ่งแผ่นพอดี วิธีนี้ทำให้รู้เลขหน้าที่แน่นอน
 * จึงสร้างสารบัญที่มีเลขหน้าถูกต้องได้ ซึ่ง Chrome ทำให้เองไม่ได้
 *
 * ขั้นตอน
 *   1. อ่านเนื้อหาจาก report-content.htm แล้วซอยเป็นบล็อกระดับบนสุด
 *   2. เปิดหน้าวัดใน headless Chrome เพื่อเก็บความสูงจริงของทุกบล็อก
 *   3. จัดบล็อกลงหน้า โดยไม่ให้หัวข้อค้างท้ายหน้า และไม่ให้รูปถูกตัดครึ่ง
 *      ตารางที่ยาวเกินหนึ่งหน้าจะถูกซอยตามแถวพร้อมทำซ้ำแถวหัวตาราง
 *   4. สร้างสารบัญจากผลการจัดหน้า แล้วจัดหน้าใหม่จนจำนวนหน้านิ่ง
 *   5. เขียน report-book.html แล้วสั่ง Chrome พิมพ์เป็น PDF
 *
 *   node docs/report-build.mjs
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const DIR = dirname(fileURLToPath(import.meta.url));
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

// ---- ขนาดกระดาษ (px ที่ 96dpi) -------------------------------------------
const MM = 96 / 25.4;
const PAGE_PAD_X = 15 * MM;
const CONTENT_W = Math.round((210 - 15 * 2) * MM); // 680px
// สูง 297mm - ขอบบน 14mm - ขอบล่าง 16mm แล้วกันที่ให้เลขหน้าอีกเล็กน้อย
const CONTENT_H = Math.round((297 - 14 - 17) * MM); // ~1002px
const SAFETY = 6; // กันคลาดเคลื่อนจากการปัดเศษ

// ---- ข้อมูลปก -------------------------------------------------------------
const AUTHORS = [
  ["นางสาว", "พัชรพร  ไตรินทร์", "692132046"],
  ["นาย", "รัตติพงศ์  วงศ์ปัทมกุล", "692132047"],
  ["นาย", "เศวตฉัตร  สุธรรม", "692132051"],
];

// เลขหน้าส่วนหน้า (คำนำ สารบัญ สารบัญรูปภาพ) ใช้พยัญชนะไทยตามแบบรายงานวิชาการ
const THAI_ORD = ["ก", "ข", "ค", "ง", "จ", "ฉ", "ช", "ซ", "ฌ", "ญ"];

// ==========================================================================
// 1. ซอยเนื้อหาเป็นบล็อกระดับบนสุด
// ==========================================================================
function splitBlocks(html) {
  const blocks = [];
  let i = 0;
  while (i < html.length) {
    // ข้ามช่องว่างและคอมเมนต์
    if (/\s/.test(html[i])) { i++; continue; }
    if (html.startsWith("<!--", i)) { i = html.indexOf("-->", i) + 3; continue; }
    if (html[i] !== "<") { i++; continue; }

    const m = /^<([a-zA-Z0-9]+)/.exec(html.slice(i, i + 20));
    if (!m) { i++; continue; }
    const tag = m[1].toLowerCase();

    // หาแท็กปิดที่คู่กัน โดยนับแท็กชื่อเดียวกันที่ซ้อนอยู่ข้างใน
    const open = new RegExp(`<${tag}(\\s|>)`, "gi");
    const close = new RegExp(`</${tag}\\s*>`, "gi");
    let depth = 0, pos = i, end = -1;
    while (pos < html.length) {
      open.lastIndex = pos; close.lastIndex = pos;
      const o = open.exec(html), c = close.exec(html);
      if (!c) break;
      if (o && o.index < c.index) { depth++; pos = o.index + 1; }
      else { depth--; pos = c.index + 1; if (depth === 0) { end = c.index + c[0].length; break; } }
    }
    if (end === -1) { end = html.length; }
    blocks.push({ tag, html: html.slice(i, end) });
    i = end;
  }
  return blocks;
}

// ==========================================================================
// 2. ใส่ width/height ให้รูปทุกใบ เพื่อให้วัดความสูงได้โดยไม่ต้องรอโหลดรูป
// ==========================================================================
function imgSize(rel) {
  const p = join(DIR, rel.replace(/\//g, "\\"));
  const b = readFileSync(p);
  if (b.slice(1, 4).toString() === "PNG") return [b.readUInt32BE(16), b.readUInt32BE(20)];
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const mk = b[i + 1];
    if (mk >= 0xc0 && mk <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(mk))
      return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("อ่านขนาดรูปไม่ได้: " + rel);
}

function addImgHeights(html) {
  return html.replace(/<img([^>]*?)src="([^"]+)"([^>]*?)>/g, (full, a, src, c) => {
    if (/height=/.test(full)) return full;
    const wm = /width="(\d+)"/.exec(full);
    const [nw, nh] = imgSize(src);
    const w = wm ? Number(wm[1]) : Math.min(nw, CONTENT_W);
    const h = Math.round((w * nh) / nw);
    const base = full.slice(0, -1).replace(/\s*width="\d+"/, "");
    return `${base} width="${w}" height="${h}">`;
  });
}

// ==========================================================================
// 3. CSS — ยกภาษาภาพมาจาก design-system.html
// ==========================================================================
const CSS = `
:root{
  --cmu-50:#f6f2fb; --cmu-100:#ebe0f7; --cmu-300:#b993e0; --cmu-500:#7b2fa8;
  --cmu-600:#6a2492; --cmu-700:#551b76; --cmu-900:#33104a;
  --gold-400:#f5b731; --gold-500:#e0a218; --gold-700:#8f6410;
  --brick-500:#c0553f; --sage-500:#6b8f79; --ink:#1c1421;
}
*{box-sizing:border-box}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{
  margin:0; font-family:"Noto Sans Thai",system-ui,-apple-system,sans-serif;
  color:var(--ink); background:#eceaf2; line-height:1.6;
}
.page{
  position:relative; width:210mm; height:297mm; margin:8mm auto;
  padding:14mm 15mm 17mm; background:#fff; overflow:hidden;
  box-shadow:0 2px 14px rgba(51,16,74,.14);
}
.pgnum{
  position:absolute; left:15mm; right:15mm; bottom:9mm;
  text-align:center; font-size:10.5px; color:#8a8194;
  border-top:1px solid var(--cmu-100); padding-top:4px;
}

h1{font-size:26px;font-weight:900;color:var(--cmu-900);margin:0 0 6px;letter-spacing:-.4px;line-height:1.25}
h2{font-size:17px;font-weight:800;color:var(--cmu-700);margin:18px 0 6px}
h3{font-size:14px;font-weight:700;color:var(--cmu-900);margin:14px 0 6px}
p{margin:0 0 9px;font-size:13px;text-align:justify}
ul,ol{margin:0 0 10px;padding-left:22px;font-size:13px}
li{margin-bottom:4px}
b,strong{font-weight:700;color:var(--cmu-900)}
code{font-family:ui-monospace,"Cascadia Code",Consolas,monospace;font-size:11.5px;
  background:var(--cmu-50);padding:1px 5px;border-radius:4px;color:var(--cmu-700)}

.kicker{font-size:10.5px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;
  color:var(--gold-700);margin:0 0 4px}
.rule{height:3px;width:54px;background:var(--gold-400);border-radius:2px;margin:10px 0 18px}

table.d{width:100%;border-collapse:collapse;font-size:11.5px;margin:8px 0 14px}
table.d th{text-align:left;background:var(--cmu-100);color:var(--cmu-900);font-weight:700;
  padding:7px 9px;border-bottom:2px solid var(--cmu-300)}
table.d td{padding:7px 9px;border-bottom:1px solid var(--cmu-100);vertical-align:top}
table.d tr:nth-child(even) td{background:#faf8fd}
table.d td.c,table.d th.c{text-align:center}

.note{border-left:4px solid var(--gold-400);background:#fffaf0;padding:9px 12px;
  font-size:12px;margin:12px 0}
.note .t{font-weight:700;color:var(--cmu-900)}
pre.code{font-family:ui-monospace,Consolas,monospace;font-size:11px;line-height:1.5;
  background:var(--cmu-50);border:1px solid var(--cmu-100);border-radius:8px;
  padding:10px 12px;white-space:pre-wrap;margin:8px 0 14px;color:var(--cmu-900)}

.fig,.figrow{text-align:center;margin:10px 0 14px}
.fig img,.figrow img{max-width:100%;height:auto;border:1px solid var(--cmu-100);
  border-radius:9px;display:inline-block}
.fig .cap,.figrow .cap{font-size:11px;color:#6b6376;margin-top:6px;line-height:1.5}
.fig.w30 img{max-width:30%}
.fig.w40 img{max-width:40%}
.fig.w55 img{max-width:55%}
.fig.w70 img{max-width:70%}
.fig.w85 img{max-width:85%}
.center{text-align:center}

/* ---- ปก ---- */
.cover{display:flex;flex-direction:column;align-items:center;justify-content:center;
  text-align:center;height:100%}
.cover .logo{width:34mm;height:34mm;margin-bottom:9mm}
.cover .ttl{font-size:27px;font-weight:900;color:var(--cmu-900);line-height:1.35;margin:0}
.cover .sub{font-size:14px;color:var(--cmu-700);margin-top:6px}
.cover .rule{margin:14px auto 0}
.cover .grp{margin-top:11mm}
.cover .lead{font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;
  color:var(--gold-700);margin-bottom:6px}
.cover table{border-collapse:collapse;margin:0 auto}
.cover table td{padding:2px 10px;font-size:14.5px;color:var(--ink)}
.cover table td.ti{text-align:right;padding-right:4px}
.cover table td.nm{text-align:left;font-weight:600}
.cover table td.lb{font-size:13px;color:#5b5266;padding-left:16px}
.cover table td.id{font-family:ui-monospace,Consolas,monospace;color:var(--cmu-700)}
.cover .who{font-size:15px}
.cover .foot{margin-top:11mm;font-size:12.5px;color:#5b5266;line-height:1.85}
.cover .foot2{margin-top:7mm;font-size:12.5px;font-weight:600;color:var(--cmu-700);line-height:1.8}

/* ---- สารบัญ ---- */
.pgcol{text-align:right;font-size:12px;color:#6b6376;margin:0 0 2px}
table.toc{width:100%;border-collapse:collapse;font-size:12.5px}
table.toc td{padding:3px 0;vertical-align:bottom;border:0}
table.toc td.dots{border-bottom:1px dotted #b6afc0}
table.toc td.pg{text-align:right;width:14mm;font-variant-numeric:tabular-nums;color:var(--cmu-700)}
table.toc tr.lv1 td{padding-top:11px;font-weight:800;color:var(--cmu-900)}
table.toc tr.lv2 td.ttl{padding-left:9mm;color:#3d3547}

@page{size:A4;margin:0}
@media print{
  body{background:#fff}
  .page{margin:0;box-shadow:none;page-break-after:always}
  .page:last-child{page-break-after:auto}
}
`;

// ==========================================================================
// 4. วัดความสูงจริงด้วย headless Chrome
// ==========================================================================
function measure(blocks) {
  const items = blocks
    .map((b, i) => `<div class="mb" data-b="${i}">${b.html}</div>`)
    .join("\n");

  const html = `<!doctype html><html lang="th"><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}
  body{background:#fff}
  #box{width:${CONTENT_W}px;margin:0;padding:0}
  .mb{overflow:hidden}          /* กัน margin collapse ให้วัดได้ตรง */
  .mb>*:first-child{margin-top:0}
</style></head><body>
<div id="box">${items}</div>
<div id="M"></div>
<script>
function run(){
  var out=[];
  document.querySelectorAll('.mb').forEach(function(el){
    var r=el.getBoundingClientRect();
    var rows=[];
    var t=el.querySelector('table');   /* ทั้ง table.d และ table.toc ต้องซอยได้ */
    if(t){ t.querySelectorAll('tr').forEach(function(tr){
      rows.push(Math.ceil(tr.getBoundingClientRect().height)); }); }
    out.push({h:Math.ceil(r.height),rows:rows});
  });
  document.getElementById('M').textContent='@@'+JSON.stringify(out)+'@@';
}
if(document.fonts&&document.fonts.ready){document.fonts.ready.then(run);}else{window.addEventListener('load',run);}
<\/script></body></html>`;

  const tmp = join(DIR, "_measure.html");
  writeFileSync(tmp, html, "utf8");
  const dump = execFileSync(
    CHROME,
    ["--headless=new", "--disable-gpu", "--timeout=60000", "--virtual-time-budget=8000",
     "--allow-file-access-from-files", "--dump-dom",
     "file:///" + tmp.replace(/\\/g, "/")],
    { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }
  );
  const m = /@@(\[.*?\])@@/s.exec(dump);
  if (!m) throw new Error("วัดความสูงไม่สำเร็จ — ไม่พบผลลัพธ์ในหน้าที่เรนเดอร์");
  return JSON.parse(m[1]);
}

// ==========================================================================
// 5. จัดบล็อกลงหน้า
// ==========================================================================
const isHead = (b) => b.tag === "h2" || b.tag === "h3";

function splitTable(block, rowH, avail, limit) {
  const TABLE_PAD = /class="toc"/.test(block.html) ? 0 : 22; // margin บน-ล่างของ table.d
  // ซอยตารางยาวตามแถว ทำซ้ำแถวหัวตารางในทุกท่อน
  const trs = [...block.html.matchAll(/<tr[\s\S]*?<\/tr>/g)].map((x) => x[0]);
  if (trs.length !== rowH.length || trs.length < 3) return null;
  const openTag = /^<table[^>]*>/.exec(block.html)[0];
  const headIsTh = /<th/.test(trs[0]);
  const headH = headIsTh ? rowH[0] : 0;
  const start = headIsTh ? 1 : 0;

  const parts = [];
  let cur = [], curH = headH + TABLE_PAD, room = avail;
  for (let i = start; i < trs.length; i++) {
    if (cur.length && curH + rowH[i] > room - SAFETY) {
      parts.push({ idx: cur, h: curH });
      cur = []; curH = headH + TABLE_PAD; room = limit;
    }
    cur.push(i); curH += rowH[i];
  }
  if (cur.length) parts.push({ idx: cur, h: curH });
  if (parts.length < 2) return null;

  return parts.map((p) => ({
    tag: "table",
    h: p.h,
    html: openTag + (headIsTh ? trs[0] : "") + p.idx.map((i) => trs[i]).join("") + "</table>",
  }));
}

function pack(blocks, meas, limit) {
  const pages = [];
  let cur = [], used = 0;
  const flush = () => { if (cur.length) { pages.push(cur); cur = []; used = 0; } };

  for (let i = 0; i < blocks.length; i++) {
    const b = { ...blocks[i], h: meas[i].h };

    if (b.tag === "h1") flush();               // ทุกบทขึ้นหน้าใหม่เสมอ

    if (used + b.h <= limit - SAFETY) {
      cur.push(b);
      used += b.h;
      continue;
    }

    // ไม่พอ — ถ้าเป็นตารางยาว ให้ซอยตามแถว
    if (b.tag === "table" && meas[i].rows.length > 2) {
      const parts = splitTable(b, meas[i].rows, limit - used, limit);
      if (parts) {
        for (let k = 0; k < parts.length; k++) {
          if (k > 0) flush();
          cur.push(parts[k]);
          used += parts[k].h;
        }
        continue;
      }
    }

    flush();
    cur.push(b);
    used = b.h;
  }
  flush();

  // ห้ามให้หัวข้อค้างอยู่บรรทัดสุดท้ายของหน้า
  for (let p = 0; p < pages.length - 1; p++) {
    const page = pages[p];
    while (page.length > 1 && isHead(page[page.length - 1])) {
      pages[p + 1].unshift(page.pop());
    }
  }
  return pages;
}

/** ย้ายบล็อกท้ายหน้าที่ล้นไปหน้าถัดไป จนกว่าจะไม่ล้น */
function repair(pages, overflow) {
  for (const [idx, over] of overflow) {
    const page = pages[idx];
    if (!page) continue;
    let need = over + 10;
    while (need > 0 && page.length > 1) {
      const moved = page.pop();
      if (!pages[idx + 1]) pages[idx + 1] = [];
      pages[idx + 1].unshift(moved);
      need -= moved.h || 0;
      if (!moved.h) break; // ไม่รู้ความสูง ย้ายทีละอันแล้ววัดใหม่
    }
  }
  // จัดหัวข้อที่ค้างท้ายหน้าอีกรอบหลังย้าย
  for (let p = 0; p < pages.length - 1; p++) {
    while (pages[p].length > 1 && isHead(pages[p][pages[p].length - 1])) {
      pages[p + 1].unshift(pages[p].pop());
    }
  }
  return pages.filter((p) => p.length);
}

// ==========================================================================
// 6. ประกอบเอกสาร
// 6. ประกอบเอกสาร
// ==========================================================================
const raw = addImgHeights(readFileSync(join(DIR, "report-content.htm"), "utf8"));
const stripTags = (s) => s.replace(/<br\s*\/?>/gi, " ").replace(/<[^>]+>/g, "").trim();

/** หัวบท — ต้องประกอบตั้งแต่ตอนวัด ไม่ใช่ตอนเรนเดอร์ ไม่งั้นความสูงจะคลาด */
const chapterHtml = (h1) =>
  `<p class="kicker">CMU Marathon 2026 · รายงานโครงงาน</p>${h1}<div class="rule"></div>`;

/** ชื่อภาพในสารบัญรูปภาพ — เอาเฉพาะบรรทัดแรกของคำบรรยายใต้ภาพ */
function figCaption(html) {
  const m = /<div class="cap">([\s\S]*?)<\/div>/.exec(html);
  if (!m) return null;
  return stripTags(m[1].split(/<br\s*\/?>/i)[0]);
}

const contentBlocks = splitBlocks(raw).map((b) =>
  b.tag === "h1"
    ? { tag: "h1", title: stripTags(b.html), html: chapterHtml(b.html) }
    : b
);
console.log(`เนื้อหา ${contentBlocks.length} บล็อก`);

const dots = (text, page) =>
  `<td class="ttl">${text}</td><td class="dots"></td><td class="pg">${page}</td>`;

function tocBlocks(entries) {
  const head = { tag: "h1", title: "สารบัญ", html: chapterHtml("<h1>สารบัญ</h1>") };
  if (!entries) return [head];
  const rows = entries
    .map((e) => `<tr class="lv${e.lv}">${dots(e.text, e.page)}</tr>`)
    .join("");
  return [
    head,
    { tag: "p", html: '<p class="pgcol">หน้า</p>' },
    { tag: "table", html: `<table class="toc">${rows}</table>` },
  ];
}

function tofBlocks(figs) {
  const head = {
    tag: "h1",
    title: "สารบัญรูปภาพ",
    html: chapterHtml("<h1>สารบัญรูปภาพ</h1>"),
  };
  if (!figs) return [head];
  const rows = figs.map((f) => `<tr class="lv2">${dots(f.text, f.page)}</tr>`).join("");
  return [
    head,
    { tag: "p", html: '<p class="pgcol">หน้า</p>' },
    { tag: "table", html: `<table class="toc">${rows}</table>` },
  ];
}

/** วางสารบัญและสารบัญรูปภาพไว้หลังคำนำ ก่อนบทนำ */
function assemble(entries, figs) {
  const pre = [], rest = [];
  let seen = false;
  for (const b of contentBlocks) {
    if (!seen && b.tag === "h1" && b.title !== "คำนำ") seen = true;
    (seen ? rest : pre).push(b);
  }
  return [...pre, ...tocBlocks(entries), ...tofBlocks(figs), ...rest];
}

// ---- ปก ----
const cover = `<section class="page cover-page"><div class="cover">
  <img class="logo" src="images/logo1.jpg" alt="ตราสัญลักษณ์มหาวิทยาลัยเชียงใหม่" width="129" height="129">
  <p class="ttl">การออกแบบและพัฒนาเว็บไซต์<br>CMU Marathon 2026</p>
  <div class="rule"></div>
  <div class="grp">
    <div class="lead">จัดทำโดย</div>
    <table>${AUTHORS.map(
      ([t, n, id]) =>
        `<tr><td class="ti">${t}</td><td class="nm">${n}</td>` +
        `<td class="lb">รหัสนักศึกษา</td><td class="id">${id}</td></tr>`
    ).join("")}</table>
  </div>
  <div class="grp">
    <div class="lead">เสนอ</div>
    <div class="who">อาจารย์ ดร.ศิรประภา วัฒนากุล</div>
  </div>
  <div class="foot">
    รายงานฉบับนี้เป็นส่วนหนึ่งของวิชา 953712<br>
    SOFTWARE FRONTEND DEVELOPMENT<br>
    ภาคเรียนที่ 1 ปีการศึกษา 2569
  </div>
  <div class="foot2">
    ภาควิชาวิศวกรรมซอฟต์แวร์<br>
    วิทยาลัยศิลปะ สื่อ และเทคโนโลยี มหาวิทยาลัยเชียงใหม่
  </div>
</div></section>`;

/** หน้าแรกของเนื้อหาจริง คือหน้าที่มีหัวบท "บทนำ" */
function bodyStart(pages) {
  const i = pages.findIndex((p) => p.some((b) => b.tag === "h1" && b.title === "บทนำ"));
  return i < 0 ? 0 : i;
}

/** เลขหน้า — ส่วนหน้าเป็น ก ข ค ส่วนเนื้อหาเป็น 1 2 3 */
function pageLabel(i, start) {
  return i < start ? THAI_ORD[i] || String(i + 1) : String(i - start + 1);
}

function writeBook(pages) {
  const start = bodyStart(pages);
  const body = pages
    .map(
      (page, i) =>
        `<section class="page">\n${page.map((b) => b.html).join("\n")}\n` +
        `<div class="pgnum">${pageLabel(i, start)}</div>\n</section>`
    )
    .join("\n\n");

  writeFileSync(
    join(DIR, "report-book.html"),
    `<!doctype html>
<html lang="th">
<head>
<meta charset="utf-8">
<title>รายงานโครงงาน CMU Marathon 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Thai:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<style>${CSS}</style>
</head>
<body>
${cover}

${body}
</body>
</html>
`,
    "utf8"
  );
}

/** เปิดเล่มที่เขียนไว้ในเบราว์เซอร์ แล้วรายงานหน้าที่เนื้อหาล้นกรอบจริง */
function verifyOverflow() {
  const probe = join(DIR, "_verify.html");
  writeFileSync(
    probe,
    `<!doctype html><meta charset="utf-8">
<iframe id="f" src="report-book.html" style="width:830px;height:1200px;border:0"></iframe>
<pre id="M"></pre>
<script>
document.getElementById('f').addEventListener('load',function(){
  var d=this.contentDocument;
  var go=function(){
    var bad=[];
    d.querySelectorAll('.page').forEach(function(p,i){
      var o=p.scrollHeight-p.clientHeight;
      if(o>2) bad.push([i,o]);
    });
    document.getElementById('M').textContent='@@'+JSON.stringify(bad)+'@@';
  };
  if(d.fonts&&d.fonts.ready){d.fonts.ready.then(function(){setTimeout(go,600);});}
  else{setTimeout(go,1500);}
});
<\/script>`,
    "utf8"
  );
  const dump = execFileSync(
    CHROME,
    ["--headless=new", "--disable-gpu", "--timeout=90000", "--virtual-time-budget=15000",
     "--allow-file-access-from-files", "--dump-dom",
     "file:///" + probe.replace(/\\/g, "/")],
    { encoding: "utf8", maxBuffer: 1 << 28, stdio: ["ignore", "pipe", "ignore"] }
  );
  const m = /@@(\[.*?\])@@/s.exec(dump);
  if (!m) throw new Error("ตรวจการล้นหน้าไม่สำเร็จ");
  // index 0 คือหน้าปก จึงเลื่อนลงหนึ่งให้ตรงกับ pages[]
  return JSON.parse(m[1]).filter(([i]) => i > 0).map(([i, o]) => [i - 1, o]);
}

// ---- วนจนเลขหน้าในสารบัญตรงกับหน้าจริง และไม่มีหน้าไหนล้น ----
let entries = null, figs = null, pages = null;

for (let round = 1; round <= 6; round++) {
  const all = assemble(entries, figs);
  pages = pack(all, measure(all), CONTENT_H);

  for (let fix = 1; fix <= 6; fix++) {
    writeBook(pages);
    const over = verifyOverflow();
    if (!over.length) break;
    if (fix === 6) {
      console.log("  เหลือหน้าที่ล้น:", over.map(([i, o]) => `${i + 2}:+${o}px`).join(", "));
      break;
    }
    console.log(`  ซ่อมรอบ ${fix}: ล้น ${over.length} หน้า`);
    pages = repair(pages, over);
  }

  const start = bodyStart(pages);
  const nextToc = [], nextFig = [];
  pages.forEach((page, pi) => {
    const label = pageLabel(pi, start);
    for (const b of page) {
      if (b.tag === "h1") nextToc.push({ lv: 1, text: b.title, page: label });
      else if (b.tag === "h2") nextToc.push({ lv: 2, text: stripTags(b.html), page: label });
      if (b.tag === "div" || b.tag === "figure") {
        const cap = figCaption(b.html);
        if (cap && cap.startsWith("ภาพที่")) nextFig.push({ text: cap, page: label });
      }
    }
  });

  const same = (a, b) =>
    a && a.length === b.length && a.every((x, i) => x.page === b[i].page && x.text === b[i].text);
  const stable = same(entries, nextToc) && same(figs, nextFig);
  console.log(
    `รอบที่ ${round}: ${pages.length} หน้า (ส่วนหน้า ${start} หน้า)` +
      (stable ? " — เลขหน้านิ่งแล้ว" : "")
  );
  entries = nextToc;
  figs = nextFig;
  if (stable) break;
}

writeBook(pages);
console.log(`เขียน report-book.html แล้ว — รวมปก ${pages.length + 1} หน้า`);

// ---- พิมพ์เป็น PDF ----
const pdf = join(DIR, "รายงาน CMU Marathon 2026.pdf");
execFileSync(
  CHROME,
  ["--headless=new", "--disable-gpu", "--timeout=180000", "--virtual-time-budget=20000",
   "--allow-file-access-from-files", "--no-pdf-header-footer",
   "--print-to-pdf=" + pdf,
   "file:///" + join(DIR, "report-book.html").replace(/\\/g, "/")],
  { stdio: ["ignore", "ignore", "ignore"] }
);
if (!existsSync(pdf)) throw new Error("สร้าง PDF ไม่สำเร็จ");
console.log("เขียน PDF แล้ว:", pdf);
