/* =========================================
   REGION X — COMPLETE APPLICATION
   Purple Future Edition
========================================= */


/* =========================================
   CITY DATABASE
========================================= */

const cities = {
  "Семей": {
    region: "Абайская область",
    lat: 50.4111,
    lng: 80.2275
  },

  "Караганда": {
    region: "Карагандинская область",
    lat: 49.8047,
    lng: 73.1094
  },

  "Талдыкорган": {
    region: "Жетысуская область",
    lat: 45.0156,
    lng: 78.3739
  },

  "Кокшетау": {
    region: "Акмолинская область",
    lat: 53.2833,
    lng: 69.3833
  },

  "Туркестан": {
    region: "Туркестанская область",
    lat: 43.3017,
    lng: 68.2697
  },

  "Усть-Каменогорск": {
    region: "Восточно-Казахстанская область",
    lat: 49.9483,
    lng: 82.6278
  },

  "Павлодар": {
    region: "Павлодарская область",
    lat: 52.2873,
    lng: 76.9674
  },

  "Костанай": {
    region: "Костанайская область",
    lat: 53.2144,
    lng: 63.6246
  },

  "Актобе": {
    region: "Актюбинская область",
    lat: 50.2839,
    lng: 57.1670
  },

  "Атырау": {
    region: "Атырауская область",
    lat: 47.0945,
    lng: 51.9238
  },

  "Уральск": {
    region: "Западно-Казахстанская область",
    lat: 51.2278,
    lng: 51.3865
  },

  "Кызылорда": {
    region: "Кызылординская область",
    lat: 44.8488,
    lng: 65.4823
  },

  "Тараз": {
    region: "Жамбылская область",
    lat: 42.9000,
    lng: 71.3667
  },

  "Петропавловск": {
    region: "Северо-Казахстанская область",
    lat: 54.8728,
    lng: 69.1430
  }
};


/* =========================================
   OPPORTUNITY DATABASE
========================================= */

const opportunities = [
  {
    id: 1,
    title: "Digital-проект для города",
    category: "IT",
    type: "LOCAL QUEST",
    description: "Предложи идею цифрового решения для одной повседневной проблемы своего города.",
    time: "2–3 часа",
    age: "14+",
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
    interest: "design",
    xp: 20
  },

  {
    id: 5,
    title: "Научное наблюдение рядом",
    category: "science",
    type: "RESEARCH",
    description: "Выбери локальную тему, изучи открытые данные и сформулируй исследовательский вопрос.",
    time: "2–3 часа",
    age: "14+",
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
    interest: "business",
    xp: 30
  }
];


/* =========================================
   FIRST ACTION DATABASE
========================================= */

const quickMissions = {
  IT: {
    title: "Найди цифровую проблему",

    description:
      "Подумай, какая повседневная проблема в твоём городе могла бы решаться с помощью сайта, приложения или цифрового инструмента.",

    output:
      "Название проблемы + идея цифрового решения."
  },

  business: {
    title: "Найди идею для локального сервиса",

    description:
      "Вспомни неудобство, с которым сталкиваются жители твоего города. Придумай небольшую услугу, которая могла бы помочь.",

    output:
      "Одна потребность + идея полезного сервиса."
  },

  engineering: {
    title: "Придумай полезное устройство",

    description:
      "Выбери бытовую или городскую проблему и нарисуй концепцию устройства, которое могло бы её решить.",

    output:
      "Схема идеи и описание её функции."
  },

  design: {
    title: "Улучши что-нибудь вокруг себя",

    description:
      "Выбери неудобную страницу, объявление или интерфейс и придумай, как сделать его понятнее.",

    output:
      "Эскиз или первый макет улучшенного дизайна."
  },

  science: {
    title: "Задай исследовательский вопрос",

    description:
      "Выбери научную тему, связанную с регионом, и найди три надёжных открытых источника.",

    output:
      "Один исследовательский вопрос + три источника."
  },

  media: {
    title: "Расскажи историю своего города",

    description:
      "Выбери интересную локальную инициативу и подготовь план короткого информационного материала.",

    output:
      "Заголовок + план из трёх основных пунктов."
  }
};


