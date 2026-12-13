const API_URL = "https://hackaton-region-x.onrender.com";

/* REGION X
   Map default: Leaflet + OpenStreetMap.
   Optional 2GIS: add your MapGL API key below.
*/
const DGIS_API_KEY = "";

const cities = {
  "Кокшетау": { region: "Акмолинская область", lat: 53.2833, lng: 69.3833 },
  "Актобе": { region: "Актюбинская область", lat: 50.2839, lng: 57.1670 },
  "Конаев": { region: "Алматинская область", lat: 43.8833, lng: 77.0833 },
  "Атырау": { region: "Атырауская область", lat: 47.0945, lng: 51.9238 },
  "Усть-Каменогорск": { region: "Восточно-Казахстанская область", lat: 49.9483, lng: 82.6278 },
  "Семей": { region: "Абайская область", lat: 50.4111, lng: 80.2275 },
  "Талдыкорган": { region: "Жетысуская область", lat: 45.0156, lng: 78.3739 },
  "Уральск": { region: "Западно-Казахстанская область", lat: 51.2278, lng: 51.3865 },
  "Тараз": { region: "Жамбылская область", lat: 42.9000, lng: 71.3667 },
  "Караганда": { region: "Карагандинская область", lat: 49.8047, lng: 73.1094 },
  "Костанай": { region: "Костанайская область", lat: 53.2144, lng: 63.6246 },
  "Кызылорда": { region: "Кызылординская область", lat: 44.8488, lng: 65.4823 },
  "Актау": { region: "Мангистауская область", lat: 43.6532, lng: 51.1975 },
  "Павлодар": { region: "Павлодарская область", lat: 52.2873, lng: 76.9674 },
  "Петропавловск": { region: "Северо-Казахстанская область", lat: 54.8728, lng: 69.1430 },
  "Туркестан": { region: "Туркестанская область", lat: 43.3017, lng: 68.2697 },
  "Жезказган": { region: "Ұлытау облысы", lat: 47.7833, lng: 67.7667 }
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
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let activeInterests = new Set(["IT"]);
let activeFilter = "all";
let mapInstance = null;
let mapMarker = null;
let mapProvider = "leaflet";
let toastTimer = null;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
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
  let score = 40;
  if (profile.interests.includes(item.interest)) score += 35;
  if (profile.age >= 16) score += 10;
  if (profile.time >= 4) score += 10;
  if (profile.city) score += 5;
  return Math.min(score, 99);
}

function renderOpportunities() {
  const profile = readProfile();
  const grid = $("#opportunityGrid");
  const filtered = opportunities
    .filter(item => activeFilter === "all" || item.category === activeFilter)
    .map(item => ({ ...item, score: matchScore(item, profile) }))
    .sort((a, b) => b.score - a.score);

  $("#resultCount").textContent = String(filtered.length).padStart(2, "0");
  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state">Пока нет карточек в этой категории. Выбери другой фильтр.</div>';
    return;
  }

  grid.innerHTML = filtered.map((item, index) => `
    <article class="opp-card" style="animation-delay:${index * 55}ms">
      <div class="opp-top"><span class="opp-category">${escapeHTML(item.category.toUpperCase())}</span><span class="opp-tag">${escapeHTML(item.type)}</span></div>
      <h3>${escapeHTML(item.title)}</h3>
      <p>${escapeHTML(item.description)}</p>
      <div class="opp-meta"><span>◷ ${escapeHTML(item.time)}</span><span>◈ ${escapeHTML(item.age)}</span><span>✦ +${item.xp} XP</span></div>
      <div class="opp-bottom"><span class="match-score">${item.score}% MATCH</span><button class="outline" data-open-opportunity="${item.id}">Подробнее ↗</button></div>
    </article>`).join("");
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function setCity(cityName) {
  const city = cities[cityName] || cities["Семей"];
  $("#cityName").textContent = cityName;
  $("#cityRegion").textContent = `${city.region} · Казахстан`;
  $("#cityCoords").textContent = `${city.lat.toFixed(4)}° N   ${city.lng.toFixed(4)}° E`;
  $("#mapOverlayCity").textContent = `${cityName.toUpperCase()} / KZ`;
  $("#open2gisLink").href = `https://2gis.kz/search/${encodeURIComponent(cityName)}`;
  if (mapInstance && mapProvider === "leaflet") {
    mapInstance.flyTo([city.lat, city.lng], 12, { duration: 1.15 });
    if (mapMarker) mapMarker.setLatLng([city.lat, city.lng]);
    else mapMarker = window.L.marker([city.lat, city.lng]).addTo(mapInstance);
    mapMarker.bindPopup(`<strong>${escapeHTML(cityName)}</strong><br>${escapeHTML(city.region)} · Казахстан`);
  } else if (mapInstance && mapProvider === "2gis") {
    mapInstance.setCenter([city.lng, city.lat], { duration: 1.1 });
    if (mapMarker) mapMarker.destroy();
    mapMarker = new window.mapgl.Marker(mapInstance, { coordinates: [city.lng, city.lat] });
  }
}

