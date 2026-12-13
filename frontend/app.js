const cities = {
  "Актау": { region: "Мангистауская область", lat: 43.6532, lng: 51.1975 },
  "Актобе": { region: "Актюбинская область", lat: 50.2839, lng: 57.1670 },
  "Алматы": { region: "город республиканского значения", lat: 43.2389, lng: 76.8897 },
  "Астана": { region: "город республиканского значения", lat: 51.1694, lng: 71.4491 },
  "Атырау": { region: "Атырауская область", lat: 47.0945, lng: 51.9238 },
  "Жезказган": { region: "Ұлытау облысы", lat: 47.7833, lng: 67.7667 },
  "Караганда": { region: "Карагандинская область", lat: 49.8047, lng: 73.1094 },
  "Кокшетау": { region: "Акмолинская область", lat: 53.2833, lng: 69.3833 },
  "Конаев": { region: "Алматинская область", lat: 43.8833, lng: 77.0833 },
  "Костанай": { region: "Костанайская область", lat: 53.2144, lng: 63.6246 },
  "Кызылорда": { region: "Кызылординская область", lat: 44.8488, lng: 65.4823 },
  "Павлодар": { region: "Павлодарская область", lat: 52.2873, lng: 76.9674 },
  "Петропавловск": { region: "Северо-Казахстанская область", lat: 54.8728, lng: 69.1430 },
  "Семей": { region: "Абайская область", lat: 50.4111, lng: 80.2275 },
  "Талдыкорган": { region: "Жетысуская область", lat: 45.0156, lng: 78.3739 },
  "Тараз": { region: "Жамбылская область", lat: 42.9000, lng: 71.3667 },
  "Туркестан": { region: "Туркестанская область", lat: 43.3017, lng: 68.2697 },
  "Уральск": { region: "Западно-Казахстанская область", lat: 51.2278, lng: 51.3865 },
  "Усть-Каменогорск": { region: "Восточно-Казахстанская область", lat: 49.9483, lng: 82.6278 },
  "Шымкент": { region: "город республиканского значения", lat: 42.3417, lng: 69.5901 }
};

const opportunities = [
  { id: 1, title: "Digital-проект для города", category: "IT", type: "LOCAL QUEST", description: "Предложи идею цифрового решения для одной повседневной проблемы своего города.", time: "2–3 часа", age: "14+", region: "all", interest: "IT", xp: 30 },
  { id: 2, title: "Основы предпринимательства", category: "business", type: "LEARNING", description: "Проверь идею небольшого сервиса: аудитория, потребность и первая версия решения.", time: "1–2 часа", age: "14+", region: "all", interest: "business", xp: 25 },
  { id: 3, title: "Инженерный мини-челлендж", category: "engineering", type: "PRACTICE", description: "Сконструируй концепт простого устройства, которое решает локальную задачу.", time: "3–4 часа", age: "14+", region: "all", interest: "engineering", xp: 35 },
  { id: 4, title: "Визуальная история региона", category: "design", type: "CREATIVE TASK", description: "Создай постер или короткую визуальную историю о сильных сторонах своего города.", time: "1–2 часа", age: "14+", region: "all", interest: "design", xp: 20 },
  { id: 5, title: "Научное наблюдение рядом", category: "science", type: "RESEARCH", description: "Выбери локальную тему, собери открытые данные и сформулируй проверяемый вопрос.", time: "2–3 часа", age: "14+", region: "all", interest: "science", xp: 25 },
  { id: 6, title: "Медиа-репортаж: мой город", category: "media", type: "MEDIA TASK", description: "Подготовь короткий материал о местной инициативе или интересном месте.", time: "1–2 часа", age: "14+", region: "all", interest: "media", xp: 20 },
  { id: 7, title: "Прототип полезного сервиса", category: "IT", type: "BUILD SOMETHING", description: "Сделай кликабельный прототип сервиса, который может быть полезен жителям.", time: "3–5 часов", age: "16+", region: "all", interest: "IT", xp: 40 },
  { id: 8, title: "Идея для локального бизнеса", category: "business", type: "IDEA LAB", description: "Найди незакрытую потребность и подготовь короткое предложение решения.", time: "2 часа", age: "16+", region: "all", interest: "business", xp: 30 }
];

