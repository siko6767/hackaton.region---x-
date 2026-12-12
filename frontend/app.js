
// ==========================================
// REGION X — MAIN APPLICATION
// ==========================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];



let currentLanguage = "ru";

const languageData = {
  ru: {
    nav1: "Возможности",
    nav2: "Карта",
    nav3: "Задания",
    nav4: "Мой паспорт",
    heroText: "Открывай скрытые возможности своего региона, находи наставников, пробуй профессии и создавай своё будущее."
  },
  kk: {
    nav1: "Мүмкіндіктер",
    nav2: "Карта",
    nav3: "Тапсырмалар",
    nav4: "Менің паспортым",
    heroText: "Өңіріңдегі жасырын мүмкіндіктерді аш, тәлімгерлерді тап, мамандықтарды байқап көр және болашағыңды құр."
  }
};

function changeLanguage() {
  currentLanguage = currentLanguage === "ru" ? "kk" : "ru";

  document.documentElement.lang = currentLanguage;

  $$("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (languageData[currentLanguage][key]) {
      element.textContent = languageData[currentLanguage][key];
    }
  });

  $("#language").textContent =
    currentLanguage === "ru" ? "ҚАЗ" : "РУС";

  renderOpportunities();
  renderPassport();
}

$("#language").addEventListener("click", changeLanguage);




const opportunities = [
  {
    id: 1,
    category: "IT",
    title: "Разработка цифрового продукта",
    titleKk: "Цифрлық өнім әзірлеу",
    description: "Создай идею цифрового продукта и обсуди её с IT-специалистом.",
    descriptionKk: "Цифрлық өнім идеясын жасап, IT маманымен талқыла.",
    organization: "IT Community · DEMO",
    age: ["14-17", "18-22"],
    time: "weekend",
    type: "Практика"
  },
  {
    id: 2,
    category: "business",
    title: "Анализ местного бизнеса",
    titleKk: "Жергілікті бизнесті талдау",
    description: "Найди проблему местного бизнеса и предложи собственное решение.",
    descriptionKk: "Жергілікті бизнестің мәселесін тауып, өз шешіміңді ұсын.",
    organization: "Business Center · DEMO",
    age: ["14-17", "18-22", "23+"],
    time: "any",
    type: "Проект"
  },
  {
    id: 3,
    category: "engineering",
    title: "Инженерная профессиональная проба",
    titleKk: "Инженерлік тәжірибе",
    description: "Познакомься с инженерными профессиями и выполни небольшую задачу.",
    descriptionKk: "Инженерлік мамандықтармен танысып, шағын тапсырма орында.",
    organization: "Engineering Hub · DEMO",
    age: ["14-17", "18-22"],
    time: "weekend",
    type: "Наставник"
  },
  {
    id: 4,
    category: "design",
    title: "Дизайн общественного пространства",
    titleKk: "Қоғамдық кеңістік дизайны",
    description: "Предложи идею улучшения общественного пространства своего города.",
    descriptionKk: "Қалаңдағы қоғамдық кеңістікті жақсарту идеясын ұсын.",
    organization: "Design Community · DEMO",
    age: ["14-17", "18-22", "23+"],
    time: "any",
    type: "Проект"
  },
  {
    id: 5,
    category: "IT",
    title: "Исследование искусственного интеллекта",
    titleKk: "Жасанды интеллектті зерттеу",
    description: "Используй AI-инструменты для решения реальной повседневной проблемы.",
    descriptionKk: "Күнделікті мәселені шешу үшін AI құралдарын қолдан.",
    organization: "AI Education Club · DEMO",
    age: ["14-17", "18-22"],
    time: "weekday",
    type: "Практика"
  },
  {
    id: 6,
    category: "business",
    title: "Встреча с предпринимателем",
    titleKk: "Кәсіпкермен кездесу",
    description: "Узнай, как развивается бизнес в твоём регионе.",
    descriptionKk: "Өңіріңде бизнестің қалай дамып жатқанын біл.",
    organization: "Local Business · DEMO",
    age: ["14-17", "18-22", "23+"],
    time: "weekend",
    type: "Наставник"
  },
  {
    id: 7,
    category: "science",
    title: "Исследовательский проект",
    titleKk: "Зерттеу жобасы",
    description: "Исследуй локальную проблему и предложи научное решение.",
    descriptionKk: "Жергілікті мәселені зерттеп, ғылыми шешім ұсын.",
    organization: "Science Club · DEMO",
    age: ["14-17", "18-22"],
    time: "weekday",
    type: "Исследование"
  },
  {
    id: 8,
    category: "media",
    title: "Медиаистория своего региона",
    titleKk: "Өз өңіріңнің медиа тарихы",
    description: "Создай историю о людях и интересных возможностях своего региона.",
    descriptionKk: "Өңіріңдегі адамдар мен қызықты мүмкіндіктер туралы оқиға жаса.",
    organization: "Media Lab · DEMO",
    age: ["14-17", "18-22", "23+"],
    time: "any",
    type: "Практика"
  }
];

