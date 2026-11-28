// Indonesia in Numbers — page rendering, routing and charts.
//
// The site is one page with hash routes: #/ (overview), #/economy,
// #/people, #/wellbeing, #/compare and #/sources. Every view is rendered
// from STATS in data.js, and every chart is plain SVG drawn by the
// functions below — no chart library, no network requests.

const main = document.getElementById("view");
const navLinks = Array.from(document.querySelectorAll("[data-route]"));

// --- small helpers ---------------------------------------------------------

function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function sourceLine(source, year) {
  return "Source: " + source + " · " + year;
}

function statCard(item) {
  const card = el("article", "card");
  card.appendChild(el("p", "card-label", item.label));
  card.appendChild(el("p", "card-value", item.value));
  if (item.note) card.appendChild(el("p", "card-note", item.note));
  card.appendChild(el("p", "card-source", sourceLine(item.source, item.year)));
  return card;
}

function cardGrid(items) {
  const grid = el("div", "grid");
  for (const item of items) grid.appendChild(statCard(item));
  return grid;
}

function sectionTitle(title, intro) {
  const head = el("div", "section-head");
  head.appendChild(el("h2", null, title));
  if (intro) head.appendChild(el("p", "lede", intro));
  return head;
}

function chartCaption(text) {
  return el("p", "chart-source", text);
}

// --- SVG charts ------------------------------------------------------------

const SVG_NS = "http://www.w3.org/2000/svg";

function svgEl(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const key of Object.keys(attrs)) node.setAttribute(key, attrs[key]);
  return node;
}

function niceMax(values) {
  const top = Math.max.apply(null, values.map(Math.abs));
  if (top <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(top)));
  return Math.ceil(top / step) * step;
}