function initLeafletMap() {
  if (!window.L) {
    $("#mapProvider").textContent = "Карта не загрузилась. Проверь подключение к интернету.";
    return;
  }
  const initialCity = cities[$("#mapCitySelect").value] || cities["Семей"];
  mapInstance = window.L.map("mapCanvas", { scrollWheelZoom: false }).setView([initialCity.lat, initialCity.lng], 12);
  window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
  }).addTo(mapInstance);
  mapMarker = window.L.marker([initialCity.lat, initialCity.lng]).addTo(mapInstance);
  mapMarker.bindPopup(`<strong>${escapeHTML($("#mapCitySelect").value)}</strong><br>${escapeHTML(initialCity.region)} · Казахстан`);
  mapProvider = "leaflet";
  $("#mapProvider").textContent = "Карта: OpenStreetMap · Leaflet";
  setCity($("#mapCitySelect").value);
  setTimeout(() => mapInstance && mapInstance.invalidateSize(), 180);
}

function load2GIS() {
  if (!DGIS_API_KEY.trim() || DGIS_API_KEY.includes("ВСТАВЬ_КЛЮЧ")) {
    initLeafletMap();
    return;
  }
  const script = document.createElement("script");
  script.src = "https://mapgl.2gis.com/api/js/v1";
  script.async = true;
  script.onload = () => {
    try {
      const cityName = $("#mapCitySelect").value;
      const city = cities[cityName] || cities["Семей"];
      mapInstance = new window.mapgl.Map("mapCanvas", {
        key: DGIS_API_KEY.trim(),
        center: [city.lng, city.lat],
        zoom: 12
      });
      mapMarker = new window.mapgl.Marker(mapInstance, { coordinates: [city.lng, city.lat] });
      mapProvider = "2gis";
      $("#mapProvider").textContent = "Карта: 2ГИС MapGL";
      setCity(cityName);
    } catch (error) {
      console.error("2GIS initialization error:", error);
      $("#mapCanvas").innerHTML = "";
      initLeafletMap();
      showToast("2ГИС не загрузился — включена резервная карта.");
    }
  };
  script.onerror = () => {
    initLeafletMap();
    showToast("Не удалось загрузить 2ГИС — включена резервная карта.");
  };
  document.head.appendChild(script);
}
function loadSkills() {
  try {
    const saved = JSON.parse(localStorage.getItem("regionXSkills") || "null");
    return Array.isArray(saved)
      ? saved
      : defaultSkills.map(name => ({ name, done: false }));
  } catch {
    return defaultSkills.map(name => ({ name, done: false }));
  }
}

let skills = loadSkills();

function saveSkills() {
  localStorage.setItem("regionXSkills", JSON.stringify(skills));
}

function renderSkills() {
  const list = $("#skillList");

  list.innerHTML = skills.map((skill, index) => `
    <label class="skill-item">
      <input type="checkbox" data-skill-index="${index}" ${skill.done ? "checked" : ""}>
      <span>${escapeHTML(skill.name)}</span>
    </label>
  `).join("");

  const completed = skills.filter(skill => skill.done).length;
  $("#skillCount").textContent = completed;

  const degrees = Math.round(
    (completed / Math.max(skills.length, 1)) * 360
  );

  $("#scoreRing").style.background =
    `conic-gradient(#b5fff5 0deg, #4bb4ce ${degrees}deg, #17496c ${degrees}deg 360deg)`;
}

function renderRoute() {
  const routeKey = $("#careerSelect").value;
  const steps = careerRoutes[routeKey] || careerRoutes.IT;

  $("#routeSteps").innerHTML = steps.map((step, index) => `
    <div class="route-step">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <div>
        <b>${escapeHTML(step)}</b>
        <small>${index === 0 ? "START HERE" : index === steps.length - 1 ? "NEXT LEVEL" : "BUILD YOUR EXPERIENCE"}</small>
      </div>
    </div>
  `).join("");

  showToast("Маршрут обновлён — выбери первый шаг!");
}