let selectedInterests = new Set(["IT"]);
let activeFilter = "all";
let selectedOpportunity = null;

function calculateMatch(opportunity) {

  const selectedAge = $("#age").value;
  const selectedTime = $("#time").value;

  let score = 0;

  // Interest match: 45 points
  if (selectedInterests.has(opportunity.category)) {
    score += 45;
  }

  // Age compatibility: 25 points
  if (opportunity.age.includes(selectedAge)) {
    score += 25;
  }

  // Time compatibility: 20 points
  if (
    selectedTime === "any" ||
    opportunity.time === "any" ||
    opportunity.time === selectedTime
  ) {
    score += 20;
  }

  // Region profile completed: 10 points
  if ($("#region").value) {
    score += 10;
  }

  return score;
}


function renderOpportunities() {

  const grid = $("#opportunityGrid");

  let filtered = opportunities
    .filter(item =>
      activeFilter === "all" ||
      item.category === activeFilter
    )
    .map(item => ({
      ...item,
      score: calculateMatch(item)
    }))
    .sort((a, b) => b.score - a.score);

  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `
      <p class="empty">
        Пока нет возможностей в этой категории.
      </p>
    `;
    return;
  }

  filtered.forEach(item => {

    const title =
      currentLanguage === "kk"
        ? item.titleKk
        : item.title;

    const description =
      currentLanguage === "kk"
        ? item.descriptionKk
        : item.description;

    const card = document.createElement("article");

    card.className = "card";

    card.innerHTML = `
      <div class="opp-top">
        <span class="eyebrow">${item.category.toUpperCase()}</span>
        <span class="match-score">${item.score}% MATCH</span>
      </div>

      <h3>${escapeHTML(title)}</h3>

      <p>${escapeHTML(description)}</p>

      <div class="opp-meta">
        <span>${escapeHTML(item.organization)}</span>
        <span>${item.type}</span>
      </div>

      <button class="outline" data-open="${item.id}">
        ${currentLanguage === "ru"
          ? "Подробнее / запросить ↗"
          : "Толығырақ / өтінім ↗"}
      </button>
    `;

    grid.appendChild(card);
  });

  $$("[data-open]").forEach(button => {
    button.addEventListener("click", () => {
      openRequest(Number(button.dataset.open));
    });
  });

  $("#mapRegion").textContent =
    $("#region").value.toUpperCase();
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


$$(".chip").forEach(button => {

  button.addEventListener("click", () => {

    const interest = button.dataset.interest;

    button.classList.toggle("active");

    if (button.classList.contains("active")) {
      selectedInterests.add(interest);
    } else {
      selectedInterests.delete(interest);
    }

  });

});

["region", "age", "time"].forEach(id => {
  $("#" + id).addEventListener("change", renderOpportunities);
});

$("#matchBtn").addEventListener("click", () => {

  renderOpportunities();

  $("#discover").scrollIntoView({
    behavior: "smooth"
  });

  showToast(
    currentLanguage === "ru"
      ? "Подбор обновлён по твоим интересам!"
      : "Ұсыныстар қызығушылықтарыңа сай жаңартылды!"
  );

});



