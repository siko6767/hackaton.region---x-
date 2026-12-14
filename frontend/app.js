"use strict";


const API_URL = "https://hackaton-region-x.onrender.com";

const $ = (id) => document.getElementById(id);


/* =========================================
   CITIES OF KAZAKHSTAN
========================================= */

const cities = [
  ["Семей", "Абайская область", 50.411, 80.227],
  ["Курчатов", "Абайская область", 50.756, 78.541],

  ["Кокшетау", "Акмолинская область", 53.283, 69.383],
  ["Степногорск", "Акмолинская область", 52.350, 71.885],
  ["Щучинск", "Акмолинская область", 52.935, 70.189],

  ["Актобе", "Актюбинская область", 50.283, 57.167],
  ["Хромтау", "Актюбинская область", 50.251, 58.436],

  ["Қонаев", "Алматинская область", 43.883, 77.067],
  ["Каскелен", "Алматинская область", 43.201, 76.622],
  ["Талгар", "Алматинская область", 43.303, 77.232],

  ["Атырау", "Атырауская область", 47.094, 51.923],
  ["Кульсары", "Атырауская область", 46.953, 54.019],

  ["Уральск", "Западно-Казахстанская область", 51.227, 51.386],

  ["Тараз", "Жамбылская область", 42.900, 71.367],
  ["Шу", "Жамбылская область", 43.598, 73.761],

  ["Талдыкорган", "Жетісу", 45.015, 78.373],
  ["Жаркент", "Жетісу", 44.166, 80.006],

  ["Караганда", "Карагандинская область", 49.806, 73.085],
  ["Темиртау", "Карагандинская область", 50.054, 72.964],
  ["Балхаш", "Карагандинская область", 46.843, 74.995],

  ["Костанай", "Костанайская область", 53.214, 63.624],
  ["Рудный", "Костанайская область", 52.972, 63.116],

  ["Кызылорда", "Кызылординская область", 44.848, 65.482],

  ["Актау", "Мангистауская область", 43.653, 51.160],
  ["Жанаозен", "Мангистауская область", 43.341, 52.855],

  ["Павлодар", "Павлодарская область", 52.287, 76.967],
  ["Экибастуз", "Павлодарская область", 51.723, 75.322],

  ["Петропавловск", "Северо-Казахстанская область", 54.873, 69.150],

  ["Туркестан", "Туркестанская область", 43.301, 68.269],
  ["Кентау", "Туркестанская область", 43.516, 68.505],

  ["Жезказган", "Ұлытау", 47.783, 67.710],
  ["Сатпаев", "Ұлытау", 47.900, 67.533],

  ["Усть-Каменогорск", "Восточно-Казахстанская область", 49.948, 82.628],
  ["Риддер", "Восточно-Казахстанская область", 50.355, 83.513],

  ["Астана", "Город Астана", 51.169, 71.449],
  ["Алматы", "Город Алматы", 43.239, 76.945],
  ["Шымкент", "Город Шымкент", 42.315, 69.586]
].map((city) => ({
  name: city[0],
  region: city[1],
  lat: city[2],
  lon: city[3]
}));


/* =========================================
   TOAST NOTIFICATIONS
========================================= */

let toastTimer;

function toast(message) {
  const element = $("toast");

  if (!element) return;

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    element.classList.remove("show");
  }, 2800);
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = $("menuToggle");
const navLinks = $("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});


/* =========================================
   HEADER SCROLL
========================================= */

let previousScroll = window.scrollY;

window.addEventListener(
  "scroll",
  () => {
    const currentScroll = window.scrollY;
    const header = $("header");

    if (!header) return;

    if (currentScroll < 90 || currentScroll < previousScroll) {
      header.classList.remove("hidden");
    } else {
      header.classList.add("hidden");
    }

    previousScroll = currentScroll;
  },
  { passive: true }
);


/* =========================================
   MAP INITIALIZATION
========================================= */

let map = null;
let markers = null;
let markerObjects = {};

function initializeMap() {
  if (!window.L) {
    $("mapFallback")?.classList.remove("hidden");
    return;
  }

  try {
    map = L.map("map", {
      scrollWheelZoom: false
    }).setView([48.2, 67.5], 5);

    L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution: "&copy; OpenStreetMap contributors",
        maxZoom: 19
      }
    ).addTo(map);

    markers = L.layerGroup().addTo(map);

    drawMap(cities);

    setTimeout(() => {
      map.invalidateSize();
    }, 300);

  } catch (error) {
    console.error("Map initialization error:", error);
    $("mapFallback")?.classList.remove("hidden");
  }
}


