/* REGION X — Purple Future
   Карта работает через OpenStreetMap.
   Для переключения на 2ГИС нужен собственный API-ключ.
*/

const DGIS_API_KEY = "";

const cities = {
  "Семей": { region: "Абайская область", lat: 50.4111, lng: 80.2275 },
  "Караганда": { region: "Карагандинская область", lat: 49.8047, lng: 73.1094 },
  "Талдыкорган": { region: "Жетысуская область", lat: 45.0156, lng: 78.3739 },
  "Кокшетау": { region: "Акмолинская область", lat: 53.2833, lng: 69.3833 },
  "Туркестан": { region: "Туркестанская область", lat: 43.3017, lng: 68.2697 },
  "Усть-Каменогорск": { region: "Восточно-Казахстанская область", lat: 49.9483, lng: 82.6278 },
  "Павлодар": { region: "Павлодарская область", lat: 52.2873, lng: 76.9674 },
  "Костанай": { region: "Костанайская область", lat: 53.2144, lng: 63.6246 },
  "Актобе": { region: "Актюбинская область", lat: 50.2839, lng: 57.1670 },
  "Атырау": { region: "Атырауская область", lat: 47.0945, lng: 51.9238 },
  "Уральск": { region: "Западно-Казахстанская область", lat: 51.2278, lng: 51.3865 },
  "Кызылорда": { region: "Кызылординская область", lat: 44.8488, lng: 65.4823 },
  "Тараз": { region: "Жамбылская область", lat: 42.9000, lng: 71.3667 },
  "Петропавловск": { region: "Северо-Казахстанская область", lat: 54.8728, lng: 69.1430 }
};

const opportunities = [
  {
    id: 1,
    title: "Digital-проект для города",
    category: "IT",
    type: "LOCAL QUEST",
    description: "Предложи идею цифрового решения для одной повседневной проблемы своего города.",
    time: "2–3 часа",
    age: "14+",
    region: "all",
    interest: "IT",
    xp: 30
  },
  {
    id: 2,
    title: "Основы предпринимательства",
    category: "business",
    type: "LEARNING",
    description: "Проверь идею небольшого сервиса: аудитория, потребность и первая версия решения.",
    time: "1–2 часа",
    age: "14+",
    region: "all",
    interest: "business",
    xp: 25
  },
  {
    id: 3,
    title: "Инженерный мини-челлендж",
    category: "engineering",
    type: "PRACTICE",
    description: "Сконструируй концепт простого устройства, которое решает локальную задачу.",
    time: "3–4 часа",
    age: "14+",
    region: "all",
    interest: "engineering",
    xp: 35
  },
  {
    id: 4,
    title: "Визуальная история региона",
    category: "design",
    type: "CREATIVE TASK",
    description: "Создай постер или короткую визуальную историю о сильных сторонах своего города.",
    time: "1–2 часа",
    age: "14+",
    region: "all",
    interest: "design",
    xp: 20
  },
  {
    id: 5,
    title: "Научное наблюдение рядом",
    category: "science",
    type: "RESEARCH",
    description: "Выбери локальную тему, собери открытые данные и сформулируй проверяемый вопрос.",
    time: "2–3 часа",
    age: "14+",
    region: "all",
    interest: "science",
    xp: 25
  },
  {
    id: 6,
    title: "Медиа-репортаж: мой город",
    category: "media",
    type: "MEDIA TASK",
    description: "Подготовь короткий материал о местной инициативе или интересном месте.",
    time: "1–2 часа",
    age: "14+",
    region: "all",
    interest: "media",
    xp: 20
  },
  {
    id: 7,
    title: "Прототип полезного сервиса",
    category: "IT",
    type: "BUILD SOMETHING",
    description: "Сделай кликабельный прототип сервиса, который может быть полезен жителям.",
    time: "3–5 часов",
    age: "16+",
    region: "all",
    interest: "IT",
    xp: 40
  },
  {
    id: 8,
    title: "Идея для локального бизнеса",
    category: "business",
    type: "IDEA LAB",
    description: "Найди незакрытую потребность и подготовь короткое предложение решения.",
    time: "2 часа",
    age: "16+",
    region: "all",
    interest: "business",
    xp: 30
  }
];

