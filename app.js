const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const pad = n => String(n).padStart(2, "0");
const byId = Object.fromEntries(PLACES.map(p => [p.id, p]));
const LEVEL = { 1: ["#4ade80", "лучшее"], 2: ["#fde047", "хорошо"], 3: ["#fb923c", "ещё вариант"] };
const HOLIDAYS = ["12-24", "12-25", "12-31", "01-01", "01-06"];

// ---------- time, always Valencia time ----------
function madrid(shiftDays = 0) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23"
  }).formatToParts(new Date()).map(x => [x.type, x.value]));
  const d = new Date(Date.UTC(+parts.year, +parts.month - 1, +parts.day + shiftDays));
  return {
    iso: d.toISOString().slice(0, 10), key: d.toISOString().slice(5, 10), dow: d.getUTCDay(),
    day: d.getUTCDate(), month: d.getUTCMonth(), min: +parts.hour * 60 + +parts.minute,
    stamp: `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`
  };
}
const toMin = s => { const [h, m] = s.split(":"); return +h * 60 + +m; };
const clock = m => pad(Math.floor(m / 60) % 24) + ":" + pad(m % 60);
const parse = s => s.split(",").map(r => r.trim().split("-").map(toMin));

// Returns an array of [from, to], [] when closed, null when unknown.
function hoursOn(p, day) {
  const x = p.x && p.x[day.key];
  if (x === "") return [];
  if (x === "?") return null;
  if (x) return parse(x);
  if (!p.w || HOLIDAYS.includes(day.key)) return null;
  for (const part of p.w.split(";")) {
    const [days, ranges] = part.trim().split(" ");
    if (days.includes(day.dow)) return parse(ranges);
  }
  return [];
}

function statusOf(p) {
  const d = madrid();
  if (p.to && d.iso > p.to) return { over: true, open: false, cls: "no", txt: "Уже закончилось" };
  if (p.always) return { open: true, cls: "ok", txt: "Всегда открыто" };
  if (p.dates) {
    const today = p.dates[d.key];
    if (today) {
      const left = today.split(",").map(s => s.trim()).filter(s => toMin(s.split(" ")[0]) > d.min);
      if (left.length) return { open: true, cls: "ok", txt: "Сегодня " + left.join(", ") };
    }
    const order = Object.keys(p.dates).map(k => (k.startsWith("12") ? "2026-" : "2027-") + k).sort();
    const next = order.find(k => k > d.iso);
    return next ? { open: false, cls: "no", txt: `Дальше ${next.slice(8)}.${next.slice(5, 7)}: ${p.dates[next.slice(5)]}` }
      : { open: false, cls: "no", txt: "Больше дат нет" };
  }
  const late = hoursOn(p, madrid(-1));
  for (const [, b] of late || []) if (b > 1440 && d.min < b - 1440) return { open: true, cls: "ok", txt: "Открыто до " + clock(b) };
  const h = hoursOn(p, d);
  if (h === null) return { open: null, cls: "un", txt: HOLIDAYS.includes(d.key) ? "Праздник, часы не проверены" : "Часы не проверены" };
  for (const [a, b] of h) if (d.min >= a && d.min < b) {
    if (b - a >= 1440) return { open: true, cls: "ok", txt: "Открыто круглосуточно" };
    const left = b - d.min;
    return { open: true, cls: "ok", txt: "Открыто до " + clock(b) + (left <= 60 ? `, осталось ${left} мин` : "") };
  }
  const later = h.find(([a]) => a > d.min);
  if (later) return { open: false, cls: "no", txt: "Откроется в " + clock(later[0]) };
  return { open: false, cls: "no", txt: h.length ? "Уже закрыто" : "Сегодня закрыто" };
}

function todayHours(p) {
  if (p.always || p.dates) return "";
  const h = hoursOn(p, madrid());
  if (!h) return "";
  return h.length ? h.map(([a, b]) => b - a >= 1440 ? "круглосуточно" : clock(a) + "-" + clock(b)).join(", ") : "закрыто";
}
const freeToday = p => { const d = madrid(); return p.p === 0 || (p.fs && (d.dow === 0 || d.key === "01-06")); };
const priceText = p => p.p > 0 && freeToday(p) ? "Сегодня бесплатно" : p.pt || (p.p ? p.p + " €" : "Бесплатно");