/* =========================================
   MAP FILTERS
========================================= */

function initializeCitySelectors() {
  const regions = [
    ...new Set(cities.map((city) => city.region))
  ];

  regions.forEach((region) => {
    const option = document.createElement("option");

    option.value = region;
    option.textContent = region;

    $("regionFilter").appendChild(option);
  });

  cities.forEach((city) => {
    const option = document.createElement("option");

    option.value = city.name;
    option.textContent = city.name;

    $("mentorCity").appendChild(option);
  });

  $("cityCount").textContent = cities.length;
}

function selectCity(city) {
  $("selectedCity").textContent = city.name;
   
$("selectedDescription").textContent =
  `${city.name} — ${city.region}. Узнай больше о возможностях для образования, профессионального роста и реализации собственных идей в этом регионе Казахстана.`;

  $("mentorCity").value = city.name;

  document.querySelectorAll(".city-item").forEach((button) => {
    button.classList.toggle(
      "active",
      button.dataset.city === city.name
    );
  });
}


/* =========================================
   DRAW MAP MARKERS
========================================= */

function drawMap(list) {
  if (!map || !markers) return;

  markers.clearLayers();
  markerObjects = {};

  list.forEach((city) => {
    const marker = L.circleMarker(
      [city.lat, city.lon],
      {
        radius: 7,
        color: "#ffffff",
        weight: 2,
        fillColor: "#16bfe9",
        fillOpacity: 1
      }
    );

    marker.bindPopup(
      `<strong>${escapeHTML(city.name)}</strong><br>${escapeHTML(city.region)}`
    );

    marker.on("click", () => {
      selectCity(city);
    });

    marker.addTo(markers);

    markerObjects[city.name] = marker;
  });
}


/* =========================================
   CITY LIST
========================================= */

function renderCityList(list) {
  const container = $("cityList");

  container.replaceChildren();

  if (list.length === 0) {
    const empty = document.createElement("p");

    empty.textContent = "Города не найдены.";

    container.appendChild(empty);
    return;
  }

  list.forEach((city) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "city-item";
    button.dataset.city = city.name;

    const name = document.createElement("span");
    name.textContent = city.name;

    const region = document.createElement("small");
    region.textContent = city.region;

    button.append(name, region);

    button.addEventListener("click", () => {
      selectCity(city);

      if (map) {
        map.flyTo([city.lat, city.lon], 10);
      }

      markerObjects[city.name]?.openPopup();
    });

    container.appendChild(button);
  });
}


/* =========================================
   FILTER CITIES
========================================= */

function filterCities() {
  const selectedRegion = $("regionFilter").value;

  const query = $("citySearch")
    .value
    .toLocaleLowerCase("ru")
    .trim();

  const filtered = cities.filter((city) => {
    const regionMatches =
      selectedRegion === "all" ||
      city.region === selectedRegion;

    const nameMatches =
      city.name.toLocaleLowerCase("ru").includes(query);

    return regionMatches && nameMatches;
  });

  drawMap(filtered);
  renderCityList(filtered);

  if (filtered.length === 1) {
    selectCity(filtered[0]);

    if (map) {
      map.flyTo(
        [filtered[0].lat, filtered[0].lon],
        10
      );
    }
  } else if (filtered.length > 1 && map) {
    const bounds = L.latLngBounds(
      filtered.map((city) => [city.lat, city.lon])
    );

    map.fitBounds(bounds.pad(0.2));
  } else if (filtered.length === 0) {
    $("selectedCity").textContent = "Ничего не найдено";

    $("selectedDescription").textContent =
      "Попробуй изменить поисковый запрос.";
  }
}

$("regionFilter").addEventListener("change", filterCities);
$("citySearch").addEventListener("input", filterCities);

$("showAll").addEventListener("click", () => {
  $("regionFilter").value = "all";
  $("citySearch").value = "";

  drawMap(cities);
  renderCityList(cities);

  if (map) {
    map.flyTo([48.2, 67.5], 5);
  }

  $("selectedCity").textContent = "Казахстан";

  $("selectedDescription").textContent =
    "Выбери город на карте или в списке.";
});


/* =========================================
   MAP RESPONSIVE RESIZE
========================================= */

function refreshMapSize() {
  if (!map) return;

  setTimeout(() => {
    map.invalidateSize({
      pan: false,
      animate: false
    });
  }, 250);
}

window.addEventListener("resize", refreshMapSize);
window.addEventListener("orientationchange", refreshMapSize);
window.addEventListener("load", refreshMapSize);

if (window.ResizeObserver && $("map")) {
  const mapObserver = new ResizeObserver(refreshMapSize);
  mapObserver.observe($("map"));
}


