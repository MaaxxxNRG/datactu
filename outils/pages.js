/* Datactu : fabrique une page HTML par chiffre (pour les moteurs de recherche),
   la page « Tous les chiffres », sitemap.xml et robots.txt, à partir de data.js.
   Lancer depuis la racine du dépôt : node outils/pages.js
   Les adresses déjà attribuées ne changent jamais (chiffre/urls.json). */
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, ".."), SITE = "https://datactu.fr";
global.window = {}; require(path.join(ROOT, "data.js"));
const DAYS = (window.DAYS || []).slice().sort((a, b) => a.date < b.date ? 1 : -1);

/* ---- sécurité : tout texte venant de data.js est échappé, seuls les liens http(s) passent ---- */
const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nb = t => esc(t).replace(/(\d) (\d{3})/g, "$1&nbsp;$2").replace(/ (%|h\b|€)/g, "&nbsp;$1").replace(/ ([:;?!»])/g, "&nbsp;$1").replace(/« /g, "«&nbsp;");
const url = u => /^https?:\/\/[^\s"'<>`]+$/i.test(u || "") ? u : null;
const col = c => /^#[0-9a-f]{3,8}$/i.test(c || "") ? c : "#ff6a3d";
const slugify = t => String(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").split("-").filter(Boolean).slice(0, 8).join("-").slice(0, 60).replace(/-+$/, "");
const longDate = iso => new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const short = (t, n) => { t = String(t).replace(/\s+/g, " ").trim(); if (t.length <= n) return t; const c = t.slice(0, n - 1); return c.slice(0, c.lastIndexOf(" ")) + "…"; };

/* ---- adresses stables ---- */
const MAP_FILE = path.join(ROOT, "chiffre", "urls.json");
let MAP = {}; try { MAP = JSON.parse(fs.readFileSync(MAP_FILE, "utf8")); } catch (e) {}
const used = new Set(Object.values(MAP));
for (const d of DAYS) {
  if (MAP[d.date]) continue;
  let s = slugify(d.title) || "chiffre", base = s, i = 2;
  while (used.has(s)) s = base + "-" + i++;
  MAP[d.date] = s; used.add(s);
}
const href = d => `/chiffre/${MAP[d.date]}/`;

/* ---- titre pour Google (balise title) : chiffre/seo.json s'il y en a un pour la date,
   sinon le premier intertitre en forme de question, sinon le titre d'affiche.
   Le grand titre visible et le titre de partage restent ceux de data.js. ---- */
let SEO = {}; try { SEO = JSON.parse(fs.readFileSync(path.join(ROOT, "chiffre", "seo.json"), "utf8")); } catch (e) { if (e.code !== "ENOENT") throw e; }
const seoTitle = d => {
  const q = d.kind === "bilan" ? null : (d.prose || []).find(p => p && p.h && /\?\s*$/.test(p.h));
  const t = SEO[d.date] || (q && q.h) || d.title;
  return t.length <= 58 ? `${t} | Datactu` : t;
};

/* ---- styles partagés ---- */
const CSS = `
:root{color-scheme:light dark;--paper:#f7ecda;--card:#fff7e8;--ink:#1b1310;--ink-2:#4a3b33;--ink-3:#76665b;--rule:#d9c7ab;--sig:#ff6a3d;--focus:#2340d9;--fl:#ff6a3d;--band:var(--fl);--hl:#1b1310;--on-band:#1b1310;--f-head:"Big Shoulders Display",Impact,"Arial Narrow",sans-serif;--f-body:"Golos Text",system-ui,sans-serif}
@media (prefers-color-scheme:dark){:root:not([data-mode]){--paper:#121116;--card:#1c1a21;--ink:#f5f0ea;--ink-2:#d0cac4;--ink-3:#9d97a0;--rule:#3b3742;--focus:#9fb0ff;--band:#18161c;--hl:var(--fl);--on-band:#f5f0ea}}
:root[data-mode=dark]{--paper:#121116;--card:#1c1a21;--ink:#f5f0ea;--ink-2:#d0cac4;--ink-3:#9d97a0;--rule:#3b3742;--focus:#9fb0ff;--band:#18161c;--hl:var(--fl);--on-band:#f5f0ea}
:root[data-mode=light]{color-scheme:light}:root[data-mode=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html,body{overflow-x:clip}
body{margin:0;background:var(--paper);color:var(--ink);font:17px/1.6 var(--f-body)}
a{color:inherit;text-decoration-thickness:2px;text-underline-offset:3px}
:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
.wrap{max-width:1120px;margin:0 auto;padding:0 max(24px,env(safe-area-inset-left,0px))}
.narrow{max-width:760px}
header.top{background:var(--band);color:var(--on-band);border-bottom:2px solid var(--hl)}
header.top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:72px;flex-wrap:wrap;padding-top:10px;padding-bottom:10px}
.mark{display:inline-flex;align-items:center;gap:10px;font-family:var(--f-head);font-weight:800;font-size:30px;line-height:1;text-transform:uppercase;text-decoration:none}
.mark img{width:34px;height:34px;border-radius:9px;display:block}
.btn{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:15px;text-decoration:none;color:#1b1310;background:#fff7e8;border:2px solid #1b1310;border-radius:6px;padding:9px 14px;box-shadow:3px 3px 0 #1b1310;transition:transform .16s cubic-bezier(.23,1,.32,1)}
.btn:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #1b1310}
.btn svg{width:18px;height:18px}
.hero{background:var(--band);color:var(--on-band);padding:28px 0 44px;border-bottom:2px solid var(--ink)}
.chip{display:inline-flex;gap:8px;align-items:center;background:var(--hl);color:var(--band);font-weight:700;font-size:14px;padding:5px 10px;border-radius:4px}
.chip span{font-weight:500;opacity:.85}
.when{font-size:15px;font-weight:500;margin:0 0 14px}
h1{font-family:var(--f-head);font-weight:800;text-transform:uppercase;font-size:clamp(46px,6vw,88px);line-height:.92;margin:14px 0 14px;color:var(--hl);text-wrap:balance;overflow-wrap:break-word}
.lede{font-size:clamp(19px,2.2vw,23px);line-height:1.4;max-width:40ch;margin:0}
.big{display:grid;gap:10px;margin-top:28px}
.big b{font-family:var(--f-head);font-weight:800;font-size:clamp(68px,8vw,120px);line-height:.85;color:var(--hl);white-space:nowrap}
.big p{margin:0;font-size:17px;line-height:1.45;max-width:46ch}
.ro{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;margin:24px 0 0;padding:0;list-style:none}
.ro li{display:flex;align-items:baseline;gap:12px}
.ro li{background:var(--card);color:var(--ink);border:2px solid var(--ink);border-radius:6px;box-shadow:4px 4px 0 var(--ink);padding:12px 14px}
.ro b{display:block;font-family:var(--f-head);font-weight:800;font-size:clamp(28px,4vw,40px);line-height:1;white-space:nowrap}
.ro span{display:block;font-size:14px;color:var(--ink-2);margin-top:4px}
.acts{display:flex;gap:10px;flex-wrap:wrap}
.btn.ghost{background:transparent;color:var(--on-band);border-color:var(--on-band);box-shadow:none}
.hgrid{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px;align-items:start}
.viz{margin:0}
.viz iframe{display:block;width:100%;height:560px;border:0;background:transparent}
.viz figcaption{font-size:14px;margin-top:4px;max-width:60ch}
.viz figcaption:empty{display:none}
main{padding:44px 0 20px}
h2{font-family:var(--f-head);font-weight:800;text-transform:uppercase;font-size:clamp(34px,5vw,48px);line-height:1;margin:0 0 18px}
h3{font-family:var(--f-head);font-weight:800;text-transform:uppercase;font-size:clamp(25px,3.2vw,30px);line-height:1.05;margin:32px 0 10px}
.prose p{margin:0 0 14px;max-width:64ch;font-size:18px}
.why{background:var(--card);border:2px solid var(--ink);border-radius:6px;padding:16px 18px;margin:30px 0;max-width:64ch}
.why strong{display:block;font-family:var(--f-head);font-weight:800;text-transform:uppercase;font-size:22px;line-height:1;margin-bottom:6px}
.why p{margin:0}
.src{list-style:none;margin:8px 0 0;padding:0;border-top:2px solid var(--ink)}
.src li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4px 20px;padding:12px 0;border-bottom:1px solid var(--rule)}
.src a{font-weight:700}
.src span{color:var(--ink-2);font-size:15px}
.caveat{color:var(--ink-2);font-size:15px;margin-top:16px;max-width:64ch}
.bil{list-style:none;margin:28px 0 0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:900px}
.bil li{background:var(--card);color:var(--ink);border:2px solid var(--ink);border-radius:6px;padding:14px 16px}
.bil b{display:block;font-family:var(--f-head);font-weight:800;font-size:clamp(34px,4.6vw,46px);line-height:1;text-transform:uppercase}
.bil strong{display:block;margin-top:4px}
.bil p{margin:2px 0 4px;font-size:15px;color:var(--ink-2)}
.bil a{font-size:14px;font-weight:700}
.pn{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin:44px 0 0;padding:0;list-style:none}
.pn a{display:block;height:100%;text-decoration:none;background:var(--card);border:2px solid var(--ink);border-radius:6px;padding:12px 14px}
.pn small{display:block;color:var(--ink-3);font-size:14px}
.pn span{display:block;font-weight:700;line-height:1.3;margin-top:2px}
.pn li:last-child a{text-align:right}
.list{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
.list li{border-bottom:1px solid var(--rule)}
.list a{display:grid;grid-template-columns:9.5em minmax(0,1fr);gap:4px 18px;padding:14px 0;text-decoration:none;align-items:baseline}
.list small{color:var(--ink-3);font-size:14px}
.list span{font-family:var(--f-head);font-weight:800;text-transform:uppercase;font-size:clamp(24px,3vw,30px);line-height:1.05}
.list i{display:inline-block;width:12px;height:12px;border-radius:3px;margin-right:8px;border:1px solid var(--ink);vertical-align:1px}
footer{margin-top:56px;background:#141117;color:#f5f0ea;padding:22px 0 calc(22px + env(safe-area-inset-bottom,0px));font-size:14px}
footer .wrap{display:flex;gap:18px;flex-wrap:wrap;justify-content:space-between}
footer nav{display:flex;gap:16px;flex-wrap:wrap}
@media (min-width:901px){.viz{position:sticky;top:20px}}
@media (max-width:900px){.hgrid{grid-template-columns:minmax(0,1fr);gap:0}.hl{display:contents}.hl>*{order:0}.viz{order:1;margin-top:24px}.hl>.big,.hl>.ro{order:2}}
@media (max-width:640px){.bil,.pn{grid-template-columns:minmax(0,1fr)}.pn li:last-child a{text-align:left}.src li{grid-template-columns:minmax(0,1fr)}.list a{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
`;
const HOME = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9.5 10 3.5l7 6V17h-4.5v-4.5h-5V17H3z"/></svg>';
const ARROW = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M3 17V9M8 17V4M13 17v-6M18 17V7"/></svg>';
const head = ({ title, share, desc, canon, img, fl, ld, noindex }) => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canon}">
${noindex ? '<meta name="robots" content="noindex">\n' : ""}<meta property="og:type" content="article">
<meta property="og:site_name" content="Datactu">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${esc(share || title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canon}">
${img ? `<meta property="og:image" content="${img}">\n<meta name="twitter:card" content="summary_large_image">\n` : ""}<meta name="theme-color" content="${fl}">
<link rel="icon" type="image/svg+xml" href="/icon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800&family=Golos+Text:wght@400;500;700&display=swap" rel="stylesheet">
<script>(function(){try{var t=localStorage.getItem("datactu-theme");if(t==="light"||t==="dark")document.documentElement.dataset.mode=t}catch(e){}})();</script>
<style>/* Datactu · Carnival · page d'un chiffre */${CSS}:root{--fl:${fl}}</style>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n` : ""}</head>`;
const top = cta => `<header class="top"><div class="wrap"><a class="mark" href="/"><img src="/icon.svg" alt="" width="34" height="34"><span>Datactu</span></a><nav class="acts">${cta}<a class="btn" href="/">${HOME}<span>Accueil</span></a></nav></div></header>`;
const foot = `<footer><div class="wrap"><span>Datactu : un chiffre par jour, tiré d'une base de données publique.</span><nav><a href="/chiffre/">Tous les chiffres</a><a href="/apropos.html">À propos</a><a href="/mentions.html">Mentions légales</a></nav></div></footer>`;

/* ---- une page par chiffre ---- */
function page(d, i) {
  const fl = col((d.field || [])[0]), canon = SITE + href(d), ig = d.ig || {};
  const imgPath = path.join(ROOT, "ig", d.date, "slide-1.jpg"), img = fs.existsSync(imgPath) ? `${SITE}/ig/${d.date}/slide-1.jpg` : null;
  const title = seoTitle(d), share = `${d.title} | Datactu`;
  const desc = short([d.lede, ig.bigLabel].filter(Boolean).join(" "), 158);
  const prose = (d.prose || []).map(p => typeof p === "string" ? `<p>${nb(p)}</p>` : p && p.h ? `<h3>${nb(p.h)}</h3>` : "").join("\n");
  const words = (d.prose || []).map(p => typeof p === "string" ? p : (p && p.h) || "").join(" ").split(/\s+/).filter(Boolean).length;
  const srcs = (d.sources || []).map(s => { const u = url(s.u); return `<li>${u ? `<a href="${esc(u)}" rel="noopener">${nb(s.t)}</a>` : `<b>${nb(s.t)}</b>`}<span>${nb(s.d)}</span></li>`; }).join("");
  const newer = DAYS[i - 1], older = DAYS[i + 1];
  const bil = d.kind === "bilan" && d.data && Array.isArray(d.data.items);
  const ld = { "@context": "https://schema.org", "@type": "NewsArticle", headline: short(d.title, 110), description: desc, datePublished: d.date + "T07:00:00+01:00", dateModified: d.date + "T07:00:00+01:00", inLanguage: "fr-FR", mainEntityOfPage: canon, articleSection: d.theme, wordCount: words, author: { "@type": "Organization", name: "Datactu", url: SITE + "/" }, publisher: { "@type": "Organization", name: "Datactu", url: SITE + "/", logo: { "@type": "ImageObject", url: SITE + "/icon-512.png" } }, citation: (d.sources || []).filter(s => url(s.u)).map(s => ({ "@type": "CreativeWork", name: s.t, url: s.u })) };
  if (img) ld.image = [img];
  return `${head({ title, share, desc, canon, img, fl, ld })}
<body>
${top(`<a class="btn ghost" href="/chiffre/">Tous les chiffres</a>`)}
<section class="hero"><div class="wrap hgrid"><div class="hl">
  <p class="when"><time datetime="${esc(d.date)}">${esc(longDate(d.date))}</time></p>
  <span class="chip">${esc((d.src || [])[0])} <span>${esc(d.theme)}</span></span>
  <h1>${nb(d.title)}</h1>
  <p class="lede">${nb(d.lede)}</p>
  ${bil ? "" : `${ig.big ? `<div class="big"><b>${nb(ig.big)}</b><p>${nb(ig.bigLabel)}</p></div>` : ""}
  ${(ig.ro || []).length ? `<ul class="ro">${ig.ro.map(r => `<li><b>${nb(r[0])}</b><span>${nb(r[1])}</span></li>`).join("")}</ul>` : ""}`}
  </div>
  <figure class="viz"><iframe id="viz" src="/index.html?embed=1#${esc(d.date)}" title="Graphique interactif : ${esc(d.title)}"></iframe>
  <noscript><p><a href="/#${esc(d.date)}">Voir le graphique sur Datactu</a></p></noscript>
  <figcaption>${esc(ig.chartCaption || "")}</figcaption></figure>
</div></section>
<script>addEventListener("message",function(e){if(e.origin===location.origin&&e.data&&e.data.datactuH>100){document.getElementById("viz").style.height=Math.min(4000,e.data.datactuH)+"px"}})</script>
<main><article class="wrap narrow">
  <h2>Ce que dit ce chiffre</h2>
  <div class="prose">
${prose}
  </div>
  ${ig.why && !bil ? `<aside class="why"><strong>Pourquoi c'est important</strong><p>${nb(ig.why)}</p></aside>` : ""}
  <h2 style="margin-top:36px">Sources</h2>
  <ul class="src">${srcs}</ul>
  ${d.caveat ? `<p class="caveat">${nb(d.caveat)}</p>` : ""}
  <ul class="pn">${older ? `<li><a href="${href(older)}"><small>Chiffre précédent</small><span>${nb(older.title)}</span></a></li>` : "<li></li>"}${newer ? `<li><a href="${href(newer)}"><small>Chiffre suivant</small><span>${nb(newer.title)}</span></a></li>` : "<li></li>"}</ul>
</article></main>
${foot}
</body>
</html>
`;
}

/* ---- écriture ---- */
const outDir = path.join(ROOT, "chiffre");
fs.mkdirSync(outDir, { recursive: true });
DAYS.forEach((d, i) => { const dir = path.join(outDir, MAP[d.date]); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "index.html"), page(d, i)); });
fs.writeFileSync(MAP_FILE, JSON.stringify(MAP, null, 1) + "\n");

/* ---- page « Tous les chiffres » ---- */
const list = `${head({ title: "Tous les chiffres sur la France et le monde | Datactu", desc: "Tous les chiffres publiés par Datactu : un chiffre par jour tiré de données publiques, expliqué et sourcé.", canon: SITE + "/chiffre/", fl: "#ff6a3d" })}
<body>
${top("")}
<section class="hero"><div class="wrap"><h1>Tous les chiffres</h1><p class="lede">Un chiffre par jour, tiré de données publiques, expliqué et sourcé.</p></div></section>
<main><div class="wrap narrow"><ul class="list">${DAYS.map(d => `<li><a href="${href(d)}"><small><i style="background:${col((d.field || [])[0])}"></i>${esc(longDate(d.date))}</small><span>${nb(d.title)}</span></a></li>`).join("")}</ul></div></main>
${foot}
</body>
</html>
`;
fs.writeFileSync(path.join(outDir, "index.html"), list);

/* ---- la page du podcast à sa vraie adresse /podcast/ : la même appli, ouverte sur le podcast ---- */
{
  let h = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  h = h.replace("<head>", '<head>\n<base href="/">');
  h = h.replace('<link rel="canonical" href="https://datactu.fr/">', '<link rel="canonical" href="https://datactu.fr/podcast/">');
  h = h.replace(/<title>[^<]*<\/title>/, "<title>N'importe quoi, le podcast de Datactu</title>");
  h = h.replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="N\'importe quoi, le podcast de Datactu : une question simple, une enquête de plus de 30 minutes, au moins dix sources. Tous les épisodes à écouter, avec leurs chapitres et leurs sources.">');
  if (!h.includes('<base href="/">')) throw new Error("index.html : balise <head> introuvable");
  fs.mkdirSync(path.join(ROOT, "podcast"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "podcast", "index.html"), h);
}

/* ---- sitemap et robots ---- */
const today = DAYS[0] ? DAYS[0].date : new Date().toISOString().slice(0, 10);
const urls = [[SITE + "/", today, "daily"], [SITE + "/chiffre/", today, "daily"], [SITE + "/podcast/", today, "weekly"], [SITE + "/apropos.html", null, "monthly"]].concat(DAYS.map(d => [SITE + href(d), d.date, "yearly"]));
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, m, f]) => `  <url><loc>${u}</loc>${m ? `<lastmod>${m}</lastmod>` : ""}<changefreq>${f}</changefreq></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`${DAYS.length} pages, sitemap de ${urls.length} adresses`);
