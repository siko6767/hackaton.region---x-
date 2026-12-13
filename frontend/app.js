const API_URL = "https://hackaton-region-x.onrender.com";

const cities = [
  ["Семей","Абайская область",50.411,80.227],
  ["Курчатов","Абайская область",50.756,78.541],
  ["Кокшетау","Акмолинская область",53.283,69.383],
  ["Степногорск","Акмолинская область",52.350,71.885],
  ["Щучинск","Акмолинская область",52.935,70.189],
  ["Актобе","Актюбинская область",50.283,57.167],
  ["Хромтау","Актюбинская область",50.251,58.436],
  ["Қонаев","Алматинская область",43.883,77.067],
  ["Каскелен","Алматинская область",43.201,76.622],
  ["Талгар","Алматинская область",43.303,77.232],
  ["Атырау","Атырауская область",47.094,51.923],
  ["Кульсары","Атырауская область",46.953,54.019],
  ["Уральск","Западно-Казахстанская область",51.227,51.386],
  ["Тараз","Жамбылская область",42.900,71.367],
  ["Шу","Жамбылская область",43.598,73.761],
  ["Талдыкорган","Жетісу",45.015,78.373],
  ["Жаркент","Жетісу",44.166,80.006],
  ["Караганда","Карагандинская область",49.806,73.085],
  ["Темиртау","Карагандинская область",50.054,72.964],
  ["Балхаш","Карагандинская область",46.843,74.995],
  ["Костанай","Костанайская область",53.214,63.624],
  ["Рудный","Костанайская область",52.972,63.116],
  ["Кызылорда","Кызылординская область",44.848,65.482],
  ["Актау","Мангистауская область",43.653,51.160],
  ["Жанаозен","Мангистауская область",43.341,52.855],
  ["Павлодар","Павлодарская область",52.287,76.967],
  ["Экибастуз","Павлодарская область",51.723,75.322],
  ["Петропавловск","Северо-Казахстанская область",54.873,69.150],
  ["Туркестан","Туркестанская область",43.301,68.269],
  ["Кентау","Туркестанская область",43.516,68.505],
  ["Жезказган","Ұлытау",47.783,67.710],
  ["Сатпаев","Ұлытау",47.900,67.533],
  ["Усть-Каменогорск","Восточно-Казахстанская область",49.948,82.628],
  ["Риддер","Восточно-Казахстанская область",50.355,83.513],
  ["Астана","Город Астана",51.169,71.449],
  ["Алматы","Город Алматы",43.239,76.945],
  ["Шымкент","Город Шымкент",42.315,69.586]
].map(c => ({
  name: c[0],
  region: c[1],
  lat: c[2],
  lon: c[3]
}));

const $ = id => document.getElementById(id);

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2500);
}

// HEADER: скрывается при прокрутке вниз, появляется при прокрутке вверх
let previousScroll = 0;

window.addEventListener("scroll", () => {
  const current = window.scrollY;
  const header = $("header");

  if (current < 90 || current < previousScroll) {
    header.classList.remove("hidden");
  } else if (current > previousScroll) {
    header.classList.add("hidden");
  }

  previousScroll = current;
});

// MAP
const regions = [...new Set(cities.map(city => city.region))];

regions.forEach(region => {
  const option = document.createElement("option");
  option.value = region;
  option.textContent = region;
  $("regionFilter").appendChild(option);
});

cities.forEach(city => {
  const option = document.createElement("option");
  option.value = city.name;
  option.textContent = city.name;
  $("mentorCity").appendChild(option);
});

$("cityCount").textContent = cities.length;

let map;
let markers = L.layerGroup();
let markerObjects = {};

if (window.L) {
  map = L.map("map").setView([48.2, 67.5], 5);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);

  markers.addTo(map);
}

function selectCity(city) {
  $("selectedCity").textContent = city.name;
  $("selectedDescription").textContent =
    city.name + " — " + city.region +
    ". Исследуй возможности своего региона.";

  $("mentorCity").value = city.name;

  document.querySelectorAll(".city-item").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.city === city.name
    );
  });
}

function drawMap(list) {
  if (!map) return;

  markers.clearLayers();
  markerObjects = {};

  list.forEach(city => {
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
      `<b>${city.name}</b><br>${city.region}`
    );

    marker.on("click", () => selectCity(city));

    marker.addTo(markers);
    markerObjects[city.name] = marker;
  });
}

function renderCityList(list) {
  $("cityList").innerHTML = "";

  list.forEach(city => {
    const button = document.createElement("button");
    button.className = "city-item";
    button.dataset.city = city.name;

    button.innerHTML =
      `${city.name}<small>${city.region}</small>`;

    button.addEventListener("click", () => {
      selectCity(city);
      map.flyTo([city.lat, city.lon], 11);
      markerObjects[city.name]?.openPopup();
    });

    $("cityList").appendChild(button);
  });
}

function filterCities() {
  const region = $("regionFilter").value;
  const query = $("citySearch").value.toLowerCase().trim();

  const filtered = cities.filter(city => {
    const regionMatches =
      region === "all" || city.region === region;

    const nameMatches =
      city.name.toLowerCase().includes(query);

    return regionMatches && nameMatches;
  });

  drawMap(filtered);
  renderCityList(filtered);

  if (filtered.length && region !== "all" && map) {
    map.fitBounds(
      L.latLngBounds(
        filtered.map(city => [city.lat, city.lon])
      ).pad(0.25)
    );

    $("selectedCity").textContent = region;
    $("selectedDescription").textContent =
      "На карте показаны города выбранной области.";
  }
}

$("regionFilter").addEventListener("change", filterCities);
$("citySearch").addEventListener("input", filterCities);