const localDirectory = {
  "Кокшетау": {
    universities: [
      ["Sh. Ualikhanov University", "https://shokan.edu.kz/", "Многопрофильный университет"],
      ["A. Myrzakhmetov Kokshetau University", "https://kuam.edu.kz/", "Многопрофильный университет"],
      ["Humanities and Technical Academy", "https://gta.kz/", "Гуманитарные и технические направления"]
    ],
    enterprises: [
      ["Altyntau Kokshetau", "https://www.altyntau.kz/", "Горнодобывающая промышленность"],
      ["АО «Тыныс»", "https://tynis.kz/", "Машиностроение"]
    ]
  },
  "Актобе": {
    universities: [
      ["K. Zhubanov Aktobe Regional University", "https://zhubanov.edu.kz/", "Многопрофильный университет"],
      ["West Kazakhstan Medical University named after M. Ospanov", "https://zkmu.edu.kz/", "Медицина"],
      ["Baishev University", "https://bu.edu.kz/", "Многопрофильный университет"],
      ["Kazakh-Russian International University", "https://krmu.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Aktobe Ferroalloys Plant (Kazchrome / ERG)", "https://www.erg.kz/", "Металлургия"],
      ["CNPC-Aktobemunaigas", "https://www.cnpc-amg.kz/", "Нефтегазовая отрасль"]
    ]
  },
  "Конаев": {
    universities: [],
    enterprises: [
      ["Mareven Food Tyan-Shan", "https://mareven.kz/", "Пищевая промышленность; производственный комплекс в Алматинской области, рядом с Конаевым"]
    ]
  },
  "Атырау": {
    universities: [
      ["S. Utebayev Atyrau University of Oil and Gas", "https://aogu.edu.kz/", "Нефтегазовое дело и инженерия"],
      ["Kh. Dosmukhamedov Atyrau University", "https://asu.edu.kz/", "Многопрофильный университет"],
      ["Atyrau Engineering and Humanities Institute", "https://aigi.kz/", "Инженерные и гуманитарные направления"]
    ],
    enterprises: [
      ["Tengizchevroil (TCO)", "https://www.tengizchevroil.com/", "Нефть и газ"]
    ]
  },
  "Усть-Каменогорск": {
    universities: [
      ["D. Serikbayev East Kazakhstan Technical University", "https://www.ektu.kz/", "Инженерия и технологии"],
      ["S. Amanzholov East Kazakhstan University", "https://vku.edu.kz/", "Многопрофильный университет"],
      ["Kazakhstan-American Free University", "https://kafu.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Ulba Metallurgical Plant", "https://www.ulba.kz/", "Металлургия и материалы"]
    ]
  },
  "Семей": {
    universities: [
      ["Alikhan Bokeikhan University", "https://abu.edu.kz/", "Многопрофильный университет"],
      ["Semey Medical University", "https://smu.edu.kz/", "Медицина"],
      ["Shakarim University", "https://shakarim.university/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Kazpoligraf", "https://kazpoligraf.kz/", "Полиграфия и упаковка"]
    ]
  },
  "Талдыкорган": {
    universities: [
      ["I. Zhansugurov Zhetysu University", "https://zhetysu.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Infraenergo", "https://infraenergo.kz/", "Электротехника и инфраструктура"]
    ]
  },
  "Уральск": {
    universities: [
      ["M. Utemisov West Kazakhstan University", "https://wku.edu.kz/", "Многопрофильный университет"],
      ["Zhangir Khan West Kazakhstan Agrarian-Technical University", "https://wkau.kz/", "Аграрные и технические направления"],
      ["West Kazakhstan Innovation and Technology University", "https://wkitu.kz/", "Технологии"],
      ["Kazakh University of Innovative and Telecommunications Systems", "https://kuiits.kz/", "IT и телекоммуникации"]
    ],
    enterprises: [
      ["Karachaganak Petroleum Operating (KPO) — офис в Уральске", "https://www.kpo.kz/", "Нефтегазовая отрасль региона"]
    ]
  },
  "Тараз": {
    universities: [
      ["M. Kh. Dulaty Taraz University", "https://dulaty.kz/", "Многопрофильный университет"],
      ["International Taraz Innovation Institute", "", "Инновационные направления; официальный адрес сайта требует дополнительной проверки"]
    ],
    enterprises: [
      ["Kazphosphate", "https://www.kazphosphate.kz/", "Химическая промышленность"]
    ]
  },
  "Караганда": {
    universities: [
      ["Abylkas Saginov Karaganda Technical University", "https://ktu.edu.kz/", "Инженерия и технологии"],
      ["E. A. Buketov Karaganda University", "https://buketov.edu.kz/", "Многопрофильный университет"],
      ["Karaganda Medical University", "https://qmu.edu.kz/", "Медицина"],
      ["Bolashaq Academy", "https://bolashaq.edu.kz/", "Многопрофильный университет"],
      ["Central Kazakhstan Academy", "https://c-k-a.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Qarmet — Temirtau, Karaganda Region", "https://qarmet.kz/", "Металлургия; предприятие находится в Темиртау, не в Караганде"]
    ]
  },
  "Костанай": {
    universities: [
      ["A. Baitursynuly Kostanay Regional University", "https://ksu.edu.kz/", "Многопрофильный университет"],
      ["M. Dulatov Kostanay Engineering and Economics University", "https://kineu.edu.kz/", "Инженерия и экономика"]
    ],
    enterprises: [
      ["Allur automobile manufacturing", "https://allur.kz/", "Автомобилестроение"]
    ]
  },
  "Кызылорда": {
    universities: [
      ["Korkyt Ata Kyzylorda University", "https://korkyt.edu.kz/", "Многопрофильный университет"],
      ["Bolashak University", "https://bolashak-edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["PetroKazakhstan Kumkol Resources", "https://www.petro-kazakhstan.com/", "Нефтегазовая отрасль"]
    ]
  },
  "Актау": {
    universities: [
      ["Yessenov University", "https://yu.edu.kz/", "Технологии, инженерия и морские направления"]
    ],
    enterprises: [
      ["Karazhanbasmunai", "https://www.kbm.kz/", "Нефтегазовая отрасль"]
    ]
  },
  "Павлодар": {
    universities: [
      ["Toraighyrov University", "https://tou.edu.kz/", "Многопрофильный университет"],
      ["Margulan University (Pavlodar Pedagogical University)", "https://ppu.edu.kz/en/", "Педагогика"],
      ["Innovative Eurasian University", "https://ineu.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Pavlodar Petrochemical Plant", "https://www.pnhz.kz/", "Нефтепереработка"],
      ["EkibastuzFerroAlloys — Ekibastuz, Pavlodar Region", "https://www.erg.kz/", "Металлургия; предприятие находится в Экибастузе"]
    ]
  },
  "Петропавловск": {
    universities: [
      ["M. Kozybayev North Kazakhstan University", "https://ku.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Petropavlovsk Plant of Heavy Machine Building (PZTM)", "https://pztm.ke.kz/en/", "Машиностроение"]
    ]
  },
  "Туркестан": {
    universities: [
      ["Khoja Akhmet Yassawi International Kazakh-Turkish University", "https://ayu.edu.kz/", "Многопрофильный университет"],
      ["International University of Tourism and Hospitality", "https://iuth.edu.kz/", "Туризм и гостеприимство"]
    ],
    enterprises: []
  },
  "Жезказган": {
    universities: [
      ["O. A. Baikonurov Zhezkazgan University", "https://zhezu.edu.kz/", "Многопрофильный университет"]
    ],
    enterprises: [
      ["Kazakhmys Smelting", "https://www.kazakhmys.kz/", "Медь и металлургия"]
    ]
  }
};

const teenIdeas = [
  { title: "Открытые дни университетов", desc: "Уточни на официальном сайте выбранного вуза, проводит ли он день открытых дверей или экскурсии для школьников.", tag: "ПРОФОРИЕНТАЦИЯ", age: "Уточнить у вуза" },
  { title: "Предметные олимпиады и конкурсы", desc: "Проверь объявления регионального управления образования и сайтов университетов: сроки и возрастные группы меняются.", tag: "КОНКУРСЫ", age: "По положению конкурса" },
  { title: "Профориентационный запрос предприятию", desc: "Попроси школу или родителя уточнить, проводит ли предприятие безопасные экскурсии, встречи с инженерами или профориентационные мероприятия.", tag: "ЗНАКОМСТВО С ПРОФЕССИЕЙ", age: "Только с разрешением взрослых" },
  { title: "Личный мини-проект о городе", desc: "Выбери локальную проблему, изучи открытые данные и подготовь решение. Добавь результат в Skill Passport.", tag: "САМОСТОЯТЕЛЬНЫЙ ПРОЕКТ", age: "14+ с учётом правил школы" }
];

const careerRoutes = {
  IT: ["Выбери цифровую проблему в своём городе", "Изучи основы HTML, Python или анализа данных", "Собери маленький прототип и покажи его пользователям", "Найди школьный проект, олимпиаду или ментора"],
  business: ["Поговори с людьми о локальной потребности", "Изучи основы бизнес-модели и аудитории", "Проведи небольшой безопасный тест идеи", "Попроси обратную связь у предпринимателя или наставника"],
  engineering: ["Определи задачу, которую можно улучшить", "Изучи основы электроники, CAD или физики", "Сделай макет или цифровую модель", "Проверь идею с преподавателем или инженерным кружком"],
  design: ["Выбери локальную историю или пользовательскую проблему", "Изучи композицию, типографику и UX", "Собери портфолио из 2–3 учебных работ", "Покажи проекты сообществу и получи обратную связь"],
  science: ["Сформулируй вопрос о своём регионе", "Найди открытые данные и научные источники", "Проведи небольшое исследование с учителем", "Подготовь постер или презентацию результатов"]
};

const defaultSkills = ["Критическое мышление", "Командная работа", "Коммуникация"];
const API_URL = "https://hackaton-region-x.onrender.com";
const DEFAULT_CITY = "Семей";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let activeInterests = new Set(["IT"]);
let activeFilter = "all";
let mapInstance = null;
let mapTileLayer = null;
let mapMarkers = new Map();
let mapFallbackMode = false;
let toastTimer = null;
let chatBusy = false;
let skills = loadSkills();
let aiChatHistory = [];

const QUESTS = {
  digital: {
    title: "Digital Explorer",
    description: "Найди одну небольшую цифровую проблему в своём городе и предложи понятное решение.",
    steps: ["Опиши проблему одним предложением.", "Определи, кому она мешает и почему.", "Нарисуй 3–4 экрана или схему решения.", "Запиши, как проверить идею без сбора личных данных."]
  },
  business: {
    title: "Local Entrepreneur",
    description: "Придумай полезную идею для жителей своего города и проверь, действительно ли она нужна.",
    steps: ["Выбери конкретную аудиторию.", "Опиши её потребность.", "Придумай простую первую версию сервиса.", "Составь короткий план проверки идеи с учителем или наставником."]
  },
  engineering: {
    title: "Future Engineer",
    description: "Разработай концепцию устройства или инженерного решения для повседневной задачи.",
    steps: ["Сформулируй задачу и ограничения.", "Нарисуй схему или цифровую модель.", "Подумай, какие материалы и знания нужны.", "Покажи концепцию преподавателю и собери обратную связь."]
  }
};

function safeStorageGet(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : value;
  } catch (error) {
    console.warn("Local storage is unavailable:", error);
    return fallback;
  }
}
function safeStorageSet(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch (error) { console.warn("Could not save local data:", error); showToast("Браузер не разрешил сохранить изменения."); return false; }
}
function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 3000);
}
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function cityNames() { return Object.keys(cities).sort((a, b) => a.localeCompare(b, "ru")); }
function fillCitySelects() {
  const names = cityNames();
  const selectors = ["#regionSelect", "#mapCitySelect", "#mentorCity", "#catalogCity", "#compareCityA", "#compareCityB"];
  selectors.forEach(selector => {
    const select = $(selector);
    if (!select) return;
    const previous = select.value;
    select.innerHTML = names.map(name => `<option value="${escapeHTML(name)}">${escapeHTML(name)}</option>`).join("");
    if (names.includes(previous)) select.value = previous;
    else if (selector === "#compareCityB") select.value = "Астана";
    else select.value = DEFAULT_CITY;
  });
}
function readProfile() {
  return {
    city: $("#regionSelect").value,
    age: Number($("#ageSelect").value),
    time: Number($("#timeSelect").value),
    interests: [...activeInterests]
  };
}
function matchScore(item, profile) {
  let score = 45;
  if (profile.interests.includes(item.interest)) score += 30;
  if (profile.age >= 16 || item.age === "14+") score += 8;
  if (profile.time >= 4) score += 8;
  if (profile.city) score += 5;
  return Math.min(score, 98);
}
function renderOpportunities() {
  const profile = readProfile();
  const grid = $("#opportunityGrid");
  if (!grid) return;
     const filtered = opportunities
    .filter(item => activeFilter === "all" || item.category === activeFilter)
    .map(item => ({ ...item, score: matchScore(item, profile) }))
    .sort((a, b) => b.score - a.score);
  $("#resultCount").textContent = String(filtered.length).padStart(2, "0");
  grid.innerHTML = filtered.length ? filtered.map((item, index) => `
    <article class="opp-card" style="animation-delay:${index * 45}ms">
      <div class="opp-top"><span class="opp-category">${escapeHTML(item.category.toUpperCase())}</span><span class="opp-tag">${escapeHTML(item.type)}</span></div>
      <h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p>
      <div class="opp-meta"><span>◷ ${escapeHTML(item.time)}</span><span>◈ ${escapeHTML(item.age)}</span><span>✦ +${item.xp} XP</span></div>
      <div class="opp-bottom"><span class="match-score">${item.score}% MATCH</span><button class="outline" type="button" data-open-opportunity="${item.id}">Подробнее ↗</button></div>
    </article>`).join("") : '<div class="empty-state">Пока нет карточек в этой категории. Выбери другой фильтр.</div>';
}