// Vertical bar chart (GDP growth). Negative bars hang below the zero line.
function barChart(points, unit) {
  const width = 640, height = 300, pad = 44;
  const max = niceMax(points.map((p) => p.value));
  const min = Math.min(0, Math.min.apply(null, points.map((p) => p.value)));
  const range = max - min;
  const plotW = width - pad * 2;
  const plotH = height - pad - 28;
  const zeroY = pad + (max / range) * plotH;
  const svg = svgEl("svg", { viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": "Bar chart" });
  const slot = plotW / points.length;
  const barW = Math.min(56, slot * 0.55);
  for (const point of points) {
    const i = points.indexOf(point);
    const x = pad + i * slot + (slot - barW) / 2;
    const y = point.value >= 0 ? pad + ((max - point.value) / range) * plotH : zeroY;
    const h = Math.abs(point.value) / range * plotH;
    const rect = svgEl("rect", {
      x: x.toFixed(1), y: y.toFixed(1), width: barW.toFixed(1), height: Math.max(h, 2).toFixed(1),
      fill: point.value >= 0 ? "#0e6b5c" : "#b3362b", rx: "3"
    });
    svg.appendChild(rect);
    const label = svgEl("text", { x: (x + barW / 2).toFixed(1), y: (y - 6).toFixed(1), "text-anchor": "middle", class: "chart-label" });
    label.textContent = point.value.toFixed(2) + unit;
    svg.appendChild(label);
    const year = svgEl("text", { x: (x + barW / 2).toFixed(1), y: (height - 8).toFixed(1), "text-anchor": "middle", class: "chart-label" });
    year.textContent = point.year;
    svg.appendChild(year);
  }
  const axis = svgEl("line", { x1: pad, y1: zeroY, x2: width - pad, y2: zeroY, class: "chart-axis" });
  svg.appendChild(axis);
  return svg;
}

// Line chart (population). Points joined, area lightly filled.
function lineChart(points, unit) {
  const width = 640, height = 300, pad = 48;
  const values = points.map((p) => p.value);
  const lo = Math.floor(Math.min.apply(null, values) / 10) * 10;
  const hi = Math.ceil(Math.max.apply(null, values) / 10) * 10;
  const plotW = width - pad * 2;
  const plotH = height - pad - 28;
  const xAt = (i) => pad + (i / (points.length - 1)) * plotW;
  const yAt = (v) => pad + ((hi - v) / (hi - lo)) * plotH;
  const svg = svgEl("svg", { viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": "Line chart" });
  let area = "M " + xAt(0).toFixed(1) + " " + (pad + plotH).toFixed(1);
  let line = "M " + xAt(0).toFixed(1) + " " + yAt(points[0].value).toFixed(1);
  for (let i = 0; i < points.length; i++) {
    line += " L " + xAt(i).toFixed(1) + " " + yAt(points[i].value).toFixed(1);
    area += " L " + xAt(i).toFixed(1) + " " + yAt(points[i].value).toFixed(1);
  }
  area += " L " + xAt(points.length - 1).toFixed(1) + " " + (pad + plotH).toFixed(1) + " Z";
  svg.appendChild(svgEl("path", { d: area, fill: "#0e6b5c", opacity: "0.12" }));
  svg.appendChild(svgEl("path", { d: line, fill: "none", stroke: "#0e6b5c", "stroke-width": "3", "stroke-linejoin": "round" }));
  for (let i = 0; i < points.length; i++) {
    svg.appendChild(svgEl("circle", { cx: xAt(i).toFixed(1), cy: yAt(points[i].value).toFixed(1), r: "4", fill: "#0f2a43" }));
    if (i % 3 === 0 || i === points.length - 1) {
      const lab = svgEl("text", { x: xAt(i).toFixed(1), y: (yAt(points[i].value) - 10).toFixed(1), "text-anchor": "middle", class: "chart-label" });
      lab.textContent = points[i].value.toFixed(1) + unit;
      svg.appendChild(lab);
      const yr = svgEl("text", { x: xAt(i).toFixed(1), y: (height - 8).toFixed(1), "text-anchor": "middle", class: "chart-label" });
      yr.textContent = points[i].year;
      svg.appendChild(yr);
    }
  }
  return svg;
}

// Horizontal bars (ASEAN GDP per person). Indonesia's bar is highlighted.
function hbarChart(rows) {
  const width = 640, rowH = 44, pad = 110, height = rows.length * rowH + 36;
  const max = niceMax(rows.map((r) => r.value));
  const svg = svgEl("svg", { viewBox: "0 0 " + width + " " + height, role: "img", "aria-label": "Horizontal bar chart" });
  rows.forEach((row, i) => {
    const y = 18 + i * rowH;
    const w = (row.value / max) * (width - pad - 90);
    const name = svgEl("text", { x: pad - 10, y: y + 15, "text-anchor": "end", class: "chart-label" });
    name.textContent = row.country;
    svg.appendChild(name);
    svg.appendChild(svgEl("rect", {
      x: pad, y: y, width: Math.max(w, 2).toFixed(1), height: 24, rx: "3",
      fill: row.country === "Indonesia" ? "#ce1126" : "#0e6b5c"
    }));
    const val = svgEl("text", { x: (pad + w + 8).toFixed(1), y: y + 16, class: "chart-label" });
    val.textContent = "$" + row.value.toLocaleString("en-US");
    svg.appendChild(val);
  });
  return svg;
}

// Donut chart (age structure).
function donutChart(groups) {
  const size = 240, cx = 120, cy = 120, r = 88, inner = 58;
  const total = groups.reduce((sum, g) => sum + g.value, 0);
  const colors = ["#0e6b5c", "#ce1126", "#e8a33d"];
  const svg = svgEl("svg", { viewBox: "0 0 " + size + " " + size, role: "img", "aria-label": "Donut chart" });
  let start = -Math.PI / 2;
  groups.forEach((group, i) => {
    const frac = group.value / total;
    const end = start + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(start), y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end), y2 = cy + r * Math.sin(end);
    const xi1 = cx + inner * Math.cos(end), yi1 = cy + inner * Math.sin(end);
    const xi2 = cx + inner * Math.cos(start), yi2 = cy + inner * Math.sin(start);
    const d = "M " + x1.toFixed(1) + " " + y1.toFixed(1) + " A " + r + " " + r + " 0 " + large + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1)
      + " L " + xi1.toFixed(1) + " " + yi1.toFixed(1) + " A " + inner + " " + inner + " 0 " + large + " 0 " + xi2.toFixed(1) + " " + yi2.toFixed(1) + " Z";
    svg.appendChild(svgEl("path", { d: d, fill: colors[i % colors.length] }));
    start = end;
  });
  const middle = svgEl("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-middle" });
  middle.textContent = "68.3%";
  svg.appendChild(middle);
  const sub = svgEl("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "chart-label" });
  sub.textContent = "working age";
  svg.appendChild(sub);
  return svg;
}

function legend(items, colors) {
  const list = el("ul", "legend");
  items.forEach((item, i) => {
    const row = el("li");
    const swatch = el("span", "swatch");
    swatch.style.background = colors[i % colors.length];
    row.appendChild(swatch);
    row.appendChild(el("span", null, item.label + " — " + item.value + "%"));
    list.appendChild(row);
  });
  return list;
}

// --- views -----------------------------------------------------------------

function renderOverview() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "Indonesia at a glance",
    "The headline numbers for the world's fourth most populous country — each with its source and year, as a statistics site should show them."
  ));
  page.appendChild(cardGrid(STATS.headline));

  const growthBox = el("div", "chart-box");
  growthBox.appendChild(el("h3", null, "Real GDP growth, % per year"));
  growthBox.appendChild(barChart(STATS.growth, "%"));
  growthBox.appendChild(chartCaption(sourceLine(STATS.growthSource, "2020–2024") + ". Growth stayed near 5% after the 2020 contraction."));
  page.appendChild(growthBox);

  const popBox = el("div", "chart-box");
  popBox.appendChild(el("h3", null, "Total population, millions"));
  popBox.appendChild(lineChart(STATS.population, "m"));
  popBox.appendChild(chartCaption(sourceLine(STATS.populationSource, "2015–2024") + ". " + STATS.populationNote));
  page.appendChild(popBox);

  const note = el("p", "page-note", "Explore the sections above for the economy, people, health and education, and how Indonesia compares with its ASEAN neighbours. Every figure on this site names its publisher and year.");
  page.appendChild(note);
  return page;
}