$("showAll").addEventListener("click", () => {
  $("regionFilter").value = "all";
  $("citySearch").value = "";

  drawMap(cities);
  renderCityList(cities);

  map.flyTo([48.2, 67.5], 5);

  $("selectedCity").textContent = "Казахстан";
  $("selectedDescription").textContent =
    "Выбери город на карте или в списке.";
});

drawMap(cities);
renderCityList(cities);
// AI API
async function apiRequest(path, body) {
  if (API_URL.includes("YOUR-BACKEND-URL")) {
    throw new Error("Backend ещё не подключён.");
  }

  const response = await fetch(
    API_URL.replace(/\/$/, "") + path,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Ошибка сервера.");
  }

  return data;
}

// AI CAREER ROUTE
$("buildRoute").addEventListener("click", async () => {
  const button = $("buildRoute");

  const city = $("mentorCity").value;
  const interest = $("mentorInterest").value;
  const about = $("mentorAbout").value.trim();

  button.disabled = true;
  button.textContent = "Создаю маршрут...";

  $("mentorResult").innerHTML = `
    <div class="eyebrow">AI IS THINKING</div>
    <h3>Создаю твой маршрут...</h3>
    <p>Анализирую интересы и подбираю идеи ✦</p>
  `;

  try {
    const data = await apiRequest("/api/route", {
      city,
      interest,
      about
    });

    const result = $("mentorResult");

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
          ${(data.week_plan || []).map(
            item => `<li>${escapeHTML(item)}</li>`
          ).join("")}
        </ul>
      </div>

      <button class="button primary" id="saveRoute">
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
    $("mentorResult").innerHTML = `
      <div class="eyebrow">AI MENTOR</div>
      <h3>Не удалось подключиться</h3>
      <p>${escapeHTML(error.message)}</p>
      <p>Проверь адрес backend и настройки сервера.</p>
    `;
  }

  button.disabled = false;
  button.textContent = "Создать мой маршрут ↗";
});

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// CHAT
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

  addMessage("user", message);
  chatHistory.push({
    role: "user",
    content: message
  });

  $("chatInput").value = "";
  $("chatInput").disabled = true;

  const loading = document.createElement("div");
  loading.className = "message assistant";
  loading.innerHTML = '<div class="bubble">Печатает…</div>';

  $("chatMessages").appendChild(loading);

  try {
    const data = await apiRequest("/api/chat", {
      city: $("mentorCity").value,
      history: chatHistory.slice(-12)
    });

    loading.remove();

    const answer = data.answer ||
      "Попробуй задать вопрос по-другому.";

    addMessage("assistant", answer);

    chatHistory.push({
      role: "assistant",
      content: answer
    });

  } catch (error) {
    loading.remove();
    addMessage(
      "assistant",
      "Не получилось подключиться к AI. " + error.message
    );
  }

  $("chatInput").disabled = false;
  $("chatInput").focus();
}

$("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  sendMessage($("chatInput").value);
});

document.querySelectorAll(".suggestion").forEach(button => {
  button.addEventListener("click", () => {
    sendMessage(button.textContent);
  });
});

$("clearChat").addEventListener("click", () => {
  chatHistory = [];
  $("chatMessages").innerHTML = "";
  addMessage("assistant", "Чат очищен. О чём поговорим?");
});

// Opportunity cards
document.querySelectorAll("[data-interest]").forEach(button => {
  button.addEventListener("click", () => {
    $("mentorInterest").value = button.dataset.interest;
    $("mentor").scrollIntoView({ behavior: "smooth" });
  });
});

// SKILL PASSPORT
let skills = JSON.parse(
  localStorage.getItem("regionXSkills") || "[]"
);

function renderSkills() {
  const list = $("skillList");
  list.innerHTML = "";

  skills.forEach((skill, index) => {
    const item = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = skill.done;

    const label = document.createElement("span");
    label.textContent = skill.name;

    if (skill.done) {
      label.classList.add("done");
    }

    checkbox.addEventListener("change", () => {
      skills[index].done = checkbox.checked;
      saveSkills();
    });

    item.append(checkbox, label);
    list.appendChild(item);
  });

  const completed = skills.filter(s => s.done).length;
  const percent = skills.length
    ? Math.round(completed / skills.length * 100)
    : 0;

  $("progressNumber").textContent = percent + "%";

  $("progressCircle").style.background =
    `radial-gradient(closest-side,#0b3454 83%,transparent 85%),
     conic-gradient(#7ce8ff ${percent}%,#ffffff20 0)`;

  $("progressTitle").textContent =
    skills.length ? "Ты уже движешься вперёд!" : "Твой путь начинается";

  $("progressCaption").textContent =
    `${completed} из ${skills.length} шагов выполнено`;
}

function saveSkills() {
  localStorage.setItem(
    "regionXSkills",
    JSON.stringify(skills)
  );

  renderSkills();
}

$("addSkill").addEventListener("click", () => {
  const name = $("skillInput").value.trim();

  if (!name) return;

  skills.push({
    name,
    done: false
  });

  $("skillInput").value = "";
  saveSkills();
  toast("Новый шаг добавлен!");
});

renderSkills();

// Reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".section").forEach(section => {
  section.classList.add("reveal");
  observer.observe(section);
});
// MAP RESIZE FIX — iPad / mobile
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

const mapFrame = document.querySelector(".map-frame");

if (mapFrame && window.ResizeObserver) {
  const mapResizeObserver = new ResizeObserver(() => {
    refreshMapSize();
  });

  mapResizeObserver.observe(mapFrame);
}

// Обновляем размеры карты после полной загрузки страницы
window.addEventListener("load", refreshMapSize);