const careerRoutes = {
  IT: [
    "Выбери цифровую проблему в своём городе",
    "Изучи основы HTML, Python или анализа данных",
    "Собери маленький прототип и покажи его пользователям",
    "Найди школьный проект, олимпиаду или ментора"
  ],
  business: [
    "Поговори с людьми о локальной потребности",
    "Изучи основы бизнес-модели и аудитории",
    "Проведи небольшой безопасный тест идеи",
    "Попроси обратную связь у предпринимателя или наставника"
  ],
  engineering: [
    "Определи задачу, которую можно улучшить",
    "Изучи основы электроники, CAD или физики",
    "Сделай макет или цифровую модель",
    "Проверь идею с преподавателем или инженерным кружком"
  ],
  design: [
    "Выбери локальную историю или пользовательскую проблему",
    "Изучи композицию, типографику и UX",
    "Собери портфолио из 2–3 учебных работ",
    "Покажи проекты сообществу и получи обратную связь"
  ],
  science: [
    "Сформулируй вопрос о своём регионе",
    "Найди открытые данные и научные источники",
    "Проведи небольшое исследование с учителем",
    "Подготовь постер или презентацию результатов"
  ]
};

const defaultSkills = [
  "Критическое мышление",
  "Командная работа",
  "Коммуникация"
];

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

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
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

  if (profile.interests.includes(item.interest)) {
    score += 35;
  }

  if (profile.age >= 16) {
    score += 10;
  }

  if (profile.time >= 4) {
    score += 10;
  }

  if (profile.city) {
    score += 5;
  }

  return Math.min(score, 99);
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function renderOpportunities() {
  const profile = readProfile();
  const grid = $("#opportunityGrid");

  const filtered = opportunities
    .filter(item => {
      return activeFilter === "all" || item.category === activeFilter;
    })
    .map(item => ({
      ...item,
      score: matchScore(item, profile)
    }))
    .sort((a, b) => b.score - a.score);

  $("#resultCount").textContent = String(filtered.length).padStart(2, "0");

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        Пока нет карточек в этой категории. Выбери другой фильтр.
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((item, index) => `
    <article class="opp-card" style="animation-delay:${index * 55}ms">
      <div class="opp-top">
        <span class="opp-category">${escapeHTML(item.category.toUpperCase())}</span>
        <span class="opp-tag">${escapeHTML(item.type)}</span>
      </div>

      <h3>${escapeHTML(item.title)}</h3>

      <p>${escapeHTML(item.description)}</p>

      <div class="opp-meta">
        <span>◷ ${escapeHTML(item.time)}</span>
        <span>◈ ${escapeHTML(item.age)}</span>
        <span>✦ +${item.xp} XP</span>
      </div>

      <div class="opp-bottom">
        <span class="match-score">${item.score}% MATCH</span>
        <button class="outline" data-open-opportunity="${item.id}">
          Подробнее ↗
        </button>
      </div>
    </article>
  `).join("");
}

/* CITY MAP */

function setCity(cityName) {
  const city = cities[cityName] || cities["Семей"];

  $("#cityName").textContent = cityName;
  $("#cityRegion").textContent = `${city.region} · Казахстан`;

  $("#cityCoords").textContent =
    `${city.lat.toFixed(4)}° N   ${city.lng.toFixed(4)}° E`;

  $("#mapOverlayCity").textContent = `${cityName.toUpperCase()} / KZ`;

  $("#open2gisLink").href =
    `https://2gis.kz/search/${encodeURIComponent(cityName)}`;

  if (mapInstance && mapProvider === "leaflet") {
    mapInstance.flyTo(
      [city.lat, city.lng],
      12,
      { duration: 1.15 }
    );

    if (mapMarker) {
      mapMarker.setLatLng([city.lat, city.lng]);
    } else {
      mapMarker = window.L.marker([city.lat, city.lng]).addTo(mapInstance);
    }

    mapMarker.bindPopup(
      `<strong>${escapeHTML(cityName)}</strong><br>${escapeHTML(city.region)} · Казахстан`
    );
  } else if (mapInstance && mapProvider === "2gis") {
    mapInstance.setCenter(
      [city.lng, city.lat],
      { duration: 1.1 }
    );

    if (mapMarker) {
      mapMarker.destroy();
    }

    mapMarker = new window.mapgl.Marker(
      mapInstance,
      { coordinates: [city.lng, city.lat] }
    );
  }
}