function updateCityLabels(cityName) {
  const city = cities[cityName] || cities[DEFAULT_CITY];
  $("#cityName").textContent = cityName;
  $("#cityRegion").textContent = `${city.region} · Казахстан`;
  $("#cityCoords").textContent = `${city.lat.toFixed(4)}° N · ${city.lng.toFixed(4)}° E`;
  $("#mapOverlayCity").textContent = `${cityName.toUpperCase()} / KZ`;
  $("#catalogCityLabel").textContent = cityName;
  $("#open2gisLink").href = `https://2gis.kz/search/${encodeURIComponent(cityName)}`;
}

function updateMarkerStyles(selectedCity) {
  if (!window.L) return;
  mapMarkers.forEach((marker, cityName) => {
    const selected = cityName === selectedCity;
    marker.setStyle({
      radius: selected ? 10 : 6,
      color: selected ? "#075b79" : "#ffffff",
      weight: selected ? 3 : 2,
      fillColor: selected ? "#23d7d0" : "#287fa0",
      fillOpacity: selected ? 1 : 0.9
    });
    marker.unbindTooltip();
    marker.bindTooltip(cityName, {
      permanent: selected,
      direction: "top",
      offset: [0, -7],
      className: selected ? "city-map-label selected" : "city-map-label"
    });
  });
}

