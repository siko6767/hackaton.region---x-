import os
from typing import List, Literal

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI

app = FastAPI(title="REGION X API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

API_KEY = os.getenv("OPENAI_API_KEY")
MODEL = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")

client = OpenAI(api_key=API_KEY) if API_KEY else None


class RouteRequest(BaseModel):
    city: str
    interest: str
    about: str = ""


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    city: str = "Не указан"
    history: List[ChatMessage]


def ask_ai(prompt: str) -> str:
    if client is None:
        raise HTTPException(
            status_code=503,
            detail="AI API key is not configured on the server."
        )

    try:
        response = client.responses.create(
            model=MODEL,
            input=prompt
        )
        return response.output_text

    except Exception:
        raise HTTPException(
            status_code=502,
            detail="AI service is temporarily unavailable."
        )


@app.get("/")
def home():
    return {"message": "REGION X API is running"}


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/api/route")
def create_route(data: RouteRequest):
    prompt = f"""
Ты — REGION X, образовательный AI Mentor для школьников Казахстана.

Помоги подростку исследовать профессиональные направления и
составить реалистичный план развития.

Город: {data.city}
Интерес: {data.interest}
Дополнительная информация: {data.about}

Правила:
- Отвечай на русском языке.
- Не обещай трудоустройство или гарантированные возможности.
- Не выдумывай реальные вакансии, организации, программы,
  контакты или дедлайны.
- Предлагай безопасные и доступные школьнику шаги.
- Не проси личные данные.
- Учитывай, что возможности в городе нужно проверять отдельно.

Верни ответ строго в JSON:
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

    import json

    result = ask_ai(prompt)

    try:
        start = result.find("{")
        end = result.rfind("}") + 1
        return json.loads(result[start:end])
    except Exception:
        raise HTTPException(
            status_code=502,
            detail="AI returned an invalid response format."
        )


@app.post("/api/chat")
def chat(data: ChatRequest):
    conversation = "\n".join(
        f"{message.role}: {message.content[:1200]}"
        for message in data.history[-12:]
    )

    prompt = f"""
Ты — REGION X Mentor, помощник по образованию, профессиям,
проектам и развитию регионов Казахстана.

Город пользователя: {data.city}

Отвечай на русском языке, дружелюбно и понятно.
Помогай школьнику находить интересы, развивать навыки,
придумывать проекты и планировать следующие шаги.

Не выдумывай реальные вакансии, контакты, гранты,
организации, дедлайны или программы.
Если не знаешь актуальную информацию, честно скажи,
что её нужно проверить у организатора.
Не проси адрес, телефон, название школы или другие
персональные данные.

История разговора:
{conversation}

Ответь на последнее сообщение пользователя.
"""

    return {"answer": ask_ai(prompt)}