/* =========================================
   API REQUEST
========================================= */

async function apiRequest(path, body) {
  if (!API_URL || API_URL.includes("YOUR-BACKEND-URL")) {
    throw new Error("Сначала укажи адрес backend в app.js.");
  }

  let response;

  try {
    response = await fetch(
      API_URL.replace(/\/+$/, "") + path,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(body)
      }
    );
  } catch (error) {
    throw new Error(
      "Не удалось связаться с сервером. Проверь интернет и адрес Render."
    );
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Сервер вернул некорректный ответ.");
  }

  if (!response.ok) {
    throw new Error(
      data.detail || `Ошибка сервера: ${response.status}`
    );
  }

  return data;
}


/* =========================================
   SAFE HTML ESCAPING
========================================= */

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    const symbols = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return symbols[char];
  });
}


/* =========================================
   AI CAREER ROUTE
========================================= */

$("routeForm").addEventListener("submit", async (event) => {
  event.preventDefault();

  const button = $("buildRoute");

  const city = $("mentorCity").value;
  const interest = $("mentorInterest").value;
  const about = $("mentorAbout").value.trim();

  if (!city || !interest) {
    toast("Заполни обязательные поля.");
    return;
  }

  button.disabled = true;
  button.textContent = "Создаю маршрут...";

  $("mentorResult").innerHTML = `
    <div class="eyebrow">AI IS THINKING</div>
    <h3>Создаю твой маршрут...</h3>
    <p>Анализирую интересы и подбираю идеи. ✦</p>
  `;

  try {
    const data = await apiRequest("/api/route", {
      city,
      interest,
      about
    });

    const result = $("mentorResult");

    const weekPlan = Array.isArray(data.week_plan)
      ? data.week_plan
      : [];

    result.innerHTML = `
      <div class="eyebrow">YOUR PERSONAL ROUTE</div>

      <h3>${escapeHTML(data.title)}</h3>

      <div class="route-block">
        <strong>✦ Подходящие направления</strong>
        <p>${escapeHTML(data.directions)}</p>
      </div>

      <div class="route-block">
        <strong>◈ Навыки для развития</strong>
        <p>${escapeHTML(data.skills)}</p>
      </div>

      <div class="route-block">
        <strong>↗ Твой первый шаг</strong>
        <p>${escapeHTML(data.first_step)}</p>
      </div>

      <div class="route-block">
        <strong>7-дневный план</strong>
        <ul>
          ${weekPlan.map((item) =>
            `<li>${escapeHTML(item)}</li>`
          ).join("")}
        </ul>
      </div>

      <button class="button primary" id="saveRoute" type="button">
        Сохранить маршрут +
      </button>
    `;

    $("saveRoute").addEventListener("click", () => {
      localStorage.setItem(
        "regionXRoute",
        JSON.stringify(data)
      );

      toast("Маршрут сохранён!");
    });

  } catch (error) {
    console.error("Route error:", error);

    $("mentorResult").innerHTML = `
      <div class="eyebrow">AI MENTOR</div>
      <h3>Не удалось создать маршрут</h3>
      <p>${escapeHTML(error.message)}</p>
      <p>Проверь подключение backend и попробуй ещё раз.</p>
    `;

  } finally {
    button.disabled = false;
    button.textContent = "Создать мой маршрут ↗";
  }
});


/* =========================================
   CHAT
========================================= */

let chatHistory = [];

function addMessage(role, text) {
  const row = document.createElement("div");

  row.className = `message ${role}`;

  const bubble = document.createElement("div");

  bubble.className = "bubble";
  bubble.textContent = text;

  row.appendChild(bubble);

  $("chatMessages").appendChild(row);

  $("chatMessages").scrollTop =
    $("chatMessages").scrollHeight;
}

async function sendMessage(text) {
  const message = text.trim();

  if (!message) return;

  if (message.length > 1000) {
    toast("Сообщение слишком длинное.");
    return;
  }

  const input = $("chatInput");
  const sendButton = $("sendMessage");

  addMessage("user", message);

  chatHistory.push({
    role: "user",
    content: message
  });

  input.value = "";
  input.disabled = true;
  sendButton.disabled = true;

  const loading = document.createElement("div");

  loading.className = "message assistant";

  const loadingBubble = document.createElement("div");

  loadingBubble.className = "bubble";
  loadingBubble.textContent = "AI печатает...";

  loading.appendChild(loadingBubble);

  $("chatMessages").appendChild(loading);

  try {
    const data = await apiRequest("/api/chat", {
      city: $("mentorCity").value || "Не указан",
      history: chatHistory.slice(-12)
    });

    loading.remove();

    const answer = data.answer ||
      "Не удалось получить ответ. Попробуй ещё раз.";

    addMessage("assistant", answer);

    chatHistory.push({
      role: "assistant",
      content: answer
    });

    // Сохраняем только последние 12 сообщений.
    chatHistory = chatHistory.slice(-12);

  } catch (error) {
    loading.remove();

    console.error("Chat error:", error);

    addMessage(
      "assistant",
      "Не получилось подключиться к AI. " + error.message
    );

  } finally {
    input.disabled = false;
    sendButton.disabled = false;
    input.focus();
  }
}