function updateFallbackMap(cityName) {
  const city = cities[cityName] || cities[DEFAULT_CITY];
  const mapCanvas = $("#mapCanvas");
  if (!mapCanvas) return;
  const span = 0.65;
  const bbox = [city.lng - span, city.lat - span, city.lng + span, city.lat + span].join("%2C");
  mapCanvas.innerHTML = `<iframe title="Карта ${escapeHTML(cityName)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${city.lat}%2C${city.lng}"></iframe>`;
  mapFallbackMode = true;
  $("#mapProvider").textContent = "Карта города · OpenStreetMap (резервный режим)";
}

function syncCity(cityName, options = {}) {
  if (!cities[cityName]) cityName = DEFAULT_CITY;
  ["#regionSelect", "#mapCitySelect", "#mentorCity", "#catalogCity"].forEach(selector => {
    const select = $(selector);
    if (select) select.value = cityName;
  });
  updateCityLabels(cityName);
  updateMarkerStyles(cityName);
  if (mapFallbackMode) {
    updateFallbackMap(cityName);
  } else if (mapInstance && mapMarkers.has(cityName)) {
    const marker = mapMarkers.get(cityName);
    if (options.fly !== false) mapInstance.flyTo([cities[cityName].lat, cities[cityName].lng], 10, { duration: 0.8 });
    if (options.openPopup) marker.openPopup();
  }
  if (options.render !== false) renderCatalog();
}