const interestNames = {
  IT: "IT & DIGITAL",
  business: "BUSINESS",
  engineering: "ENGINEERING",
  design: "DESIGN",
  science: "SCIENCE",
  media: "MEDIA"
};


/* =========================================
   7 DAY SPRINT DATABASE
========================================= */

const sprintCatalog = {

  IT: [
    {
      title: "Найди цифровую проблему",
      description: "Выбери одну повседневную проблему жителей своего города.",
      result: "Одна конкретная проблема"
    },
    {
      title: "Изучи проблему",
      description: "Посмотри, как её решают сейчас. Используй открытые источники.",
      result: "Три наблюдения"
    },
    {
      title: "Определи пользователя",
      description: "Опиши, кому может помочь твоё цифровое решение.",
      result: "Портрет пользователя"
    },
    {
      title: "Создай первый прототип",
      description: "Нарисуй экраны или собери простую HTML-версию.",
      result: "Первая версия продукта"
    },
    {
      title: "Проверь свою идею",
      description: "Попроси двух знакомых оценить прототип.",
      result: "Два отзыва"
    },
    {
      title: "Улучши проект",
      description: "Исправь один недостаток на основании отзывов.",
      result: "Обновлённый прототип"
    },
    {
      title: "Представь результат",
      description: "Покажи демо учителю, команде или школьному сообществу.",
      result: "Презентация идеи"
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
      description: "Подумай, кому будет полезна твоя идея.",
      result: "Описание аудитории"
    },
    {
      title: "Изучи альтернативы",
      description: "Найди два похожих решения и сравни их.",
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
      description: "Выбери настроение, цвета и структуру дизайна.",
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
      description: "Изучи научные публикации и открытые данные.",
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
      description: "Найди открытые и надёжные источники.",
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
      description: "Улучши структуру и визуальную подачу.",
      result: "Финальная версия"
    },
    {
      title: "Покажи свою работу",
      description: "Представь материал школьному сообществу или команде.",
      result: "Готовая публикация"
    }
  ]

};


/* =========================================
   APP STATE
========================================= */

const $ = (selector, root = document) =>
  root.querySelector(selector);

const $$ = (selector, root = document) =>
  [...root.querySelectorAll(selector)];

let activeInterests = new Set(["IT"]);
let activeFilter = "all";

let mapInstance = null;
let mapMarker = null;

let sprintKey = "";
let sprintDone = Array(7).fill(false);

let toastTimer = null;


/* =========================================
   STORAGE HELPERS
========================================= */

function readStorage(key, fallback = null) {
  try {
    const value = localStorage.getItem(key);

    return value === null
      ? fallback
      : JSON.parse(value);

  } catch (error) {
    console.warn("Storage read error:", error);
    return fallback;
  }
}


function writeStorage(key, value) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

    return true;

  } catch (error) {
    console.warn("Storage write error:", error);

    showToast(
      "Браузер не смог сохранить данные."
    );

    return false;
  }
}


/* =========================================
   TOAST NOTIFICATIONS
========================================= */

function showToast(message) {
  const toast = $("#toast");

  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  window.clearTimeout(toastTimer);

  toastTimer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}


/* =========================================
   CITY SELECT OPTIONS
========================================= */

function populateCitySelects() {
  const names = Object.keys(cities);

  const selects = [
    $("#quickCity"),
    $("#regionSelect"),
    $("#mapCitySelect")
  ];

  selects.forEach(select => {
    if (!select) return;

    const current = select.value;

    select.innerHTML = names.map(name => `
      <option value="${escapeHTML(name)}">
        ${escapeHTML(name)}
      </option>
    `).join("");

    if (cities[current]) {
      select.value = current;
    }
  });
}


/* =========================================
   HTML SAFETY
========================================= */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}


/* =========================================
   USER PROFILE
========================================= */

