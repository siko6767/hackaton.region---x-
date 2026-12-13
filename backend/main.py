import json
import logging
import os
import re
from typing import List, Literal
from fastapi.responses import Response

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from google import genai

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("region-x")

app = FastAPI(title="REGION X API", version="2.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

API_KEY = os.getenv("GEMINI_API_KEY", "").strip()
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.1-flash-lite").strip() or "gemini-3.1-flash-lite"
client = genai.Client(api_key=API_KEY) if API_KEY else None


class RouteRequest(BaseModel):
    city: str = Field(min_length=1, max_length=100)
    interest: str = Field(min_length=1, max_length=160)
    about: str = Field(default="", max_length=700)


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=1200)


class ChatRequest(BaseModel):
    city: str = Field(default="Не указан", max_length=100)
    history: List[ChatMessage] = Field(min_length=1, max_length=12)


def ask_ai(prompt: str) -> str:
    if client is None:
        logger.error("GEMINI_API_KEY is missing")
        raise HTTPException(
            status_code=503,
            detail="GEMINI_API_KEY is not configured in Render environment variables."
        )

    try:
        response = client.models.generate_content(
            model=MODEL,
            contents=prompt,
            config={"temperature": 0.35},
        )

        answer = getattr(response, "text", None)

        if not answer or not answer.strip():
            raise ValueError("Gemini returned an empty response")

        return answer.strip()

    except HTTPException:
        raise

    except Exception as error:
        logger.exception("Gemini request failed: %s", type(error).__name__)
        raise HTTPException(
            status_code=502,
            detail=f"Gemini request failed: {type(error).__name__}"
        ) from error


def extract_json(text: str) -> dict:
    cleaned = re.sub(
        r"^```(?:json)?\s*|\s*```$",
        "",
        text.strip(),
        flags=re.IGNORECASE
    )

    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass

    start = cleaned.find("{")
    end = cleaned.rfind("}")

    if start < 0 or end <= start:
        raise ValueError("JSON object not found")

    parsed = json.loads(cleaned[start:end + 1])

    if not isinstance(parsed, dict):
        raise ValueError("Expected a JSON object")

    return parsed


@app.get("/")
def home():
    return {
        "message": "REGION X API is running",
        "model": MODEL
    }


@app.get("/health")
def health():
    return {
        "status": "ok",
        "provider": "Gemini",
        "model": MODEL,
        "api_key_configured": bool(API_KEY)
    }


@app.post("/api/route")
def create_route(data: RouteRequest):
    prompt = f"""
Ты — REGION X, образовательный AI Mentor для школьников Казахстана.
Помоги исследовать направления и составить реалистичный план развития.

Город: {data.city}
Интерес: {data.interest}
Дополнительная информация: {data.about or 'Не указана'}

Правила:
- Отвечай на русском языке, ясно и конкретно.
- Не обещай трудоустройство или гарантированные возможности.
- Не выдумывай вакансии, организации, контакты, программы или дедлайны.
- Предлагай безопасные и доступные школьнику учебные шаги.
- Не проси личные данные.
- Учитывай, что возможности в городе нужно проверять отдельно.

Верни только JSON без Markdown в формате:
{{
  "title": "Краткий заголовок",
  "directions": "Подходящие направления",
  "skills": "Навыки для развития",
  "first_step": "Конкретный первый шаг",
  "week_plan": [
    "День 1: ...",
    "День 2: ...",
    "День 3: ...",
    "День 4: ...",
    "День 5: ...",
    "День 6: ...",
    "День 7: ..."
  ]
}}
"""

    result = ask_ai(prompt)

    try:
        data_out = extract_json(result)

        week_plan = data_out.get("week_plan", [])

        if not isinstance(week_plan, list):
            week_plan = [str(week_plan)] if week_plan else []

        return {
            "title": str(data_out.get("title", "Твой маршрут развития")),
            "directions": str(data_out.get("directions", "")),
            "skills": str(data_out.get("skills", "")),
            "first_step": str(data_out.get("first_step", "")),
            "week_plan": [str(item) for item in week_plan[:7]],
        }

    except Exception as error:
        logger.exception("Gemini route response could not be parsed")
        raise HTTPException(
            status_code=502,
            detail="AI вернул ответ в неожиданном формате. Попробуй ещё раз."
        ) from error


@app.post("/api/chat")
def chat(data: ChatRequest):
    conversation = "\n".join(
        f"{message.role}: {message.content}"
        for message in data.history[-12:]
    )

    prompt = f"""
Ты — REGION X Mentor, помощник по образованию, профессиям,
школьным проектам и развитию регионов Казахстана.

Город пользователя: {data.city}

Отвечай на русском языке, дружелюбно и понятно. Помогай школьнику
находить интересы, развивать навыки, придумывать учебные проекты
и планировать следующие шаги.

Не выдумывай реальные вакансии, контакты, гранты, организации,
дедлайны или программы.

Не проси адрес, телефон, название школы или другие персональные данные.

Если нужна актуальная информация, поясни, что её надо проверить
у организатора.

История разговора:
{conversation}

Ответь на последнее сообщение пользователя.
"""

    return {
        "answer": ask_ai(prompt)
    }
@app.api_route("/", methods=["GET", "HEAD"])
def home():
    return {
        "message": "REGION X API is running",
        "model": MODEL
    }
