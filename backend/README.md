# REGION X Backend


# REGION X — YouthEra Hackathon 2026

Репозиторий команды **Tygerbyte** для YouthEra Hackathon 2026.

## О проекте

**REGION X** — платформа, которая помогает школьникам и студентам увидеть возможности для учёбы, карьеры и развития в регионах Казахстана.

Пользователь выбирает город и свои интересы, после чего получает персональный маршрут развития с помощью AI. Наша цель — показать молодёжи, что для успешного будущего необязательно уезжать из родного региона.

Первый регион, на котором мы сосредоточились, — Усть-Каменогорск.

## Демо

- Сайт:(https://siko6767.github.io/hackaton.region---x-/frontend/index.html?utm_source=chatgpt.com#quickStart)
- Видео-демонстрация: https://drive.google.com/drive/folders/1OcZBImb3cLJ1cuiVmGHbl223mTExyMNw
- Презентация: https://drive.google.com/drive/folders/1OcZBImb3cLJ1cuiVmGHbl223mTExyMNw

## Стек

**Frontend:**
- HTML
- CSS
- JavaScript
- Leaflet.js

**Backend:**
- Python
- FastAPI
- Google Gemini API

**Deployment:**
- Render

## Как запустить

### 1. Клонирование репозитория

```bash
git clone https://github.com/siko6767/hackaton.region--x.git
cd hackaton.region--x
```

### 2. Запуск Backend

```bash
cd backend
pip install -r requirements.txt
```

Создайте файл `.env` и добавьте:

```env
GEMINI_API_KEY=your_api_key
```

Запустите сервер:

```bash
uvicorn main:app --reload
```

### 3. Запуск Frontend

Откройте папку `frontend` в VS Code и запустите `index.html` через Live Server.

## Переменные окружения

Для работы AI-функций требуется `GEMINI_API_KEY`.

Настоящие API-ключи не должны публиковаться в репозитории.

## Структура проекта

```text
REGION-X/
│
├── backend/
│   ├── README.md
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── docs/
│   ├── presentation.pdf
│   ├── research.pdf
│   ├── user-interviews.pdf
│   └── user-testing.pdf
│
├── index.html
└── README.md
```

## Команда

**Tygerbyte**

- Акнур Мухаметкали — Team Lead
- Айзере Жумакан — Developer
- Алина Махатаева — Research / Design