function openRequest(opportunityTitle = "") {
  const dialog = $("#requestDialog");

  if (opportunityTitle) {
    $("#requestMessage").value = `Хочу узнать больше о: ${opportunityTitle}`;
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

function initRevealAnimations() {
  const items = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(item => observer.observe(item));
}

function renderCatalog() {
  const city = $("#catalogCity").value;
  const type = $("#catalogType").value;
  const query = $("#catalogSearch").value.trim().toLowerCase();

  const data = localDirectory[city] || {
    universities: [],
    enterprises: []
  };

  const items = [];

  if (type === "all" || type === "university") {
    data.universities.forEach(([name, url, desc]) => {
      items.push({
        type: "university",
        name,
        url,
        desc,
        tag: "УНИВЕРСИТЕТ"
      });
    });
  }

  if (type === "all" || type === "enterprise") {
    data.enterprises.forEach(([name, url, desc]) => {
      items.push({
        type: "enterprise",
        name,
        url,
        desc,
        tag: "ПРЕДПРИЯТИЕ"
      });
    });
  }

  if (type === "all" || type === "teen") {
    teenIdeas.forEach(item => {
      items.push({
        type: "teen",
        name: item.title,
        url: "",
        desc: item.desc,
        tag: item.tag,
        age: item.age
      });
    });
  }

  const filtered = items.filter(item =>
    `${item.name} ${item.desc} ${item.tag}`.toLowerCase().includes(query)
  );

  $("#catalogCount").textContent = filtered.length;
  $("#catalogCityLabel").textContent = city;

  $("#catalogGrid").innerHTML = filtered.length
    ? filtered.map(item => `
      <article class="directory-card">
        <div class="directory-card-top">
          <span class="directory-tag ${item.type}">
            ${escapeHTML(item.tag)}
          </span>
          ${item.age ? `<small>${escapeHTML(item.age)}</small>` : ""}
        </div>
        <h3>${escapeHTML(item.name)}</h3>
        <p>${escapeHTML(item.desc)}</p>
        ${
          item.url
            ? `<a class="directory-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Официальный сайт ↗</a>`
            : `<span class="directory-link muted-link">Информационный маршрут</span>`
        }
      </article>
    `).join("")
    : '<div class="empty-state">По этому фильтру пока нет записей. Попробуй другую категорию.</div>';
}

function compareCities() {
  const a = $("#compareCityA").value;
  const b = $("#compareCityB").value;

  const count = city => ({
    universities: (localDirectory[city]?.universities || []).length,
    enterprises: (localDirectory[city]?.enterprises || []).length
  });

  const ca = count(a);
  const cb = count(b);

  $("#compareResults").innerHTML = `
    <div class="compare-city-result">
      <span>${escapeHTML(a)}</span>
      <strong>${ca.universities}</strong>
      <small>университетов в каталоге</small>
      <strong>${ca.enterprises}</strong>
      <small>предприятий в каталоге</small>
    </div>

    <div class="compare-city-result">
      <span>${escapeHTML(b)}</span>
      <strong>${cb.universities}</strong>
      <small>университетов в каталоге</small>
      <strong>${cb.enterprises}</strong>
      <small>предприятий в каталоге</small>
    </div>

    <p class="compare-caveat">
      Количество записей в нашем каталоге не является показателем качества образования,
      доступности работы или уровня развития города.
    </p>
  `;
}

/* AI MENTOR + CHAT — Render backend and Gemini */

async function apiRequest(path, body) {
  const url = API_URL.replace(/\/$/, "") + path;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error(`Сервер вернул некорректный ответ (HTTP ${response.status}).`);
  }

  if (!response.ok) {
    throw new Error(data.detail || `Ошибка сервера: ${response.status}.`);
  }

  return data;
}

function populateMentorCities() {
  const select = $("#mentorCity");
  if (!select) return;

  const names = Object.keys(cities);

  select.innerHTML = names.map(name => `
    <option value="${escapeHTML(name)}">${escapeHTML(name)}</option>
  `).join("");

  const profileCity = $("#regionSelect")?.value;

  select.value = names.includes(profileCity)
    ? profileCity
    : (names.includes("Семей") ? "Семей" : names[0]);
}

async function createAIRoute() {
  const button = $("#buildRoute");
  const result = $("#mentorResult");

  if (!button || !result) return;

  const city = $("#mentorCity").value;
  const interest = $("#mentorInterest").value;
  const about = $("#mentorAbout").value.trim();

  if (!about) {
    showToast("Добавь пару слов о своих интересах.");
    $("#mentorAbout").focus();
    return;
  }

  button.disabled = true;
  button.innerHTML = "Создаю маршрут...";

  result.innerHTML = `
    <div class="eyebrow">AI IS THINKING</div>
    <h3>Создаю твой маршрут...</h3>
    <p>Анализирую интересы и подбираю первые шаги.</p>
  `;

  try {
    const data = await apiRequest("/api/route", {
      city,
      interest,
      about
    });

    const weekPlan = Array.isArray(data.week_plan)
      ? data.week_plan
      : [];

    result.innerHTML = `
      <div class="eyebrow">YOUR PERSONAL ROUTE</div>
      <h3>${escapeHTML(data.title || "Твой маршрут развития")}</h3>

      <div class="route-block">
        <strong>✦ Подходящие направления</strong>
        <p>${escapeHTML(data.directions || "")}</p>
      </div>

      <div class="route-block">
        <strong>◈ Навыки для развития</strong>
        <p>${escapeHTML(data.skills || "")}</p>
      </div>

      <div class="route-block">
        <strong>↗ Твой первый шаг</strong>
        <p>${escapeHTML(data.first_step || "")}</p>
      </div>

      <div class="route-block">
        <strong>7-дневный план</strong>
        <ul>
          ${weekPlan.map(item => `<li>${escapeHTML(item)}</li>`).join("")}
        </ul>
      </div>

      <button class="button button-primary" id="saveAIRoute" type="button">
        Сохранить маршрут +
      </button>
    `;

    $("#saveAIRoute").addEventListener("click", () => {
      localStorage.setItem("regionXRoute", JSON.stringify(data));
      showToast("Маршрут сохранён в этом браузере!");
    });

  } catch (error) {
    result.innerHTML = `
      <div class="eyebrow">AI MENTOR</div>
      <h3>Не удалось получить маршрут</h3>
      <p>${escapeHTML(error.message)}</p>
      <p>Проверь подключение к серверу и попробуй ещё раз.</p>
    `;
  } finally {
    button.disabled = false;
    button.innerHTML = "Создать мой маршрут <span>↗</span>";
  }
}

let aiChatHistory = [];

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

async function sendAIMessage(rawText) {
  const text = String(rawText || "").trim();
  if (!text) return;

  const input = $("#chatInput");
  const sendButton = $("#chatForm button[type='submit']");

  addAIMessage("user", text);
  aiChatHistory.push({ role: "user", content: text });

  input.value = "";
  input.disabled = true;

  if (sendButton) sendButton.disabled = true;

  const loading = document.createElement("div");
  loading.className = "message assistant";

  const loadingBubble = document.createElement("div");
  loadingBubble.className = "bubble";
  loadingBubble.textContent = "Печатает...";

  loading.appendChild(loadingBubble);
  $("#chatMessages").appendChild(loading);
  $("#chatMessages").scrollTop = $("#chatMessages").scrollHeight;

  try {
    const data = await apiRequest("/api/chat", {
      city: $("#mentorCity").value || $("#regionSelect").value,
      history: aiChatHistory.slice(-12)
    });
    loading.remove();

    const answer = data.answer || "Попробуй задать вопрос по-другому.";

    addAIMessage("assistant", answer);
    aiChatHistory.push({
      role: "assistant",
      content: answer
    });

  } catch (error) {
    loading.remove();

    addAIMessage(
      "assistant",
      `Не получилось подключиться к AI. ${error.message}`
    );

  } finally {
    input.disabled = false;

    if (sendButton) {
      sendButton.disabled = false;
    }

    input.focus();
  }
}

function clearAIChat() {
  aiChatHistory = [];
  $("#chatMessages").innerHTML = "";

  addAIMessage(
    "assistant",
    "Чат очищен. О чём поговорим?"
  );
}

function initEvents() {
  $("#buildRoute").addEventListener("click", createAIRoute);

  $("#chatForm").addEventListener("submit", event => {
    event.preventDefault();
    sendAIMessage($("#chatInput").value);
  });

  $("#clearChat").addEventListener("click", clearAIChat);

  $$(".ai-suggestion").forEach(button => {
    button.addEventListener("click", () => {
      sendAIMessage(button.textContent);
    });
  });

  ["#catalogCity", "#catalogType"].forEach(selector => {
    $(selector).addEventListener("change", renderCatalog);
  });

  $("#catalogSearch").addEventListener("input", renderCatalog);
  $("#compareBtn").addEventListener("click", compareCities);

  $("#catalogCity").addEventListener("change", event => {
    $("#regionSelect").value = event.target.value;
    $("#mapCitySelect").value = event.target.value;

    setCity(event.target.value);
  });

  $("#interestChips").addEventListener("click", event => {
    const button = event.target.closest("[data-interest]");
    if (!button) return;

    const value = button.dataset.interest;

    if (activeInterests.has(value)) {
      if (activeInterests.size === 1) {
        return showToast("Выбери хотя бы одно направление.");
      }

      activeInterests.delete(value);
      button.classList.remove("active");

    } else {
      if (activeInterests.size >= 3) {
        return showToast("Можно выбрать максимум 3 направления.");
      }

      activeInterests.add(value);
      button.classList.add("active");
    }
  });

  $("#matchBtn").addEventListener("click", () => {
    localStorage.setItem(
      "regionXProfile",
      JSON.stringify(readProfile())
    );

    renderOpportunities();

    $("#discover").scrollIntoView({
      behavior: "smooth"
    });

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

    const item = opportunities.find(
      opp => opp.id === Number(button.dataset.openOpportunity)
    );

    if (item) {
      openRequest(item.title);
    }
  });

  $("#mapCitySelect").addEventListener("change", event => {
    $("#regionSelect").value = event.target.value;
    $("#catalogCity").value = event.target.value;

    setCity(event.target.value);
    $("#mentorCity").value = event.target.value;

    renderCatalog();
  });

  $("#regionSelect").addEventListener("change", event => {
    $("#mapCitySelect").value = event.target.value;
    $("#catalogCity").value = event.target.value;

    setCity(event.target.value);
    $("#mentorCity").value = event.target.value;

    renderCatalog();
    renderOpportunities();
  });

  $("#careerSelect").addEventListener("change", renderRoute);
  $("#simulateBtn").addEventListener("click", renderRoute);

  $("#skillList").addEventListener("change", event => {
    const input = event.target.closest("[data-skill-index]");
    if (!input) return;

    skills[Number(input.dataset.skillIndex)].done = input.checked;

    saveSkills();
    renderSkills();
  });

  $("#addSkillForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#skillInput");
    const name = input.value.trim();

    if (!name) return;

    if (skills.some(skill =>
      skill.name.toLowerCase() === name.toLowerCase()
    )) {
      return showToast("Этот навык уже есть в списке.");
    }

    skills.push({
      name,
      done: false
    });

    saveSkills();
    renderSkills();

    input.value = "";

    showToast("Навык добавлен в Skill Passport!");
  });

  $$("[data-quest]").forEach(button => {
    button.addEventListener("click", () => {
      const questNames = {
        digital: "Digital Explorer",
        business: "Local Entrepreneur",
        engineering: "Future Engineer"
      };

      const name = questNames[button.dataset.quest] || "Local Quest";

      localStorage.setItem("regionXLastQuest", name);

      showToast(
        `${name}: квест открыт! Запиши идею и добавь новый навык в паспорт.`
      );

      $("#passport").scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  $("#openRequestBtn").addEventListener("click", () => openRequest());

  $("#closeDialog").addEventListener("click", () => {
    $("#requestDialog").close();
  });

  $("#requestDialog").addEventListener("click", event => {
    if (event.target === $("#requestDialog")) {
      $("#requestDialog").close();
    }
  });

  $("#requestForm").addEventListener("submit", event => {
    event.preventDefault();

    const request = {
      nickname: $("#contactName").value.trim(),
      type: $("#requestType").value,
      message: $("#requestMessage").value.trim(),
      createdAt: new Date().toISOString()
    };

    const existing = JSON.parse(
      localStorage.getItem("regionXRequests") || "[]"
    );

    existing.push(request);

    localStorage.setItem(
      "regionXRequests",
      JSON.stringify(existing)
    );

    $("#requestDialog").close();
    $("#requestForm").reset();

    showToast("Демо-заявка сохранена только в этом браузере.");
  });

  $("#mobileMenu").addEventListener("click", () => {
    $(".topbar").classList.toggle("menu-open");
  });

  $$(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      $(".topbar").classList.remove("menu-open");
    });
  });

  document.addEventListener("mousemove", event => {
    const glow = $("#cursorGlow");

    if (glow && window.innerWidth > 680) {
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    }
  }, { passive: true });
}

function restoreProfile() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("regionXProfile") || "null"
    );

    if (!profile) return;

    if (cities[profile.city]) {
      $("#regionSelect").value = profile.city;
      $("#mapCitySelect").value = profile.city;
      $("#catalogCity").