function renderEconomy() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "Economy",
    "Southeast Asia's largest economy: output, income, prices and jobs, with the publisher and year beside every figure."
  ));
  page.appendChild(cardGrid(STATS.economy));
  const box = el("div", "chart-box");
  box.appendChild(el("h3", null, "Real GDP growth, % per year"));
  box.appendChild(barChart(STATS.growth, "%"));
  box.appendChild(chartCaption(sourceLine(STATS.growthSource, "2020–2024") + ". Household spending drives more than half of GDP (BPS, 2024)."));
  page.appendChild(box);
  return page;
}

function renderPeople() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "People",
    "Who lives in Indonesia, how old they are, and where they live."
  ));
  page.appendChild(cardGrid(STATS.people));
  const box = el("div", "chart-box");
  box.appendChild(el("h3", null, "Age structure, % of population"));
  const wrap = el("div", "donut-wrap");
  wrap.appendChild(donutChart(STATS.ageGroups));
  wrap.appendChild(legend(STATS.ageGroups, ["#0e6b5c", "#ce1126", "#e8a33d"]));
  box.appendChild(wrap);
  box.appendChild(chartCaption(sourceLine(STATS.ageSource, "2026") + ". Two in three Indonesians are of working age — the demographic dividend the government aims to use before 2030."));
  page.appendChild(box);
  const popBox = el("div", "chart-box");
  popBox.appendChild(el("h3", null, "Total population, millions"));
  popBox.appendChild(lineChart(STATS.population, "m"));
  popBox.appendChild(chartCaption(sourceLine(STATS.populationSource, "2015–2024") + "."));
  page.appendChild(popBox);
  return page;
}