function switchToCartoTiles() {
  if (!mapInstance || !window.L || mapTileLayer?.__usingCarto) return;
  const previous = mapTileLayer;
  try { if (previous) mapInstance.removeLayer(previous); } catch (_) {}
  mapTileLayer = window.L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
    subdomains: "abcd", maxZoom: 19,
    attribution: '&copy; OpenStreetMap &copy; CARTO'
  });
  mapTileLayer.__usingCarto = true;
  mapTileLayer.addTo(mapInstance);
  $("#mapProvider").textContent = "Карта: CARTO · OpenStreetMap";
}

function initLeafletMap() {
  if (!window.L) return false;
  const canvas = $("#mapCanvas");
  if (!canvas) return false;
  canvas.innerHTML = "";
  mapInstance = window.L.map(canvas, { scrollWheelZoom: false, preferCanvas: true, minZoom: 4, maxZoom: 18 });
  mapTileLayer = window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, subdomains: "abc", keepBuffer: 3,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  });
  let tileErrors = 0;
  mapTileLayer.on("tileerror", () => {
    tileErrors += 1;
    if (tileErrors >= 3) switchToCartoTiles();
  });
  mapTileLayer.addTo(mapInstance);
  Object.entries(cities).forEach(([cityName, city]) => {
    const marker = window.L.circleMarker([city.lat, city.lng], {
      radius: 6, color: "#fff", weight: 2, fillColor: "#287fa0", fillOpacity: 0.9
    }).addTo(mapInstance);
    marker.bindPopup(`<strong>${escapeHTML(cityName)}</strong><br>${escapeHTML(city.region)} · Казахстан`);
    marker.bindTooltip(cityName, { direction: "top", offset: [0, -7], className: "city-map-label" });
    marker.on("click", () => {
      syncCity(cityName, { fly: false, render: true });
      marker.openPopup();
    });
    mapMarkers.set(cityName, marker);
  });
  const allPoints = Object.values(cities).map(city => [city.lat, city.lng]);
  mapInstance.fitBounds(allPoints, { padding: [28, 28], maxZoom: 5.5 });
  mapInstance.on("resize", () => mapInstance.invalidateSize());
  $("#mapProvider").textContent = "Карта: OpenStreetMap · все города отмечены";
  updateMarkerStyles($("#mapCitySelect").value || DEFAULT_CITY);
  window.setTimeout(() => mapInstance?.invalidateSize(), 250);
  return true;
}

function loadScript(src) {
  return new Promise(resolve => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => { script.remove(); resolve(false); };
    document.head.appendChild(script);
  });
}

async function initMap() {
  if (!window.L) await loadScript("https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js");
  if (window.L && initLeafletMap()) return;
  updateFallbackMap($("#mapCitySelect").value || DEFAULT_CITY);
  showToast("Интерактивные маркеры не загрузились. Открыта резервная карта.");
}

function loadSkills() {
  try {
    const saved = JSON.parse(safeStorageGet("regionXSkills", "null"));
    return Array.isArray(saved) ? saved.filter(item => item && typeof item.name === "string").map(item => ({ name: item.name, done: Boolean(item.done) })) : defaultSkills.map(name => ({ name, done: false }));
  } catch {
    return defaultSkills.map(name => ({ name, done: false }));
  }
}
function saveSkills() {
  safeStorageSet("regionXSkills", JSON.stringify(skills));
}
function renderSkills() {
  const list = $("#skillList");
  if (!list) return;
  list.innerHTML = skills.map((skill, index) => `
    <label class="skill-item"><input type="checkbox" data-skill-index="${index}" ${skill.done ? "checked" : ""}><span>${escapeHTML(skill.name)}</span></label>`).join("");
  const completed = skills.filter(skill => skill.done).length;
  $("#skillCount").textContent = completed;
  const degrees = Math.round((completed / Math.max(skills.length, 1)) * 360);
  $("#scoreRing").style.background = `conic-gradient(#b5fff5 0deg, #4bb4ce ${degrees}deg, #17496c ${degrees}deg 360deg)`;
}
function renderRoute(showMessage = false) {
  const routeKey = $("#careerSelect").value;
  const steps = careerRoutes[routeKey] || careerRoutes.IT;
  $("#routeSteps").innerHTML = steps.map((step, index) => `
    <div class="route-step"><span>${String(index + 1).padStart(2, "0")}</span><div><b>${escapeHTML(step)}</b><small>${index === 0 ? "START HERE" : index === steps.length - 1 ? "NEXT LEVEL" : "BUILD YOUR EXPERIENCE"}</small></div></div>`).join("");
  if (showMessage) showToast("Маршрут обновлён — попробуй первый шаг!");
}