// ---------- state ----------
let me = null, sel = null, recs = null, route = null;
const on = { route: false, now: false, rec: false, free: false, two: false, work: false, chain: false };
const cats = new Set();
const recOf = id => recs && recs.map.get(id);
const stopOf = id => route ? route.stops.findIndex(s => s.id === id) : -1;

// Metres in a straight line from the live location, used only to sort the list.
function dist(p) {
  if (!me) return null;
  const R = 6371000, r = Math.PI / 180, [a, o] = p.ll;
  const h = Math.sin((a - me[0]) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(me[0] * r) * Math.sin((o - me[1]) * r / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

function visible(p) {
  const s = statusOf(p);
  if (s.over) return false;
  if (cats.size && !cats.has(p.c)) return false;
  if (on.now && s.open !== true) return false;
  if (on.route && stopOf(p.id) < 0) return false;
  if (on.rec && !recOf(p.id)) return false;
  if (on.free && !freeToday(p)) return false;
  if (on.two && !p.two) return false;
  if (on.work && !p.work) return false;
  if (on.chain && !p.chain) return false;
  return true;
}

// ---------- map ----------
const map = new maplibregl.Map({
  container: "map", style: "https://tiles.openfreemap.org/styles/dark", center: [-0.3745, 39.4715], zoom: 13.4,
  minZoom: 10, maxZoom: 19, attributionControl: false, dragRotate: false, pitchWithRotate: false
});
map.touchZoomRotate.disableRotation();
map.addControl(new maplibregl.AttributionControl({ compact: true }), "bottom-left");

const PAINT = {
  background: ["background-color", "#1a1d24"], water: ["fill-color", "#16324a"], waterway: ["line-color", "#16324a"],
  landuse_park: ["fill-color", "#22452f"], landcover_wood: ["fill-color", "#22452f"], landuse_residential: ["fill-color", "#1e222a"],
  building: ["fill-color", "#2b303b"], highway_minor: ["line-color", "#3a404d"], highway_path: ["line-color", "#3a404d"],
  highway_major_inner: ["line-color", "#4d5567"], highway_major_subtle: ["line-color", "#4d5567"],
  highway_major_casing: ["line-color", "#2a2f39"], highway_motorway_inner: ["line-color", "#5d667a"],
  highway_motorway_subtle: ["line-color", "#5d667a"], railway: ["line-color", "#454c5a"], railway_dashline: ["line-color", "#20242c"], road_area_pier: ["fill-color", "#2b303b"], road_pier: ["line-color", "#2b303b"]
};
map.on("style.load", () => {
  for (const [id, [prop, v]] of Object.entries(PAINT)) if (map.getLayer(id)) map.setPaintProperty(id, prop, v);
  if (map.getLayer("building")) map.setPaintProperty("building", "fill-outline-color", "#444b5a");
  for (const l of map.getStyle().layers) {
    if (l.type !== "symbol" || !l.layout || !l.layout["text-field"]) continue;
    map.setPaintProperty(l.id, "text-color", l.id.startsWith("place") ? "#c3cad6" : "#98a1b0");
    map.setPaintProperty(l.id, "text-halo-color", "#14171d");
    map.setPaintProperty(l.id, "text-halo-width", 1.2);
  }
  // aerial photo, switched on with the round button
  const base = map.getStyle().layers, top = base.reduce((n, l, i) => l.type === "symbol" ? n : i, 0);
  map.addSource("air", { type: "raster", tileSize: 256, maxzoom: 19, attribution: "PNOA © Instituto Geográfico Nacional, CC BY 4.0",
    tiles: ["https://www.ign.es/wmts/pnoa-ma?layer=OI.OrthoimageCoverage&style=default&tilematrixset=GoogleMapsCompatible&Service=WMTS&Request=GetTile&Version=1.0.0&Format=image/jpeg&TileMatrix={z}&TileCol={x}&TileRow={y}"] });
  map.addLayer({ id: "air", type: "raster", source: "air", layout: { visibility: "none" } }, (base[top + 1] || {}).id);
  map.addSource("route", { type: "geojson", data: { type: "FeatureCollection", features: [] } });
  map.addLayer({ id: "route-edge", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#0b0d11", "line-width": 8, "line-opacity": .7 } });
  map.addLayer({ id: "route", type: "line", source: "route", layout: { "line-cap": "round", "line-join": "round" }, paint: { "line-color": "#60a5fa", "line-width": 4.5 } });
  drawRoute();
  // public toilets from OpenStreetMap, shown when zoomed in
  const wc = { source: "openmaptiles", "source-layer": "poi", minzoom: 14, filter: ["==", ["get", "class"], "toilets"] };
  map.addLayer({ ...wc, id: "wc-dot", type: "circle", paint: { "circle-radius": 11, "circle-color": "#2563eb", "circle-stroke-color": "#fff", "circle-stroke-width": 1.5 } });
  map.addLayer({ ...wc, id: "wc-text", type: "symbol", layout: { "text-field": "WC", "text-font": ["Noto Sans Regular"], "text-size": 11, "text-allow-overlap": true, "text-ignore-placement": true }, paint: { "text-color": "#fff" } });
});
const zoomClass = () => $("map").classList.toggle("far", map.getZoom() < 14.2);
map.on("zoom", zoomClass); zoomClass();

const pins = new Map();
for (const p of PLACES) {
  const el = document.createElement("div");
  el.className = "pin"; el.style.setProperty("--c", CATS[p.c].c);
  el.setAttribute("role", "button"); el.setAttribute("aria-label", p.n);
  el.innerHTML = `<b>${CATS[p.c].e}</b><i></i>`;
  el.addEventListener("click", e => { e.stopPropagation(); openCard(p.id); });
  pins.set(p.id, { el, marker: new maplibregl.Marker({ element: el }).setLngLat([p.ll[1], p.ll[0]]).addTo(map) });
}
map.on("click", closeCard);

// ---------- drawing ----------
const CHIPS = [["route", "🚶 Маршрут"], ["rec", "⭐ Советы"], ["now", "Открыто сейчас"], ["two", "Для двоих"], ["chain", "☕ Сетевые кафе"], ["work", "С ноутбуком"], ["free", "Бесплатно"]];
function chips() {
  $("chips").innerHTML = CHIPS.filter(([k]) => k === "rec" ? recs : k === "route" ? route : true)
    .map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${on[k]}">${t}</button>`).join("");
}
$("chips").addEventListener("click", e => {
  const k = e.target.dataset.k; if (!k) return;
  on[k] = !on[k]; closeCard(); draw();
  if (k === "route" && on.route) { $("body").scrollTop = 0; setPos("mid"); }
  fit();
});
$("cats").innerHTML = Object.entries(CATS).map(([k, c]) =>
  `<button type="button" data-k="${k}" aria-pressed="false" style="--c:${c.c}"><b>${c.e}</b>${c.n}</button>`).join("");
$("cats").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const k = b.dataset.k; cats.has(k) ? cats.delete(k) : cats.add(k);
  b.setAttribute("aria-pressed", cats.has(k)); draw();
});

const places = n => n % 10 === 1 && n % 100 !== 11 ? "место" : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? "места" : "мест";
function draw() {
  const d = madrid(), W = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"],
    M = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  $("when").textContent = `${W[d.dow]}, ${d.day} ${M[d.month]}, ${clock(d.min)}`;
  chips();
  const shown = PLACES.filter(visible).map(p => ({ p, s: statusOf(p), r: recOf(p.id), m: dist(p) }));
  const ids = new Set(shown.map(o => o.p.id));
  for (const p of PLACES) {
    const { el } = pins.get(p.id), r = recOf(p.id), s = statusOf(p);
    el.style.display = ids.has(p.id) || sel === p.id ? "" : "none";
    el.classList.toggle("rec", !!r); el.classList.toggle("off", s.open === false); el.classList.toggle("sel", sel === p.id);
    if (r) el.style.setProperty("--r", LEVEL[r.level][0]);
    const n = stopOf(p.id); el.classList.toggle("stop", n >= 0); el.lastChild.textContent = n >= 0 ? n + 1 : "";
  }
  const rank = o => o.s.open === true ? 0 : o.s.open === null ? 1 : 2;
  shown.sort((a, b) => (a.r ? a.r.level : 9) - (b.r ? b.r.level : 9) || rank(a) - rank(b) || (on.chain ? b.p.g[0] - a.p.g[0] : 0) || (a.m ?? 0) - (b.m ?? 0));
  $("count").textContent = shown.length + " " + places(shown.length) + ", открыто " + shown.filter(o => o.s.open === true).length;
  $("list").innerHTML = shown.map(({ p, s, r }) => `<button type="button" class="row" data-id="${p.id}">
    <span class="ico${r ? " rec" : ""}" style="--c:${CATS[p.c].c};--r:${r ? LEVEL[r.level][0] : ""}">${CATS[p.c].e}</span>
    <span><strong>${esc(p.n)}</strong><span class="meta"><span class="${s.cls}">${esc(s.txt)}</span></span>
    <span class="meta">${esc(priceText(p))}${p.g ? `, ★ ${rate(p)} (${num(p.g[1])})` : ""}</span>${r ? `<span class="why">${esc(r.why)}</span>` : ""}</span></button>`).join("")
    || `<p class="empty">Ничего не подошло. Убери один из фильтров.</p>`;
}
$("list").addEventListener("click", e => { const b = e.target.closest(".row"); if (b) openCard(b.dataset.id); });

function fit() {
  const pts = PLACES.filter(visible);
  if (!pts.length || !Object.values(on).some(Boolean)) return;
  const b = new maplibregl.LngLatBounds();
  pts.forEach(p => b.extend([p.ll[1], p.ll[0]]));
  const sheet = $("sheet").dataset.pos === "low" ? 116 : innerHeight * .5 + 30;
  map.fitBounds(b, { padding: { top: 90, bottom: sheet, left: 50, right: 70 }, maxZoom: 15.5 });
}

// ---------- what is inside: toilets, layout, photos ----------
const WC_NOTE = ["не подтверждено", "по отзывам и путеводителям", "по официальным данным"];
const small = u => u.replace("/960px-", "/500px-");
const wcHtml = i => i ? `<div class="wc ok${i.ok}"><b>WC</b><span>${esc(i.wc)}<small>${WC_NOTE[i.ok]}</small></span></div>` : "";
const sitHtml = i => i && i.sit ? `<div class="wc sit"><b>🪑</b><span>${esc(i.sit)}<small>где посидеть</small></span></div>` : "";
// Labels over a picture. f is the font size in the units of the picture.
const KIND = { in: "#4ade80", sit: "#fde047", "": "#fff" };
const labels = (m, f) => m.map(([x, y, s, k]) => k === "wc"
  ? `<g><rect x="${x - f}" y="${y - f * .7}" width="${f * 2}" height="${f * 1.4}" rx="${f * .3}" fill="#2563eb" stroke="#fff" stroke-width="${f * .08}"/><text x="${x}" y="${y + f * .34}" font-size="${f * .95}" fill="#fff" text-anchor="middle" font-weight="700">WC</text></g>`
  : `${k === "in" ? `<circle cx="${x}" cy="${y}" r="${f * .42}" fill="#16a34a" stroke="#fff" stroke-width="${f * .12}"/>` : ""}<text x="${x}" y="${k === "in" ? y + f * 1.45 : y + f * .35}" font-size="${f}" fill="${KIND[k]}" stroke="#0b0d11" stroke-width="${f * .22}" paint-order="stroke" stroke-linejoin="round" text-anchor="middle" font-weight="700">${esc(s)}</text>`).join("");
const airUrl = b => "https://www.ign.es/wms-inspire/pnoa-ma?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=OI.OrthoimageCoverage&STYLES=&SRS=EPSG:3857&BBOX=" + b.join() + "&WIDTH=900&HEIGHT=900&FORMAT=image/jpeg";
const airSvg = a => `<svg viewBox="0 0 900 900" role="img" aria-label="Вид сверху"><image href="${esc(airUrl(a.b))}" width="900" height="900"/><path d="${a.o}" fill="none" stroke="#22d3ee" stroke-width="5" stroke-linejoin="round"/><path d="${a.i}" fill="none" stroke="#fde047" stroke-width="4" stroke-linejoin="round"/>${labels(a.m, 34)}</svg>`;
const planSvg = p => p.img ? `<img src="${esc(p.img)}" alt="План" loading="lazy" referrerpolicy="no-referrer">`
  : `<svg viewBox="${p.box.join(" ")}" role="img" aria-label="План здания"><image href="${esc(p.u)}" width="1920" height="2716"/>${labels(p.m, p.box[2] * .042)}</svg>`;
function insideHtml(id) {
  const i = INSIDE[id]; if (!i) return "";
  const scheme = i.svg ? `<figure class="scheme" data-zoom="svg">${SCHEME[i.svg]}</figure><small>${esc(i.cap || "Упрощённая схема этажа 0, нарисована по официальному плану")}</small>` : "";
  const plans = (i.plans || []).map((p, n) => `<figure class="scheme light" data-zoom="plan${n}">${planSvg(p)}</figure><small>${esc(p.cap)}. Источник: <a href="${esc(p.src[1])}" target="_blank" rel="noopener">${esc(p.src[0])}</a></small>`).join("");
  const link = i.link ? `<p><a href="${esc(i.link[1])}" target="_blank" rel="noopener">${esc(i.link[0])}</a></p>` : "";
  const air = i.air ? `<h3>Вид сверху</h3><figure class="scheme air" data-zoom="air">${airSvg(i.air)}</figure><small>${i.air.o ? `Голубым обведено здание${i.air.i ? ", жёлтым дворы" : ""}, север` : "Север"} вверху. Подписи примерные. Снимок PNOA © Instituto Geográfico Nacional, CC BY 4.0, контуры OpenStreetMap</small>` : "";
  return `<h3>Как устроено внутри</h3><ul>${i.plan.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${scheme}${plans}${link}${air}
    <h3>Как выглядит, ${i.img.length} фото</h3><div class="shots">${i.img.map((f, n) => `<figure><img src="${esc(small(f.u))}" alt="${esc(f.c)}" loading="lazy" referrerpolicy="no-referrer" data-zoom="${n}">
      <figcaption>${esc(f.c)}<a href="${esc(f.p)}" target="_blank" rel="noopener">${esc(f.by)}, ${esc(f.lic)}</a></figcaption></figure>`).join("")}</div>`;
}
function zoomIn(id, key) {
  const i = INSIDE[id], p = key.startsWith("plan") && i.plans[key.slice(4)];
  $("zoom").innerHTML = (key === "svg" ? `<div class="big">${SCHEME[i.svg]}</div>` : key === "air" ? `<div class="big">${airSvg(i.air)}</div>` : p ? `<div class="big light">${planSvg(p)}</div>`
    : `<img src="${esc(i.img[key].u)}" alt="${esc(i.img[key].c)}" referrerpolicy="no-referrer">`) + `<button type="button" class="x" aria-label="Закрыть">×</button>`;
  $("zoom").hidden = false; $("zoom").scrollTo(0, 0);
}
$("zoom").addEventListener("click", () => { $("zoom").hidden = true; });
$("card").addEventListener("click", e => { const z = e.target.closest("[data-zoom]"); if (z && sel) zoomIn(sel, z.dataset.zoom); });

const num = n => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
const rate = p => String(p.g[0]).replace(".", ",");
function openCard(id) {
  const p = byId[id]; if (!p) return;
  sel = id; setPos("low"); draw();
  const s = statusOf(p), r = recOf(id), n = stopOf(id), h = todayHours(p), q = encodeURIComponent(p.n + ", " + p.a + ", Valencia");
  const trust = ["Часы не проверены, глянь в Google", "Часы из одного источника", "Часы проверены"][p.trust];
  $("card").innerHTML = `<div class="head"><span class="ico" style="--c:${CATS[p.c].c}">${CATS[p.c].e}</span>
      <div><h2>${esc(p.n)}</h2><span class="${s.cls}">${esc(s.txt)}</span></div>
      <button type="button" class="x" aria-label="Закрыть">×</button></div>
    ${n >= 0 ? `<div class="step"><button type="button" data-go="${n - 1}" aria-label="Предыдущая остановка"${n ? "" : " disabled"}>‹</button>
      <span><strong>Остановка ${n + 1} из ${route.stops.length}</strong>${esc(route.stops[n].time)}${route.stops[n].opt ? ", по желанию" : ""}</span>
      <button type="button" data-go="${n + 1}" aria-label="Следующая остановка"${n < route.stops.length - 1 ? "" : " disabled"}>›</button></div>` : ""}
    ${r ? `<p class="adv" style="--r:${LEVEL[r.level][0]}">⭐ ${esc(r.why)}</p>` : ""}
    <p>${esc(p.t)}</p>
    <dl><dt>Цена</dt><dd>${esc(priceText(p))}</dd>
      ${h ? `<dt>Сегодня</dt><dd>${esc(h)}</dd>` : ""}
      ${p.g ? `<dt>Google</dt><dd>★ ${rate(p)} из 5, отзывов ${num(p.g[1])}</dd>` : ""}
      <dt>Адрес</dt><dd>${esc(p.a)}</dd></dl>
    <p><small>${esc(p.hn || trust)}${p.to ? `. Идёт до ${p.to.slice(8)}.${p.to.slice(5, 7)}` : ""}</small></p>
    ${wcHtml(INSIDE[id] || p.in)}${sitHtml(INSIDE[id] || p.in)}<div class="go"><a href="https://www.google.com/maps/dir/?api=1&destination=${(p.gate || p.ll).join()}&travelmode=walking" target="_blank" rel="noopener">Маршрут</a>
      <a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Открыть в Google</a></div>${insideHtml(id)}`;
  $("card").hidden = false; $("card").scrollTop = 0;
  $("card").querySelector(".x").onclick = closeCard;
  $("card").querySelectorAll("[data-go]").forEach(b => { b.onclick = () => openCard(route.stops[b.dataset.go].id); });
  map.easeTo({ center: [p.ll[1], p.ll[0]], zoom: Math.max(map.getZoom(), 15.3), padding: { bottom: Math.min($("card").offsetHeight, innerHeight * .6), top: 60, left: 0, right: 0 } });
  history.replaceState(null, "", "#" + id);
}
function closeCard() {
  if (!sel) return;
  sel = null; $("card").hidden = true; draw();
  map.easeTo({ padding: { top: 0, bottom: 0, left: 0, right: 0 }, duration: 200 });
  history.replaceState(null, "", location.pathname + location.search);
}

// ---------- sheet ----------
const setPos = v => { $("sheet").dataset.pos = v; };
{
  const ORDER = ["low", "mid", "high"], sheet = $("sheet"), grip = $("grip");
  let y0 = null, base = 0, moved = 0;
  grip.addEventListener("pointerdown", e => {
    y0 = e.clientY; moved = 0; base = new DOMMatrix(getComputedStyle(sheet).transform).m42;
    grip.setPointerCapture(e.pointerId); sheet.classList.add("drag");
  });
  grip.addEventListener("pointermove", e => {
    if (y0 === null) return;
    moved = e.clientY - y0; sheet.style.transform = `translateY(${Math.max(0, base + moved)}px)`;
  });
  const end = () => {
    if (y0 === null) return;
    y0 = null; sheet.classList.remove("drag"); sheet.style.transform = "";
    const i = ORDER.indexOf(sheet.dataset.pos);
    if (Math.abs(moved) < 8) return;
    const jump = Math.abs(moved) > innerHeight * .4 ? 2 : 1;
    setPos(ORDER[Math.max(0, Math.min(2, i + (moved < 0 ? jump : -jump)))]);
  };
  grip.addEventListener("pointerup", end); grip.addEventListener("pointercancel", end);
  grip.addEventListener("click", () => { if (Math.abs(moved) < 8) setPos(sheet.dataset.pos === "low" ? "mid" : "low"); });
}

// ---------- where am I ----------
let watch = null, meMarker = null, toastTimer;
function toast(t) { $("toast").textContent = t; $("toast").hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").hidden = true, 6000); }
function locate(fly) {
  if (!navigator.geolocation) return toast("Этот браузер не умеет определять место.");
  if (me && fly) map.easeTo({ center: [me[1], me[0]], zoom: 15.5 });
  if (watch !== null) return;
  let first = true;
  watch = navigator.geolocation.watchPosition(pos => {
    me = [pos.coords.latitude, pos.coords.longitude];
    if (!meMarker) {
      const el = document.createElement("div");
      el.style.cssText = "width:20px;height:20px;border-radius:50%;background:#3b82f6;border:3px solid #fff;box-shadow:0 0 0 8px #3b82f644;z-index:5";
      el.setAttribute("aria-label", "Ты здесь");
      meMarker = new maplibregl.Marker({ element: el }).setLngLat([me[1], me[0]]).addTo(map);
    } else meMarker.setLngLat([me[1], me[0]]);
    $("locate").classList.add("on");
    if (first && fly) map.easeTo({ center: [me[1], me[0]], zoom: 15 });
    first = false; draw();
  }, err => {
    navigator.geolocation.clearWatch(watch); watch = null;
    if (fly) toast(err.code === 1 ? "Доступ к месту запрещён. Разреши его в настройках браузера для этой страницы." : "Не получилось определить место, попробуй ещё раз.");
  }, { enableHighAccuracy: true, maximumAge: 15000, timeout: 20000 });
}
$("locate").addEventListener("click", () => locate(true));

// ---------- aerial photo ----------
$("air").addEventListener("click", () => {
  if (!map.getLayer("air")) return;
  const show = !$("air").classList.contains("on");
  $("air").classList.toggle("on", show); $("air").setAttribute("aria-pressed", show);
  map.setLayoutProperty("air", "visibility", show ? "visible" : "none");
});

// ---------- day route, edited separately in route.json ----------
function drawRoute() {
  const src = map.getSource("route"); if (!src) return;
  src.setData(route ? { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: route.line } } : { type: "FeatureCollection", features: [] });
}
async function loadRoute() {
  let r = null;
  try { r = await (await fetch("route.json?t=" + Date.now(), { cache: "no-store" })).json(); } catch { return; }
  const ok = r.stops && r.stops.length && r.stops.every(s => byId[s.id]) && madrid().stamp <= r.until;
  route = ok ? r : null;
  if (!route) on.route = false;
  $("route").hidden = !route;
  if (route) {
    const ll = id => (byId[id].gate || byId[id].ll).join(), main = r.stops.filter(s => !s.opt);
    const all = "https://www.google.com/maps/dir/?api=1&travelmode=walking&destination=" + ll(main[main.length - 1].id) + "&waypoints=" + encodeURIComponent(main.slice(0, -1).map(s => ll(s.id)).join("|"));
    $("route").innerHTML = `<h2>🚶 ${esc(r.title)}</h2><p>${esc(r.intro)}</p><ol>${r.stops.map((s, n) => `<li${s.opt ? ' class="opt"' : ""}><button type="button" data-id="${s.id}"><b>${n + 1}</b>
      <span><strong>${esc(byId[s.id].n)}</strong><em>${esc(s.time)}${s.opt ? ", по желанию" : ""}</em>${esc(s.do)}</span></button>${s.next ? `<small>${esc(s.next)}</small>` : ""}</li>`).join("")}</ol>
      ${r.tips.map(x => `<p>${esc(x)}</p>`).join("")}<a href="${esc(all)}" target="_blank" rel="noopener">Весь маршрут в Google Картах</a>`;
  }
  drawRoute(); draw(); refresh(!!route);
}
$("route").addEventListener("click", e => { const b = e.target.closest("[data-id]"); if (b) openCard(b.dataset.id); });

// A card opened by a link is drawn before the route and the advice arrive, so draw it again once.
const seen = {};
function refresh(has, key = "route") {
  if (has && !seen[key] && sel && $("zoom").hidden && $("card").scrollTop < 5) openCard(sel);
  if (has) seen[key] = true;
}

// ---------- advice layer, edited separately in recs.json ----------
async function loadRecs() {
  let r = null;
  try { r = await (await fetch("recs.json?t=" + Date.now(), { cache: "no-store" })).json(); } catch { return; }
  const fresh = r.items && r.items.length && madrid().stamp <= r.until;
  recs = fresh ? { ...r, map: new Map(r.items.filter(i => byId[i.id] && LEVEL[i.level]).map(i => [i.id, i])) } : null;
  if (!recs) on.rec = false;
  $("recs").hidden = !recs;
  if (recs) $("recs").innerHTML = `<h2>⭐ ${esc(r.title)}</h2><p>${Object.values(LEVEL).map(([c, t]) => `<span style="--c:${c}">${t}</span>`).join("")}</p>`;
  draw(); refresh(!!recs, "recs");
}

draw(); loadRecs(); loadRoute(); locate(false);
if (byId[location.hash.slice(1)]) openCard(location.hash.slice(1));
setInterval(() => { draw(); loadRecs(); loadRoute(); }, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) { draw(); loadRecs(); loadRoute(); } });