$("chatForm").addEventListener("submit", (event) => {
  event.preventDefault();

  sendMessage($("chatInput").value);
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => {
    if (!$("chatInput").disabled) {
      sendMessage(button.textContent);
    }
  });
});

$("clearChat").addEventListener("click", () => {
  chatHistory = [];

  $("chatMessages").replaceChildren();

  addMessage(
    "assistant",
    "Чат очищен. О чём поговорим?"
  );
});


/* =========================================
   OPPORTUNITY CARDS
========================================= */

document.querySelectorAll("[data-interest]").forEach((button) => {
  button.addEventListener("click", () => {
    $("mentorInterest").value = button.dataset.interest;

    $("mentor").scrollIntoView({
      behavior: "smooth"
    });

    toast("Направление выбрано!");
  });
});


/* =========================================
   SKILL PASSPORT
========================================= */

let skills = [];

function loadSkills() {
  try {
    const saved = localStorage.getItem("regionXSkills");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        skills = parsed.filter((skill) =>
          skill &&
          typeof skill.name === "string" &&
          typeof skill.done === "boolean"
        );
      }
    }
  } catch (error) {
    console.error("Could not load skills:", error);
    skills = [];
  }

  renderSkills();
}

function saveSkills() {
  try {
    localStorage.setItem(
      "regionXSkills",
      JSON.stringify(skills)
    );
  } catch (error) {
    toast("Не удалось сохранить изменения.");
  }
}

function renderSkills() {
  const list = $("skillList");

  list.replaceChildren();

  skills.forEach((skill, index) => {
    const item = document.createElement("li");

    const checkbox = document.createElement("input");

    checkbox.type = "checkbox";
    checkbox.checked = skill.done;
    checkbox.setAttribute(
      "aria-label",
      `Выполнено: ${skill.name}`
    );

    const label = document.createElement("span");

    label.textContent = skill.name;

    if (skill.done) {
      label.classList.add("done");
    }

    checkbox.addEventListener("change", () => {
      skills[index].done = checkbox.checked;

      saveSkills();
      renderSkills();
    });

    item.append(checkbox, label);

    list.appendChild(item);
  });

  updateProgress();
}

function updateProgress() {
  const completed = skills.filter(
    (skill) => skill.done
  ).length;

  const total = skills.length;

  const percent = total
    ? Math.round((completed / total) * 100)
    : 0;

  $("progressNumber").textContent = percent + "%";

  $("progressCircle").style.background = `
    radial-gradient(
      closest-side,
      #0b3454 83%,
      transparent 85%
    ),
    conic-gradient(
      #7ce8ff ${percent}%,
      #ffffff20 ${percent}%
    )
  `;

  $("progressTitle").textContent =
    percent === 100 && total > 0
      ? "Отличная работа!"
      : total > 0
        ? "Ты уже движешься вперёд!"
        : "Твой путь начинается";

  $("progressCaption").textContent =
    `${completed} из ${total} шагов выполнено`;
}

$("addSkill").addEventListener("click", () => {
  const input = $("skillInput");
  const name = input.value.trim();

  if (!name) {
    toast("Сначала напиши навык!");
    input.focus();
    return;
  }

  if (name.length > 120) {
    toast("Слишком длинное название.");
    return;
  }

  skills.push({
    name,
    done: false
  });

  input.value = "";

  saveSkills();
  renderSkills();

  toast("Новый шаг добавлен!");
});

$("skillInput").addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    $("addSkill").click();
  }
});


/* =========================================
   REVEAL ANIMATION
========================================= */

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1
    }
  );

  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
} else {
  document.querySelectorAll(".section").forEach((section) => {
    section.classList.add("visible");
  });
}


/* =========================================
   START APPLICATION
========================================= */

function initializeApp() {
  initializeCitySelectors();
  initializeMap();
  renderCityList(cities);
  loadSkills();

  console.log("REGION X successfully initialized.");
}

document.addEventListener("DOMContentLoaded", initializeApp);