function getCompletedQuests() {
  try {
    const value = JSON.parse(safeStorageGet("regionXCompletedQuests", "[]"));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
function renderQuestStates() {
  const done = getCompletedQuests();
  $$('[data-quest]').forEach(button => {
    const completed = done.includes(button.dataset.quest);
    button.classList.toggle("quest-completed", completed);
    button.innerHTML = completed ? "Выполнено ✓" : "Начать квест <span>↗</span>";
  });
}
function openQuest(key) {
  const quest = QUESTS[key];
  if (!quest) return;
  $("#questDialogTitle").textContent = quest.title;
  $("#questDialogDescription").textContent = quest.description;
  $("#questDialogSteps").innerHTML = quest.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("");
  $("#completeQuestBtn").dataset.quest = key;
  const completed = getCompletedQuests().includes(key);
  $("#completeQuestBtn").disabled = completed;
  $("#completeQuestBtn").textContent = completed ? "Уже выполнено ✓" : "Отметить квест выполненным";
  const dialog = $("#questDialog");
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function openRequest(opportunityTitle = "") {
  const dialog = $("#requestDialog");
  if (opportunityTitle) $("#requestMessage").value = `Хочу узнать больше о: ${opportunityTitle}`;
  if (typeof dialog.showModal === "function") dialog.showModal();
  else dialog.setAttribute("open", "");
}

function renderCatalog() {
  const city = $("#catalogCity").value;
  const type = $("#catalogType").value;
  const query = $("#catalogSearch").value.trim().toLowerCase();
  const data = localDirectory[city] || { universities: [], enterprises: [] };
  const items = [];

  if (type === "all" || type === "university") {
    data.universities.forEach(([name, url, desc]) => items.push({ type: "university", name, url, desc, tag: "УНИВЕРСИТЕТ" }));
  }
  if (type === "all" || type === "enterprise") {
    data.enterprises.forEach(([name, url, desc]) => items.push({ type: "enterprise", name, url, desc, tag: "ПРЕДПРИЯТИЕ" }));
  }
  if (type === "all" || type === "teen") {
    teenIdeas.forEach(item => items.push({ type: "teen", name: item.title, url: "", desc: item.desc, tag: item.tag, age: item.age }));
  }

  const filtered = items.filter(item => `${item.name} ${item.desc} ${item.tag}`.toLowerCase().includes(query));
  $("#catalogCount").textContent = filtered.length;
  $("#catalogCityLabel").textContent = city;
  $("#catalogGrid").innerHTML = filtered.length ? filtered.map(item => `
    <article class="directory-card">
      <div class="directory-card-top">
        <span class="directory-tag ${item.type}">${escapeHTML(item.tag)}</span>
        ${item.age ? `<small>${escapeHTML(item.age)}</small>` : ""}
      </div>
      <h3>${escapeHTML(item.name)}</h3>
      <p>${escapeHTML(item.desc)}</p>
      ${item.url ? `<a class="directory-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Официальный сайт ↗</a>` : `<span class="directory-link muted-link">Информационный маршрут</span>`}
    </article>`).join("") : '<div class="empty-state">По этому фильтру пока нет записей. Попробуй другую категорию.</div>';
}

function compareCities() {
  const a = $("#compareCityA").value;
  const b = $("#compareCityB").value;

  if (a === b) {
    $("#compareResults").innerHTML = '<span class="empty-state">Выбери два разных города для сравнения.</span>';
    return;
  }

  const count = city => ({
    universities: (localDirectory[city]?.universities || []).length,
    enterprises: (localDirectory[city]?.enterprises || []).length
  });

  const ca = count(a);
  const cb = count(b);

  $("#compareResults").innerHTML = `
    <div class="compare-city-result">
      <span>${escapeHTML(a)}</span>
      <strong>${ca.universities}</strong><small>университетов в каталоге</small>
      <strong>${ca.enterprises}</strong><small>предприятий в каталоге</small>
    </div>
    <div class="compare-city-result">
      <span>${escapeHTML(b)}</span>
      <strong>${cb.universities}</strong><small>университетов в каталоге</small>
      <strong>${cb.enterprises}</strong><small>предприятий в каталоге</small>
    </div>
    <p class="compare-caveat">Сравнивается только количество записей в демо-каталоге, а не качество образования или развитие города.</p>`;
}

async function apiRequest(path, body) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 90000);
  let response;

  try {
    response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, {
      method: "POST",
      mode: "cors",
      credentials: "omit",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Сервер долго не отвечает. Render мог запускаться после простоя — попробуй ещё раз через минуту.");
    }
    throw new Error("Не удалось связаться с AI-сервером. Проверь интернет и адрес backend на Render.");
  } finally {
    window.clearTimeout(timeout);
  }

  const raw = await response.text();
  let data;

  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    throw new Error(`Сервер вернул неожиданный ответ (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    const detail = typeof data.detail === "string" ? data.detail : `HTTP ${response.status}`;
    if (response.status === 503) {
      throw new Error("AI временно недоступен. Проверь GEMINI_API_KEY в настройках Render.");
    }
    throw new Error(detail);
  }

  return data;
}

function populateMentorCities() {
  const select = $("#mentorCity");
  if (!select) return;
  select.value = $("#regionSelect").value || DEFAULT_CITY;
}

async function createAIRoute() {
  const button = $("#buildRoute");
  const result = $("#mentorResult");
  if (!button || !result || button.disabled) return;

  const city = $("#mentorCity").value || DEFAULT_CITY;
  const interest = $("#mentorInterest").value;
  const about = $("#mentorAbout").value.trim();

  button.disabled = true;
  button.textContent = "Создаю маршрут…";
  result.innerHTML = '<div class="eyebrow">AI IS THINKING</div><h3>Создаю твой маршрут…</h3><p>Анализирую интересы и готовлю первые шаги.</p>';

  try {
    const data = await apiRequest("/api/route", { city, interest, about });
    const plan = Array.isArray(data.week_plan)
      ? data.week_plan
      : (typeof data.week_plan === "string" ? data.week_plan.split(/\n+/).filter(Boolean) : []);

    result.innerHTML = `
      <div class="eyebrow">YOUR PERSONAL ROUTE</div>
      <h3>${escapeHTML(data.title || "Твой маршрут развития")}</h3>
      <div class="route-block"><strong>✦ Подходящие направления</strong><p>${escapeHTML(data.directions || "Подбор направлений не получен.")}</p></div>
      <div class="route-block"><strong>◈ Навыки для развития</strong><p>${escapeHTML(data.skills || "Навыки уточни вместе с наставником.")}</p></div>
      <div class="route-block"><strong>↗ Твой первый шаг</strong><p>${escapeHTML(data.first_step || "Выбери небольшой учебный проект.")}</p></div>
      ${plan.length ? `<div class="route-block"><strong>7-дневный план</strong><ul>${plan.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul></div>` : ""}
      <button class="button button-primary" id="saveAIRoute" type="button">Сохранить маршрут +</button>`;

    $("#saveAIRoute").addEventListener("click", () => {
      safeStorageSet("regionXRoute", JSON.stringify(data));
      showToast("Маршрут сохранён в этом браузере!");
    });
  } catch (error) {
    result.innerHTML = `<div class="eyebrow">AI MENTOR</div><h3>Не удалось получить маршрут</h3><p>${escapeHTML(error.message)}</p><p>Проверь, отвечает ли backend по адресу ${escapeHTML(API_URL)}/health.</p>`;
  } finally {
    button.disabled = false;
    button.innerHTML = 'Создать мой маршрут <span>↗</span>';
  }
}

function addAIMessage(role, content) {
  const messages = $("#chatMessages");
  const row = document.createElement("div");
  row.className = `message ${role}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = content;

  row.appendChild(bubble);
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function setChatBusy(busy) {
  chatBusy = busy;
  const input = $("#chatInput");
  const sendButton = $("#chatForm button[type='submit']");

  if (input) input.disabled = busy;
  if (sendButton) sendButton.disabled = busy;

  $$(".ai-suggestion").forEach(button => {
    button.disabled = busy;
  });
}
async function sendAIMessage(rawText) {
  const text = String(rawText || "").trim();
  if (!text || chatBusy) return;

  addAIMessage("user", text);
  aiChatHistory.push({ role: "user", content: text });

  const input = $("#chatInput");
  input.value = "";
  setChatBusy(true);

  const loading = document.createElement("div");
  loading.className = "message assistant";
  loading.innerHTML = '<div class="bubble">Печатает…</div>';
  $("#chatMessages").appendChild(loading);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;

  try {
    const data = await apiRequest("/api/chat", {
      city: $("#mentorCity").value || $("#regionSelect").value || DEFAULT_CITY,
      history: aiChatHistory.slice(-12)
    });

    loading.remove();
    const answer = String(data.answer || "Не удалось сформировать ответ. Попробуй ещё раз.");
    addAIMessage("assistant", answer);
    aiChatHistory.push({ role: "assistant", content: answer });
  } catch (error) {
    loading.remove();
    aiChatHistory.pop();
    addAIMessage("assistant", `Не получилось подключиться к AI. ${error.message}`);
  } finally {
    setChatBusy(false);
    input.focus();
  }
}

function clearAIChat() {
  aiChatHistory = [];
  $("#chatMessages").innerHTML = "";
  addAIMessage("assistant", "Чат очищен. О чём поговорим?");
}

function restoreProfile() {
  try {
    const profile = JSON.parse(safeStorageGet("regionXProfile", "null"));
    if (!profile) return;

    if (cities[profile.city]) {
      syncCity(profile.city, { fly: false, render: false });
    }

    if ([14, 16, 18, 21].includes(Number(profile.age))) {
      $("#ageSelect").value = String(profile.age);
    }

    if ([2, 5, 8].includes(Number(profile.time))) {
      $("#timeSelect").value = String(profile.time);
    }

    if (Array.isArray(profile.interests) && profile.interests.length) {
      activeInterests = new Set(
        profile.interests
          .filter(item => ["IT", "business", "engineering", "design", "science", "media"].includes(item))
          .slice(0, 3)
      );

      if (!activeInterests.size) activeInterests.add("IT");

      $$('[data-interest]').forEach(button => {
        button.classList.toggle("active", activeInterests.has(button.dataset.interest));
      });
    }
  } catch (error) {
    console.warn("Profile restore skipped:", error);
  }
}

function setupEvents() {
  $("#buildRoute").addEventListener("click", createAIRoute);

  $("#chatForm").addEventListener("submit", event => {
    event.preventDefault();
    sendAIMessage($("#chatInput").value);
  });

  $("#clearChat").addEventListener("click", clearAIChat);

  $$(".ai-suggestion").forEach(button => {
    button.addEventListener("click", () => sendAIMessage(button.textContent));
  });

  $("#regionSelect").addEventListener("change", event => {
    syncCity(event.target.value);
    renderOpportunities();
    safeStorageSet("regionXProfile", JSON.stringify(readProfile()));
  });

  $("#mapCitySelect").addEventListener("change", event => {
    syncCity(event.target.value);
    renderOpportunities();
  });

  $("#catalogCity").addEventListener("change", event => {
    syncCity(event.target.value);
    renderOpportunities();
  });

  $("#mentorCity").addEventListener("change", event => {
    syncCity(event.target.value, { render: false });
  });

  $("#catalogType").addEventListener("change", renderCatalog);
  $("#catalogSearch").addEventListener("input", renderCatalog);
  $("#compareBtn").addEventListener("click", compareCities);

  $("#interestChips").addEventListener("click", event => {
    const button = event.target.closest("[data-interest]");
    if (!button) return;

    const value = button.dataset.interest;

    if (activeInterests.has(value)) {
      if (activeInterests.size === 1) {
        return showToast("Выбери хотя бы одно направление.");
      }
      activeInterests.delete(value);
    } else {
      if (activeInterests.size >= 3) {
        return showToast("Можно выбрать максимум 3 направления.");
      }
      activeInterests.add(value);
    }

    button.classList.toggle("active", activeInterests.has(value));
  });

  $("#matchBtn").addEventListener("click", () => {
    safeStorageSet("regionXProfile", JSON.stringify(readProfile()));
    renderOpportunities();
    $("#discover").scrollIntoView({ behavior: "smooth", block: "start" });
    showToast("Профиль обновлён — подборка пересчитана!");
  });

  $("#filterTabs").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    activeFilter = button.dataset.filter;
    $$(".filter-tab").forEach(tab => {
      tab.classList.toggle("active", tab === button);
    });

    renderOpportunities();
  });

  $("#opportunityGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-open-opportunity]");
    if (!button) return;

    const item = opportunities.find(opp => opp.id === Number(button.dataset.openOpportunity));
    if (item) openRequest(item.title);
  });

  $("#careerSelect").addEventListener("change", () => renderRoute(true));
  $("#simulateBtn").addEventListener("click", () => renderRoute(true));

  $("#skillList").addEventListener("change", event => {
    const checkbox = event.target.closest("[data-skill-index]");
    if (!checkbox) return;

    const index = Number(checkbox.dataset.skillIndex);
    if (!skills[index]) return;

    skills[index].done = checkbox.checked;
    saveSkills();
    renderSkills();
  });

  $("#addSkillForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#skillInput");
    const name = input.value.trim();
    if (!name) return;

    if (skills.some(skill => skill.name.toLowerCase() === name.toLowerCase())) {
      return showToast("Этот навык уже есть в списке.");
    }

    skills.push({ name, done: false });
    saveSkills();
    renderSkills();
    input.value = "";
    showToast("Навык добавлен в Skill Passport!");
  });

  $$('[data-quest]').forEach(button => {
    button.addEventListener("click", () => openQuest(button.dataset.quest));
  });

  $("#completeQuestBtn").addEventListener("click", () => {
    const key = $("#completeQuestBtn").dataset.quest;
    if (!QUESTS[key]) return;

    const completed = getCompletedQuests();
    if (!completed.includes(key)) completed.push(key);

    safeStorageSet("regionXCompletedQuests", JSON.stringify(completed));
    $("#questDialog").close();
    renderQuestStates();
    showToast("Квест отмечен как выполненный!");
  });

  $("#closeQuestDialog").addEventListener("click", () => $("#questDialog").close());

  $("#questDialog").addEventListener("click", event => {
    if (event.target === $("#questDialog")) $("#questDialog").close();
  });

  $("#openRequestBtn").addEventListener("click", () => openRequest());
  $("#closeDialog").addEventListener("click", () => $("#requestDialog").close());

  $("#requestDialog").addEventListener("click", event => {
    if (event.target === $("#requestDialog")) $("#requestDialog").close();
  });

  $("#requestForm").addEventListener("submit", event => {
    event.preventDefault();

    const request = {
      nickname: $("#contactName").value.trim(),
      type: $("#requestType").value,
      message: $("#requestMessage").value.trim(),
      createdAt: new Date().toISOString()
    };

    let existing = [];
    try {
      existing = JSON.parse(safeStorageGet("regionXRequests", "[]")) || [];
    } catch (_) {}

    existing.push(request);
    safeStorageSet("regionXRequests", JSON.stringify(existing));

    $("#requestDialog").close();
    $("#requestForm").reset();
    showToast("Демо-заявка сохранена только в этом браузере.");
  });

  $("#mobileMenu").addEventListener("click", () => {
    $(".topbar").classList.toggle("menu-open");
  });

  $$(".main-nav a").forEach(link => {
    link.addEventListener("click", () => $(".topbar").classList.remove("menu-open"));
  });

function refreshMapSize() {
  if (!mapInstance) return;

  requestAnimationFrame(() => {
    mapInstance.invalidateSize({
      animate: false,
      pan: false
    });
  });
}

window.addEventListener("resize", refreshMapSize);
window.addEventListener("orientationchange", () => {
  setTimeout(refreshMapSize, 300);
});

if ("ResizeObserver" in window) {
  const mapElement = document.querySelector(".map-frame");

  if (mapElement) {
    const mapObserver = new ResizeObserver(refreshMapSize);
    mapObserver.observe(mapElement);
  }
}
async function init() {
  fillCitySelects();
  restoreProfile();
  populateMentorCities();

  syncCity($("#regionSelect").value || DEFAULT_CITY, { fly: false, render: false });

  renderOpportunities();
  renderSkills();
  renderCatalog();
  renderRoute();
  renderQuestStates();

  $$(".reveal").forEach(element => element.classList.add("visible"));

  setupEvents();
  await initMap();

  syncCity($("#regionSelect").value || DEFAULT_CITY, { fly: false, render: false });
}

document.addEventListener("DOMContentLoaded", init);