function initLeafletMap() {
  if (!window.L) {
    $("#mapProvider").textContent =
      "Карта не загрузилась. Проверь подключение к интернету.";
    return;
  }

  const initialCity =
    cities[$("#mapCitySelect").value] || cities["Семей"];

  mapInstance = window.L.map(
    "mapCanvas",
    { scrollWheelZoom: false }
  ).setView(
    [initialCity.lat, initialCity.lng],
    12
  );

  window.L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }
  ).addTo(mapInstance);

  mapMarker = window.L.marker(
    [initialCity.lat, initialCity.lng]
  ).addTo(mapInstance);

  mapMarker.bindPopup(
    `<strong>${escapeHTML($("#mapCitySelect").value)}</strong><br>${escapeHTML(initialCity.region)} · Казахстан`
  );

  mapProvider = "leaflet";

  $("#mapProvider").textContent =
    "Карта: OpenStreetMap · Leaflet";

  setCity($("#mapCitySelect").value);

  setTimeout(() => {
    if (mapInstance) {
      mapInstance.invalidateSize();
    }
  }, 180);
}

function load2GIS() {
  if (
    !DGIS_API_KEY.trim() ||
    DGIS_API_KEY.includes("ВСТАВЬ_КЛЮЧ")
  ) {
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

      mapMarker = new window.mapgl.Marker(
        mapInstance,
        { coordinates: [city.lng, city.lat] }
      );

      mapProvider = "2gis";

      $("#mapProvider").textContent =
        "Карта: 2ГИС MapGL";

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

/* SKILL PASSPORT */

function loadSkills() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("regionXSkills") || "null"
    );

    return Array.isArray(saved)
      ? saved
      : defaultSkills.map(name => ({
          name,
          done: false
        }));

  } catch {
    return defaultSkills.map(name => ({
      name,
      done: false
    }));
  }
}

let skills = loadSkills();

function saveSkills() {
  localStorage.setItem(
    "regionXSkills",
    JSON.stringify(skills)
  );
}

function renderSkills() {
  const list = $("#skillList");

  list.innerHTML = skills.map((skill, index) => `
    <label class="skill-item">
      <input
        type="checkbox"
        data-skill-index="${index}"
        ${skill.done ? "checked" : ""}
      >
      <span>${escapeHTML(skill.name)}</span>
    </label>
  `).join("");

  const completed = skills.filter(
    skill => skill.done
  ).length;

  $("#skillCount").textContent = completed;

  const degrees = Math.round(
    (completed / Math.max(skills.length, 1)) * 360
  );

  $("#scoreRing").style.background =
    `conic-gradient(#f07cda 0deg, #9b6cff ${degrees}deg, #38284d ${degrees}deg 360deg)`;
}

/* FUTURE CITY SIMULATOR */

function renderRoute() {
  const routeKey = $("#careerSelect").value;

  const steps =
    careerRoutes[routeKey] || careerRoutes.IT;

  $("#routeSteps").innerHTML = steps.map((step, index) => `
    <div class="route-step">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <div>
        <b>${escapeHTML(step)}</b>
        <small>
          ${
            index === 0
              ? "START HERE"
              : index === steps.length - 1
                ? "NEXT LEVEL"
                : "BUILD YOUR EXPERIENCE"
          }
        </small>
      </div>
    </div>
  `).join("");

  showToast("Маршрут обновлён — выбери первый шаг!");
}

/* REQUEST FORM */

function openRequest(opportunityTitle = "") {
  const dialog = $("#requestDialog");

  if (opportunityTitle) {
    $("#requestMessage").value =
      `Хочу узнать больше о: ${opportunityTitle}`;
  }

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    dialog.setAttribute("open", "");
  }
}

/* ANIMATIONS */

function initRevealAnimations() {
  const items = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => {
      item.classList.add("visible");
    });
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  items.forEach(item => observer.observe(item));
}

/* EVENT LISTENERS */