function renderWellbeing() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "Health and education",
    "How long Indonesians live, how much they learn, and how connected they are."
  ));
  page.appendChild(cardGrid(STATS.wellbeing));
  const box = el("div", "chart-box");
  box.appendChild(el("h3", null, "Life expectancy at birth, years"));
  const table = el("table", "data-table");
  const head = el("tr");
  head.appendChild(el("th", null, "Group"));
  head.appendChild(el("th", null, "Years"));
  head.appendChild(el("th", null, "Source · Year"));
  table.appendChild(head);
  const rows = [
    ["Women", "73.4", "World Bank · 2024"],
    ["All Indonesians", "71.3", "World Bank · 2024"],
    ["Men", "69.2", "World Bank · 2024"]
  ];
  for (const row of rows) {
    const tr = el("tr");
    for (const cell of row) tr.appendChild(el("td", null, cell));
    table.appendChild(tr);
  }
  box.appendChild(table);
  box.appendChild(chartCaption("World Bank, World Development Indicators, 2024."));
  page.appendChild(box);
  return page;
}

function renderCompare() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "Indonesia and ASEAN",
    "GDP per person in Southeast Asia — where Indonesia stands among its neighbours."
  ));
  const box = el("div", "chart-box");
  box.appendChild(el("h3", null, "GDP per person, current US$, 2024"));
  box.appendChild(hbarChart(STATS.asean));
  box.appendChild(chartCaption(sourceLine(STATS.aseanSource, "2024") + ". " + STATS.aseanNote));
  page.appendChild(box);

  const table = el("table", "data-table");
  const head = el("tr");
  for (const h of ["Rank in ASEAN", "Country", "GDP per person", "GDP per person (PPP)"]) head.appendChild(el("th", null, h));
  table.appendChild(head);
  const ppp = { Singapore: "$150,689", Malaysia: "$38,779", Thailand: "$24,712", Indonesia: "$16,448", Vietnam: "$16,386", Philippines: "$11,794" };
  STATS.asean.forEach((row, i) => {
    const tr = el("tr");
    tr.appendChild(el("td", null, String(i + 1)));
    tr.appendChild(el("td", null, row.country));
    tr.appendChild(el("td", null, "$" + row.value.toLocaleString("en-US")));
    tr.appendChild(el("td", null, ppp[row.country]));
    table.appendChild(tr);
  });
  page.appendChild(table);
  page.appendChild(chartCaption("Nominal figures: World Bank, 2024. PPP figures: World Bank, 2024."));
  return page;
}

function renderSources() {
  const page = el("div", "page");
  page.appendChild(sectionTitle(
    "Sources and methods",
    "Every figure on this site comes from one of the publishers below. Figures are shown exactly as published, with the year the publisher gives."
  ));
  const list = el("ul", "source-list");
  const entries = [
    ["BPS — Statistics Indonesia", "The national statistics office. Population projection, GDP growth, inflation, unemployment, poverty and provincial population."],
    ["World Bank — World Development Indicators", "GDP, GDP per person, GDP (PPP), life expectancy, literacy, internet use, urban share and population series."],
    ["United Nations — World Population Prospects 2024", "Age structure and median age."],
    ["UNDP — Human Development Report", "Human Development Index."],
    ["Ministry of Home Affairs (Dukcapil)", "Working-age population from the civil registry."],
    ["Indonesia Investments", "Compiled BPS series for GDP growth, inflation, poverty and unemployment, 2021–2025."]
  ];
  for (const entry of entries) {
    const item = el("li");
    item.appendChild(el("strong", null, entry[0] + ". "));
    item.appendChild(document.createTextNode(entry[1]));
    list.appendChild(item);
  }
  page.appendChild(list);
  const note = el("div", "method-note");
  note.appendChild(el("h3", null, "A note on different measures"));
  note.appendChild(el("p", null, "Publishers count the same thing in different ways. BPS puts Indonesia's 2025 population at 284.44 million (a mid-year projection); the World Bank's series gives 285.1 million for 2024. This site labels each figure with its publisher so the two are never mixed. Figures are rounded for display; the underlying values are the published ones."));
  page.appendChild(note);
  return page;
}

const ROUTES = {
  "/": renderOverview,
  "/economy": renderEconomy,
  "/people": renderPeople,
  "/wellbeing": renderWellbeing,
  "/compare": renderCompare,
  "/sources": renderSources
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "") || "/";
  return ROUTES[hash] ? hash : "/";
}

function render() {
  const route = currentRoute();
  main.replaceChildren(ROUTES[route]());
  for (const link of navLinks) {
    if (link.getAttribute("data-route") === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  document.title = "Indonesia in Numbers — National Statistics";
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