function readProfile() {
  return {
    city: $("#regionSelect").value,
    age: Number($("#ageSelect").value),
    time: Number($("#timeSelect").value),
    interests: [...activeInterests]
  };
}


function saveProfile() {
  writeStorage(
    "regionXProfile",
    readProfile()
  );
}


function restoreProfile() {
  const profile = readStorage(
    "regionXProfile",
    null
  );

  if (!profile) return;

  if (cities[profile.city]) {
    $("#regionSelect").value = profile.city;
    $("#mapCitySelect").value = profile.city;
    $("#quickCity").value = profile.city;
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
      profile.interests
        .filter(value => interestNames[value])
        .slice(0, 3)
    );
  }

  updateInterestButtons();
}


function updateInterestButtons() {
  $$("[data-interest]").forEach(button => {
    button.classList.toggle(
      "active",
      activeInterests.has(button.dataset.interest)
    );
  });
}


/* =========================================
   OPPORTUNITY MATCHING
========================================= */

function calculateMatch(item, profile) {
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


function renderOpportunities() {
  const profile = readProfile();
  const grid = $("#opportunityGrid");

  if (!grid) return;

  const filtered = opportunities
    .filter(item => {
      return activeFilter === "all" ||
        item.category === activeFilter;
    })
    .map(item => ({
      ...item,
      score: calculateMatch(item, profile)
    }))
    .sort((a, b) => b.score - a.score);

  $("#resultCount").textContent =
    String(filtered.length).padStart(2, "0");

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="empty-state">
        Пока нет карточек в этой категории.
        Выбери другой фильтр.
      </div>
    `;

    return;
  }

  grid.innerHTML = filtered.map((item, index) => `
    <article
      class="opp-card"
      style="animation-delay:${index * 55}ms"
    >

      <div class="opp-top">

        <span class="opp-category">
          ${escapeHTML(item.category.toUpperCase())}
        </span>

        <span class="opp-tag">
          ${escapeHTML(item.type)}
        </span>

      </div>

      <h3>${escapeHTML(item.title)}</h3>

      <p>${escapeHTML(item.description)}</p>

      <div class="opp-meta">
        <span>◷ ${escapeHTML(item.time)}</span>
        <span>◈ ${escapeHTML(item.age)}</span>
        <span>✦ +${item.xp} XP</span>
      </div>

      <div class="opp-bottom">

        <span class="match-score">
          ${item.score}% MATCH
        </span>

        <button
          class="outline"
          data-open-opportunity="${item.id}"
        >
          Подробнее ↗
        </button>

      </div>

    </article>
  `).join("");
}


/* =========================================
   MAP
========================================= */

function setCity(cityName) {
  const city = cities[cityName] || cities["Семей"];

  $("#cityName").textContent = cityName;

  $("#cityRegion").textContent =
    `${city.region} · Казахстан`;

  $("#cityCoords").textContent =
    `${city.lat.toFixed(4)}° N ${city.lng.toFixed(4)}° E`;

  $("#mapOverlayCity").textContent =
    `${cityName.toUpperCase()} / KZ`;

  $("#open2gisLink").href =
    `https://2gis.kz/search/${encodeURIComponent(cityName)}`;

  if (!mapInstance || !mapMarker) return;

  mapInstance.flyTo(
    [city.lat, city.lng],
    12,
    { duration: 1.1 }
  );

  mapMarker.setLatLng(
    [city.lat, city.lng]
  );

  mapMarker.setPopupContent(`
    <strong>${escapeHTML(cityName)}</strong>
    <br>
    ${escapeHTML(city.region)} · Казахстан
  `);
}


function initMap() {
  if (!window.L) {
    $("#mapProvider").textContent =
      "Карта не загрузилась. Проверь подключение к интернету.";

    return;
  }

  const cityName = $("#mapCitySelect").value;
  const city = cities[cityName] || cities["Семей"];

  mapInstance = L.map(
    "mapCanvas",
    {
      scrollWheelZoom: false
    }
  ).setView(
    [city.lat, city.lng],
    12
  );

  L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,

      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
    }
  ).addTo(mapInstance);

  mapMarker = L.marker(
    [city.lat, city.lng]
  ).addTo(mapInstance);

  mapMarker.bindPopup(`
    <strong>${escapeHTML(cityName)}</strong>
    <br>
    ${escapeHTML(city.region)} · Казахстан
  `);

  $("#mapProvider").textContent =
    "Карта: OpenStreetMap · Leaflet";

  setTimeout(() => {
    if (mapInstance) {
      mapInstance.invalidateSize();
    }
  }, 200);
}