function initEvents() {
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
    setCity(event.target.value);
  });

  $("#regionSelect").addEventListener("change", event => {
    $("#mapCitySelect").value = event.target.value;
    setCity(event.target.value);
    renderOpportunities();
  });

  $("#careerSelect").addEventListener("change", renderRoute);
  $("#simulateBtn").addEventListener("click", renderRoute);

  $("#skillList").addEventListener("change", event => {
    const input = event.target.closest("[data-skill-index]");

    if (!input) return;

    skills[Number(input.dataset.skillIndex)].done =
      input.checked;

    saveSkills();
    renderSkills();
  });

  $("#addSkillForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#skillInput");
    const name = input.value.trim();

    if (!name) return;

    if (
      skills.some(skill =>
        skill.name.toLowerCase() === name.toLowerCase()
      )
    ) {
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

      const name =
        questNames[button.dataset.quest] || "Local Quest";

      localStorage.setItem("regionXLastQuest", name);

      showToast(
        `${name}: квест открыт! Запиши идею и добавь новый навык в паспорт.`
      );

      $("#passport").scrollIntoView({
        behavior: "smooth"
      });
    });
  });

  $("#openRequestBtn").addEventListener(
    "click",
    () => openRequest()
  );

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

    showToast(
      "Демо-заявка сохранена только в этом браузере."
    );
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
  }, {
    passive: true
  });
}

/* RESTORE PROFILE */

function restoreProfile() {
  try {
    const profile = JSON.parse(
      localStorage.getItem("regionXProfile") || "null"
    );

    if (!profile) return;

    if (cities[profile.city]) {
      $("#regionSelect").value = profile.city;
      $("#mapCitySelect").value = profile.city;
    }

    if ([14, 16, 18, 21].includes(profile.age)) {
      $("#ageSelect").value = String(profile.age);
    }

    if ([2, 5, 8].includes(profile.time)) {
      $("#timeSelect").value = String(profile.time);
    }

    if (
      Array.isArray(profile.interests) &&
      profile.interests.length
    ) {
      activeInterests = new Set(
        profile.interests.slice(0, 3)
      );

      $$("[data-interest]").forEach(button => {
        button.classList.toggle(
          "active",
          activeInterests.has(button.dataset.interest)
        );
      });
    }

  } catch (error) {
    console.warn("Profile restore skipped:", error);
  }
}

/* START APP */

function init() {
  restoreProfile();
  renderOpportunities();
  renderSkills();
  initEvents();
  initRevealAnimations();
  load2GIS();
}

document.addEventListener("DOMContentLoaded", init);

/* =====================================
   REGION X — 7 DAY LOCAL SPRINT
===================================== */