$$(".filter").forEach(button => {

  button.addEventListener("click", () => {

    $$(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    activeFilter = button.dataset.filter;

    renderOpportunities();

  });

});


let passport = JSON.parse(
  localStorage.getItem("regionXPassport") || "[]"
);

const questNames = {
  digital: {
    ru: "Разработка цифрового продукта",
    kk: "Цифрлық өнім әзірлеу"
  },
  business: {
    ru: "Анализ местного бизнеса",
    kk: "Жергілікті бизнесті талдау"
  },
  engineering: {
    ru: "Инженерный вызов",
    kk: "Инженерлік тапсырма"
  }
};

function savePassport() {
  localStorage.setItem(
    "regionXPassport",
    JSON.stringify(passport)
  );
}

function renderPassport() {

  const list = $("#skillList");

  $("#skillCount").textContent = passport.length;

  if (passport.length === 0) {
    list.innerHTML = `
      <span class="empty">
        Пока нет добавленных заданий.
      </span>
    `;
    return;
  }

  list.innerHTML = "";

  passport.forEach(skill => {

    const badge = document.createElement("span");

    badge.className = "skill-badge";

    badge.textContent = skill.name + " · " + skill.date;

    list.appendChild(badge);

  });

}

$$(".quest-add").forEach(button => {

  button.addEventListener("click", () => {

    const id = button.dataset.quest;

    const alreadyAdded = passport.some(
      skill => skill.id === id
    );

    if (alreadyAdded) {
      showToast("Это задание уже добавлено!");
      return;
    }

    const name = questNames[id][currentLanguage];

    passport.push({
      id,
      name,
      date: new Date().toLocaleDateString()
    });

    savePassport();
    renderPassport();

    showToast(
      currentLanguage === "ru"
        ? "Добавлено в твой паспорт навыков!"
        : "Дағдылар паспортына қосылды!"
    );

  });

});


const careerRoutes = {

  IT: {
    ru: [
      "Изучи основы программирования и AI.",
      "Создай небольшой цифровой прототип.",
      "Найди местное IT-сообщество или наставника.",
      "Запроси профессиональную пробу."
    ],
    kk: [
      "Бағдарламалау мен AI негіздерін үйрен.",
      "Шағын цифрлық прототип жаса.",
      "Жергілікті IT қауымдастығын немесе тәлімгерді тап.",
      "Кәсіби тәжірибеге өтінім бер."
    ]
  },

  business: {
    ru: [
      "Изучи основы финансов и маркетинга.",
      "Проанализируй местный бизнес.",
      "Поговори с предпринимателем.",
      "Предложи бизнесу свой небольшой проект."
    ],
    kk: [
      "Қаржы мен маркетинг негіздерін үйрен.",
      "Жергілікті бизнесті талда.",
      "Кәсіпкермен сөйлес.",
      "Бизнеске шағын жоба ұсын."
    ]
  },

  engineering: {
    ru: [
      "Выбери инженерное направление.",
      "Создай простой технический прототип.",
      "Найди местного инженера-наставника.",
      "Запроси профессиональную пробу."
    ],
    kk: [
      "Инженерлік бағытты таңда.",
      "Қарапайым техникалық прототип жаса.",
      "Жергілікті инженер-тәлімгерді тап.",
      "Кәсіби тәжірибеге өтінім бер."
    ]
  },

  design: {
    ru: [
      "Изучи основы UX/UI-дизайна.",
      "Создай дизайн местного сервиса.",
      "Получи обратную связь специалиста.",
      "Предложи проект местной организации."
    ],
    kk: [
      "UX/UI дизайнының негіздерін үйрен.",
      "Жергілікті сервис дизайнын жаса.",
      "Маманнан кері байланыс ал.",
      "Жергілікті ұйымға жоба ұсын."
    ]
  }

};

$("#simulateBtn").addEventListener("click", () => {

  const career = $("#career").value;

  const route =
    careerRoutes[career][currentLanguage];

  const card = $("#routeCard");

  card.innerHTML = `
    <span class="eyebrow">YOUR FUTURE ROUTE</span>

    ${route.map((step, index) => `
      <div class="route-step">
        <b>0${index + 1}</b>
        <span>${escapeHTML(step)}</span>
      </div>
    `).join("")}

    <small>
      ${
        currentLanguage === "ru"
          ? "Это рекомендательный маршрут, а не гарантия трудоустройства."
          : "Бұл ұсынылатын бағыт, жұмысқа орналасу кепілдігі емес."
      }
    </small>
  `;

  showToast(
    currentLanguage === "ru"
      ? "Твой карьерный маршрут построен!"
      : "Мансап жолың құрылды!"
  );

});



let requests = JSON.parse(
  localStorage.getItem("regionXRequests") || "[]"
);

function openRequest(id) {

  selectedOpportunity = opportunities.find(
    item => item.id === id
  );

  if (!selectedOpportunity) return;

  $("#requestOpportunity").textContent =
    selectedOpportunity.title +
    " — " +
    selectedOpportunity.organization;

  $("#message").value =
    currentLanguage === "ru"
      ? "Здравствуйте! Хотел(а) бы узнать, можно ли принять участие в этой возможности."
      : "Сәлеметсіз бе! Осы мүмкіндікке қатысуға бола ма?";

  $("#requestDialog").showModal();

}

$("#closeDialog").addEventListener("click", () => {
  $("#requestDialog").close();
});

$("#requestForm").addEventListener("submit", event => {

  event.preventDefault();

  if (!selectedOpportunity) return;

  const request = {
    id: Date.now(),
    opportunityId: selectedOpportunity.id,
    opportunity: selectedOpportunity.title,
    region: $("#region").value,
    contact: $("#contact").value.trim(),
    message: $("#message").value.trim(),
    createdAt: new Date().toISOString(),
    status: "created-locally"
  };

  requests.push(request);

  localStorage.setItem(
    "regionXRequests",
    JSON.stringify(requests)
  );

  $("#requestDialog").close();

  $("#contact").value = "";
  selectedOpportunity = null;

  showToast(
    currentLanguage === "ru"
      ? "Запрос сохранён на этом устройстве."
      : "Өтінім осы құрылғыда сақталды."
  );

});



function showToast(message) {

  const toast = $("#toast");

  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);

}



function initializeApp() {

  renderOpportunities();

  renderPassport();

  $("#mapRegion").textContent =
    $("#region").value.toUpperCase();

  console.log("REGION X successfully initialized.");

}

initializeApp();