/* =========================================
   FIRST ACTION
========================================= */

function firstActionKey(city, interest) {
  return `regionXFirstAction:${city}:${interest}`;
}


function restoreFirstActionStatus() {
  const city = $("#quickCity").value;
  const interest = $("#quickInterest").value;

  const completed =
    localStorage.getItem(
      firstActionKey(city, interest)
    ) === "done";

  const button = $("#quickDone");

  button.classList.toggle(
    "completed",
    completed
  );

  button.textContent = completed
    ? "✓ Первый шаг выполнен"
    : "✓ Я начал(а) выполнение";

  $("#quickSaved").textContent = completed
    ? "Отлично! Твой результат отмечен в браузере."
    : "Прогресс сохраняется на этом устройстве.";
}


function syncQuickProfile(city, interest) {
  $("#regionSelect").value = city;
  $("#mapCitySelect").value = city;

  $("#quickCity").value = city;
  $("#quickInterest").value = interest;

  activeInterests = new Set([interest]);

  updateInterestButtons();

  setCity(city);

  renderOpportunities();
  renderSprint();
}


function generateFirstAction() {
  const city = $("#quickCity").value;
  const interest = $("#quickInterest").value;

  const mission =
    quickMissions[interest] || quickMissions.IT;

  $("#quickTaskTitle").textContent =
    mission.title;

  $("#quickTaskDescription").textContent =
    `${mission.description} Контекст: ${city}.`;

  $("#quickTaskOutput").textContent =
    mission.output;

  $("#quickResult").hidden = false;

  syncQuickProfile(city, interest);

  saveProfile();

  restoreFirstActionStatus();

  $("#quickResult").scrollIntoView({
    behavior: "smooth",
    block: "nearest"
  });
}


/* =========================================
   7 DAY SPRINT
========================================= */

function getSprintKey() {
  const profile = readProfile();

  const interest =
    profile.interests[0] || "IT";

  return `regionXSprint:v1:${profile.city}:${interest}`;
}


function loadSprintProgress() {
  const newKey = getSprintKey();

  if (newKey === sprintKey) {
    return;
  }

  sprintKey = newKey;

  const saved = readStorage(
    sprintKey,
    null
  );

  if (Array.isArray(saved) && saved.length === 7) {
    sprintDone = saved.map(Boolean);
  } else {
    sprintDone = Array(7).fill(false);
  }
}


function saveSprintProgress() {
  writeStorage(
    sprintKey,
    sprintDone
  );
}


function renderSprint() {
  const list = $("#sprintTasks");

  if (!list) return;

  const profile = readProfile();

  const city = profile.city;

  const interest =
    profile.interests[0] || "IT";

  const tasks =
    sprintCatalog[interest] || sprintCatalog.IT;

  loadSprintProgress();

  $("#sprintCityLabel").textContent = city;

  $("#sprintInterestLabel").textContent =
    interestNames[interest] || "IT & DIGITAL";

  const completed =
    sprintDone.filter(Boolean).length;

  const percent =
    Math.round((completed / 7) * 100);

  $("#sprintProgressText").textContent =
    `${completed} / 7`;

  $("#sprintPercent").textContent =
    `${percent}%`;

  $("#sprintProgressFill").style.width =
    `${percent}%`;

  $("#sprintProgressTrack").setAttribute(
    "aria-valuenow",
    String(completed)
  );

  list.innerHTML = tasks.map((task, index) => `
    <button
      type="button"
      class="sprint-task ${sprintDone[index] ? "is-done" : ""}"
      data-sprint-index="${index}"
      aria-pressed="${sprintDone[index]}"
    >

      <span class="sprint-day">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <span class="sprint-task-copy">

        <strong>
          ${escapeHTML(task.title)}
        </strong>

        <small>
          ${escapeHTML(task.description)}
        </small>

        <small>
          RESULT: ${escapeHTML(task.result)}
        </small>

      </span>

      <span class="sprint-check">✓</span>

    </button>
  `).join("");
}