const localSprintCatalog = {

  IT: [
    {
      title: "Найди цифровую проблему",
      description: "Выбери одну повседневную проблему жителей своего города.",
      result: "Одна конкретная проблема"
    },
    {
      title: "Изучи проблему",
      description: "Посмотри, как её решают сейчас. Используй открытые источники.",
      result: "3 наблюдения"
    },
    {
      title: "Определи пользователя",
      description: "Опиши, кому может помочь твоё цифровое решение.",
      result: "Краткий портрет пользователя"
    },
    {
      title: "Создай первый прототип",
      description: "Нарисуй экраны или собери простую HTML-версию.",
      result: "Первая версия продукта"
    },
    {
      title: "Проверь свою идею",
      description: "Попроси двух одноклассников или знакомых оценить прототип.",
      result: "2 отзыва"
    },
    {
      title: "Улучши проект",
      description: "Исправь один недостаток на основании полученных отзывов.",
      result: "Обновлённый прототип"
    },
    {
      title: "Представь результат",
      description: "Покажи демо учителю, команде или школьному сообществу.",
      result: "Готовая презентация идеи"
    }
  ],

  business: [
    {
      title: "Найди локальную потребность",
      description: "Заметь, чего не хватает людям в твоём городе.",
      result: "Одна потребность"
    },
    {
      title: "Определи аудиторию",
      description: "Подумай, кому именно может быть полезна твоя идея.",
      result: "Описание аудитории"
    },
    {
      title: "Изучи альтернативы",
      description: "Найди два похожих решения и сравни их сильные стороны.",
      result: "Краткое сравнение"
    },
    {
      title: "Придумай сервис",
      description: "Опиши минимальную версию полезного продукта или услуги.",
      result: "Концепция сервиса"
    },
    {
      title: "Проверь идею",
      description: "Обсуди её с одноклассниками или доверенным взрослым.",
      result: "Обратная связь"
    },
    {
      title: "Сделай улучшение",
      description: "Измени одну часть идеи после обратной связи.",
      result: "Улучшенная концепция"
    },
    {
      title: "Подготовь питч",
      description: "Расскажи о проблеме, решении и пользе своей идеи.",
      result: "Презентация проекта"
    }
  ],

  engineering: [
    {
      title: "Выбери инженерную задачу",
      description: "Найди бытовую или городскую проблему, которую можно улучшить.",
      result: "Описание задачи"
    },
    {
      title: "Изучи существующие решения",
      description: "Посмотри примеры устройств, моделей и технологий.",
      result: "Список идей"
    },
    {
      title: "Нарисуй концепцию",
      description: "Сделай схему будущего решения на бумаге.",
      result: "Первый чертёж"
    },
    {
      title: "Создай цифровую модель",
      description: "Собери простой макет или 3D-концепт.",
      result: "Модель устройства"
    },
    {
      title: "Проверь понятность",
      description: "Покажи концепцию однокласснику или преподавателю.",
      result: "Комментарии"
    },
    {
      title: "Улучши конструкцию",
      description: "Исправь один недостаток в своей модели.",
      result: "Новая версия"
    },
    {
      title: "Представь разработку",
      description: "Подготовь объяснение принципа работы своей идеи.",
      result: "Инженерный мини-проект"
    }
  ],

  design: [
    {
      title: "Найди проблему пользователя",
      description: "Заметь неудобный интерфейс или непонятную информацию.",
      result: "Проблема дизайна"
    },
    {
      title: "Изучи примеры",
      description: "Найди три хороших решения и изучи их оформление.",
      result: "Референсы"
    },
    {
      title: "Создай концепцию",
      description: "Выбери настроение, цвета и структуру будущего дизайна.",
      result: "Moodboard"
    },
    {
      title: "Разработай макет",
      description: "Сделай первую версию интерфейса или постера.",
      result: "Первый дизайн"
    },
    {
      title: "Получи обратную связь",
      description: "Покажи работу двум знакомым и спроси, что непонятно.",
      result: "Комментарии"
    },
    {
      title: "Доработай проект",
      description: "Улучши читаемость, структуру или удобство.",
      result: "Обновлённый дизайн"
    },
    {
      title: "Собери мини-портфолио",
      description: "Покажи исходную идею, процесс и конечный результат.",
      result: "Одна работа в портфолио"
    }
  ],

  science: [
    {
      title: "Сформулируй вопрос",
      description: "Выбери интересную научную проблему, связанную с регионом.",
      result: "Исследовательский вопрос"
    },
    {
      title: "Найди источники",
      description: "Изучи доступные научные публикации и открытые данные.",
      result: "Три источника"
    },
    {
      title: "Сформулируй гипотезу",
      description: "Предложи объяснение, которое можно проверить.",
      result: "Гипотеза"
    },
    {
      title: "Собери данные",
      description: "Используй открытые наборы данных или доступные наблюдения.",
      result: "Небольшой набор данных"
    },
    {
      title: "Проанализируй результаты",
      description: "Сравни данные и найди закономерности.",
      result: "Основные выводы"
    },
    {
      title: "Подготовь визуализацию",
      description: "Сделай диаграмму или научный постер.",
      result: "Визуальный результат"
    },
    {
      title: "Представь исследование",
      description: "Покажи вопрос, метод и выводы преподавателю или команде.",
      result: "Мини-исследование"
    }
  ],

  media: [
    {
      title: "Найди местную историю",
      description: "Выбери интересную инициативу или событие в своём регионе.",
      result: "Тема материала"
    },
    {
      title: "Проверь информацию",
      description: "Найди открытые и надёжные источники о выбранной теме.",
      result: "Подтверждённые факты"
    },
    {
      title: "Составь сценарий",
      description: "Реши, как рассказать историю коротко и интересно.",
      result: "План материала"
    },
    {
      title: "Создай первую версию",
      description: "Подготовь текст, постер или короткий видеосценарий.",
      result: "Черновик"
    },
    {
      title: "Получи отзыв",
      description: "Попроси знакомых оценить понятность и подачу.",
      result: "Обратная связь"
    },
    {
      title: "Отредактируй материал",
      description: "Улучши структуру, точность и визуальную подачу.",
      result: "Финальная версия"
    },
    {
      title: "Покажи свою работу",
      description: "Представь материал школьному сообществу или команде.",
      result: "Готовая публикация"
    }
  ]

};

const localSprintNames = {
  IT: "IT & DIGITAL",
  business: "BUSINESS",
  engineering: "ENGINEERING",
  design: "DESIGN",
  science: "SCIENCE",
  media: "MEDIA"
};

let localSprintKey = "";
let localSprintDone = Array(7).fill(false);