function handleSprintClick(event) {
  const button =
    event.target.closest("[data-sprint-index]");

  if (!button) return;

  const index =
    Number(button.dataset.sprintIndex);

  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index >= 7
  ) {
    return;
  }

  sprintDone[index] = !sprintDone[index];

  saveSprintProgress();
  renderSprint();

  if (sprintDone.every(Boolean)) {
    showToast("Все 7 шагов пройдены! Отличная работа!");
  } else {
    showToast(
      sprintDone[index]
        ? "Шаг выполнен. Прогресс сохранён!"
        : "Шаг возвращён в план."
    );
  }
}


function initSprint() {
  renderSprint();

  $("#sprintTasks").addEventListener(
    "click",
    handleSprintClick
  );

  $("#sprintReset").addEventListener("click", () => {
    sprintDone = Array(7).fill(false);

    saveSprintProgress();
    renderSprint();

    showToast("Маршрут начат заново.");
  });

  $("#sprintStart").addEventListener("click", () => {
    const firstUnfinished = $(
      "#sprintTasks [data-sprint-index]:not(.is-done)"
    );

    if (firstUnfinished) {
      firstUnfinished.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

      firstUnfinished.focus({
        preventScroll: true
      });
    } else {
      showToast("Ты уже выполнил все семь заданий!");
    }
  });
}


/* =========================================
   SKILL PASSPORT
========================================= */

const defaultSkills = [
  "Критическое мышление",
  "Командная работа",
  "Коммуникация"
];


let skills = [];


function loadSkills() {
  const saved = readStorage(
    "regionXSkills",
    null
  );

  if (Array.isArray(saved)) {
    skills = saved.filter(skill =>
      skill &&
      typeof skill.name === "string" &&
      typeof skill.done === "boolean"
    );
  } else {
    skills = defaultSkills.map(name => ({
      name,
      done: false
    }));
  }
}


function saveSkills() {
  writeStorage(
    "regionXSkills",
    skills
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

      <span>
        ${escapeHTML(skill.name)}
      </span>

    </label>
  `).join("");

  const completed =
    skills.filter(skill => skill.done).length;

  $("#skillCount").textContent =
    String(completed);

  const degrees = Math.round(
    (completed / Math.max(skills.length, 1)) * 360
  );

  $("#scoreRing").style.background = `
    conic-gradient(
      #f07cda 0deg,
      #9b6cff ${degrees}deg,
      #38284d ${degrees}deg 360deg
    )
  `;
}


function initSkills() {
  loadSkills();
  renderSkills();

  $("#skillList").addEventListener("change", event => {
    const input =
      event.target.closest("[data-skill-index]");

    if (!input) return;

    const index =
      Number(input.dataset.skillIndex);

    if (!Number.isInteger(index) || !skills[index]) {
      return;
    }

    skills[index].done = input.checked;

    saveSkills();
    renderSkills();
  });


  $("#addSkillForm").addEventListener("submit", event => {
    event.preventDefault();

    const input = $("#skillInput");
    const name = input.value.trim();

    if (!name) {
      return showToast("Сначала напиши название навыка.");
    }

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
}


/* =========================================
   FUTURE CITY SIMULATOR
========================================= */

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
    "Проведи небольшой тест своей идеи",
    "Попроси обратную связь у наставника"
  ],

  engineering: [
    "Определи задачу, которую можно улучшить",
    "Изучи основы электроники, CAD или физики",
    "Сделай макет или цифровую модель",
    "Покажи разработку преподавателю"
  ],

  design: [
    "Выбери локальную историю или пользовательскую проблему",
    "Изучи композицию, типографику и UX",
    "Собери портфолио из учебных работ",
    "Покажи проекты и получи обратную связь"
  ],

  science: [
    "Сформулируй вопрос о своём регионе",
    "Найди открытые данные и научные источники",
    "Проведи небольшое исследование с учителем",
    "Подготовь постер или презентацию"
  ]
};


function renderRoute() {
  const routeKey =
    $("#careerSelect").value;

  const steps =
    careerRoutes[routeKey] || careerRoutes.IT;

  $("#routeSteps").innerHTML = steps.map((step, index) => `
    <div class="route-step">

      <span>
        ${String(index + 1).padStart(2, "0")}
      </span>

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

  showToast("Маршрут обновлён!");
}


/* =========================================
   REQUEST DIALOG
========================================= */

function openRequest(opportunityTitle = "") {
  if (opportunityTitle) {
    $("#requestMessage").value =
      `Хочу узнать больше о: ${opportunityTitle}`;
  }

  $("#requestDialog").showModal();
}


function initRequestForm() {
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

    if (!request.nickname) {
      return showToast("Введи имя или псевдоним.");
    }

    const requests = readStorage(
      "regionXRequests",
      []
    );

    requests.push(request);

    writeStorage(
      "regionXRequests",
      requests
    );

    $("#requestDialog").close();
    $("#requestForm").reset();

    showToast(
      "Демо-заявка сохранена в браузере."
    );
  });
}