function getLocalSprintKey() {
  const profile = readProfile();
  const interest = profile.interests[0] || "IT";

  return `regionXSprint:v1:${profile.city}:${interest}`;
}

function loadLocalSprintProgress() {
  const newKey = getLocalSprintKey();

  if (newKey === localSprintKey) {
    return;
  }

  localSprintKey = newKey;

  try {
    const saved = JSON.parse(
      localStorage.getItem(localSprintKey) || "null"
    );

    if (Array.isArray(saved) && saved.length === 7) {
      localSprintDone = saved.map(Boolean);
    } else {
      localSprintDone = Array(7).fill(false);
    }

  } catch {
    localSprintDone = Array(7).fill(false);
  }
}

function saveLocalSprintProgress() {
  try {
    localStorage.setItem(
      localSprintKey,
      JSON.stringify(localSprintDone)
    );
  } catch {
    showToast("Не удалось сохранить прогресс в браузере.");
  }
}

function renderLocalSprint() {
  const profile = readProfile();
  const city = profile.city;
  const interest = profile.interests[0] || "IT";

  const tasks = localSprintCatalog[interest] ||
    localSprintCatalog.IT;

  loadLocalSprintProgress();

  $("#sprintCityLabel").textContent = city;
  $("#sprintInterestLabel").textContent =
    localSprintNames[interest] || "IT & DIGITAL";

  const completed = localSprintDone.filter(Boolean).length;
  const percent = Math.round((completed / 7) * 100);

  $("#sprintProgressText").textContent = `${completed} / 7`;
  $("#sprintPercent").textContent = `${percent}%`;
  $("#sprintProgressFill").style.width = `${percent}%`;

  $("#sprintProgressTrack").setAttribute(
    "aria-valuenow",
    String(completed)
  );

  $("#sprintTasks").innerHTML = tasks.map((task, index) => `
    <button
      type="button"
      class="sprint-task ${localSprintDone[index] ? "is-done" : ""}"
      data-sprint-index="${index}"
      aria-pressed="${localSprintDone[index]}"
    >
      <span class="sprint-day">${String(index + 1).padStart(2, "0")}</span>

      <span class="sprint-task-copy">
        <strong>${escapeHTML(task.title)}</strong>
        <small>${escapeHTML(task.description)}</small>
        <small class="sprint-output">
          RESULT: ${escapeHTML(task.result)}
        </small>
      </span>

      <span class="sprint-check">✓</span>
    </button>
  `).join("");

  if (completed === 7) {
    $("#sprintPercent").textContent = "100%";
  }
}

function initLocalSprint() {
  if (!$("#sprintTasks")) {
    return;
  }

  renderLocalSprint();

  $("#sprintTasks").addEventListener("click", event => {
    const button = event.target.closest("[data-sprint-index]");

    if (!button) return;

    const index = Number(button.dataset.sprintIndex);

    if (!Number.isInteger(index) || index < 0 || index >= 7) {
      return;
    }

    localSprintDone[index] = !localSprintDone[index];

    saveLocalSprintProgress();
    renderLocalSprint();

    if (localSprintDone.every(Boolean)) {
      showToast("Все 7 шагов пройдены! Отличная работа!");
    } else {
      showToast(
        localSprintDone[index]
          ? "Шаг выполнен. Прогресс сохранён!"
          : "Шаг возвращён в план."
      );
    }
  });

  $("#sprintReset").addEventListener("click", () => {
    localSprintDone = Array(7).fill(false);

    saveLocalSprintProgress();
    renderLocalSprint();

    showToast("Маршрут начат заново.");
  });

  $("#sprintStart").addEventListener("click", () => {
    $("#sprintTasks").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    const firstUnfinished = $(
      "#sprintTasks [data-sprint-index]:not(.is-done)"
    );

    if (firstUnfinished) {
      firstUnfinished.focus({
        preventScroll: true
      });
    }
  });

  // Персонализация при смене города.
  $("#regionSelect").addEventListener(
    "change",
    renderLocalSprint
  );

  $("#mapCitySelect").addEventListener(
    "change",
    renderLocalSprint
  );

  // Персонализация после смены интересов.
  $("#interestChips").addEventListener(
    "click",
    renderLocalSprint
  );

  $("#matchBtn").addEventListener(
    "click",
    renderLocalSprint
  );
}

document.addEventListener(
  "DOMContentLoaded",
  initLocalSprint
);