/* =========================================
   ANIMATIONS
========================================= */

function initRevealAnimations() {
  const items = $$(".reveal");

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => {
      item.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  items.forEach(item => {
    observer.observe(item);
  });
}


/* =========================================
   MOBILE MENU
========================================= */

function initMobileMenu() {
  $("#mobileMenu").addEventListener("click", () => {
    const header = $(".topbar");

    header.classList.toggle("menu-open");
  });

  $$(".main-nav a").forEach(link => {
    link.addEventListener("click", () => {
      $(".topbar").classList.remove("menu-open");
    });
  });
}


/* =========================================
   USER INTERACTIONS
========================================= */

function initEvents() {

  /* Interest buttons */

  $("#interestChips").addEventListener("click", event => {
    const button =
      event.target.closest("[data-interest]");

    if (!button) return;

    const value = button.dataset.interest;

    if (activeInterests.has(value)) {

      if (activeInterests.size === 1) {
        return showToast("Выбери хотя бы одно направление.");
      }

      activeInterests.delete(value);

    } else {

      if (activeInterests.size >= 3) {
        return showToast("Можно выбрать максимум три направления.");
      }

      activeInterests.add(value);

    }

    updateInterestButtons();

    renderOpportunities();
    renderSprint();
  });


  /* Main profile */

  $("#matchBtn").addEventListener("click", () => {
    saveProfile();

    $("#quickCity").value =
      $("#regionSelect").value;

    renderOpportunities();
    renderSprint();

    $("#discover").scrollIntoView({
      behavior: "smooth"
    });

    showToast("Профиль обновлён!");
  });


  /* City selection */

  $("#regionSelect").addEventListener("change", event => {
    const city = event.target.value;

    $("#quickCity").value = city;
    $("#mapCitySelect").value = city;

    setCity(city);

    saveProfile();

    renderOpportunities();
    renderSprint();
  });


  $("#mapCitySelect").addEventListener("change", event => {
    const city = event.target.value;

    $("#regionSelect").value = city;
    $("#quickCity").value = city;

    setCity(city);

    saveProfile();
    renderOpportunities();
    renderSprint();
  });


  /* Quick start */

  $("#quickGenerate").addEventListener(
    "click",
    generateFirstAction
  );


  $("#quickCity").addEventListener("change", () => {
    $("#regionSelect").value = $("#quickCity").value;
    $("#mapCitySelect").value = $("#quickCity").value;

    if ($("#quickResult").hidden === false) {
      setCity($("#quickCity").value);
      restoreFirstActionStatus();
    }
  });


  $("#quickInterest").addEventListener("change", () => {
    if ($("#quickResult").hidden === false) {
      restoreFirstActionStatus();
    }
  });


  $("#quickDone").addEventListener("click", () => {
    const city = $("#quickCity").value;
    const interest = $("#quickInterest").value;

    const key = firstActionKey(city, interest);

    localStorage.setItem(key, "done");

    restoreFirstActionStatus();

    showToast("Отлично! Первый шаг отмечен.");
  });


  /* Opportunity filters */

  $("#filterTabs").addEventListener("click", event => {
    const button =
      event.target.closest("[data-filter]");

    if (!button) return;

    activeFilter = button.dataset.filter;

    $$(".filter-tab").forEach(tab => {
      tab.classList.toggle(
        "active",
        tab === button
      );
    });

    renderOpportunities();
  });


  /* Opportunity cards */

  $("#opportunityGrid").addEventListener("click", event => {
    const button =
      event.target.closest("[data-open-opportunity]");

    if (!button) return;

    const item = opportunities.find(
      opportunity =>
        opportunity.id === Number(
          button.dataset.openOpportunity
        )
    );

    if (item) {
      openRequest(item.title);
    }
  });


  /* Simulator */

  $("#careerSelect").addEventListener(
    "change",
    renderRoute
  );

  $("#simulateBtn").addEventListener(
    "click",
    renderRoute
  );


  /* Quests */

  $$("[data-quest]").forEach(button => {
    button.addEventListener("click", () => {
      const interest = button.dataset.quest;

      activeInterests = new Set([interest]);

      updateInterestButtons();

      renderSprint();
      renderOpportunities();

      $("#sprint").scrollIntoView({
        behavior: "smooth"
      });

      showToast("Твой тематический маршрут готов!");
    });
  });


  /* Dialog */

  initRequestForm();


  /* Menu */

  initMobileMenu();


  /* Cursor glow */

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


/* =========================================
   INITIALIZE APP
========================================= */

function init() {

  populateCitySelects();

  restoreProfile();

  initMap();

  renderOpportunities();

  initSprint();

  initSkills();

  renderRoute();

  initEvents();

  initRevealAnimations();

  restoreFirstActionStatus();

  console.log("REGION X initialized successfully.");
}


document.addEventListener(
  "DOMContentLoaded",
  init
);

const cityMaps = {
  kokshetau: {
    name: "Кокшетау",
    description: "Открой возможности Кокшетау.",
    bbox: "69.28,53.23,69.49,53.34",
    marker: "53.2833,69.3833"
  },

  semey: {
    name: "Семей",
    description: "Исследуй новые направления в Семее.",
    bbox: "80.12,50.35,80.34,50.47",
    marker: "50.4111,80.2275"
  },

  taraz: {
    name: "Тараз",
    description: "Найди свой следующий шаг в Таразе.",
    bbox: "71.25,42.83,71.49,42.97",
    marker: "42.9000,71.3667"
  },

  pavlodar: {
    name: "Павлодар",
    description: "Исследуй возможности своего региона.",
    bbox: "76.85,52.22,77.08,52.35",
    marker: "52.2873,76.9674"
  }
};

const mapFrame = document.getElementById("cityMapFrame");
const mapCityName = document.getElementById("mapCityName");
const mapDescription = document.getElementById("mapCityDescription");
const openFullMap = document.getElementById("openFullMap");

document.querySelectorAll(".city-btn").forEach(button => {
  button.addEventListener("click", () => {
    const city = cityMaps[button.dataset.city];

    if (!city) return;

    document.querySelectorAll(".city-btn").forEach(btn => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    mapCityName.textContent = city.name;
    mapDescription.textContent = city.description;

    mapFrame.src =
      `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(city.bbox)}&layer=mapnik&marker=${encodeURIComponent(city.marker)}`;

    openFullMap.href =
      `https://www.openstreetmap.org/?mlat=${city.marker.split(",")[0]}&mlon=${city.marker.split(",")[1]}#map=13/${city.marker.replace(",", "/")}`;
  });
});
