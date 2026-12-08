"""
Bayana website chatbot — FastAPI backend (deploy on Railway).
Uses Google's Gemini API free tier. Settings come from environment variables:
  GEMINI_API_KEY   (required)  key from https://aistudio.google.com/apikey
  GEMINI_MODEL     (optional)  default: gemini-flash-lite-latest
  ALLOWED_ORIGINS  (optional)  comma-separated, default: the bayana.ae domains
"""
import os
import time
from collections import defaultdict, deque

import httpx
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from knowledge import CONTACT_PAGE, PHONE, SYSTEM_PROMPT, WELCOME, WHATSAPP

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-flash-lite-latest")
ALLOWED_ORIGINS = [o.strip() for o in os.getenv(
    "ALLOWED_ORIGINS", "https://www.bayana.ae,https://bayana.ae"
).split(",") if o.strip()]

MAX_MESSAGE_CHARS = 600      # longest message a visitor can send
MAX_HISTORY = 10             # messages of history sent to the AI
CONTACT_AFTER = 5            # show contact buttons after this many visitor messages anyway
RATE_LIMIT = 20              # messages per visitor (IP) ...
RATE_WINDOW = 10 * 60        # ... per 10 minutes

FALLBACK = "Sorry, I can't answer right now. Our team will be happy to help you directly."

app = FastAPI(title="Bayana chatbot", docs_url=None, redoc_url=None)
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["POST", "GET"],
    allow_headers=["Content-Type"],
)

_hits: dict[str, deque] = defaultdict(deque)


def rate_limited(ip: str) -> bool:
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


class Msg(BaseModel):
    role: str = Field(pattern="^(user|assistant)$")
    content: str = Field(max_length=4000)


class ChatIn(BaseModel):
    messages: list[Msg] = Field(min_length=1, max_length=40)


@app.get("/")
def health():
    return {"ok": True, "welcome": WELCOME}


@app.post("/chat")
async def chat(body: ChatIn, request: Request):
    ip = (request.headers.get("x-forwarded-for") or request.client.host or "?").split(",")[0].strip()
    if rate_limited(ip):
        raise HTTPException(429, "Too many messages. Please wait a few minutes or contact us on WhatsApp.")

    last = body.messages[-1]
    if last.role != "user" or not last.content.strip():
        raise HTTPException(400, "Last message must be from the user.")
    if len(last.content) > MAX_MESSAGE_CHARS:
        raise HTTPException(400, f"Please keep your message under {MAX_MESSAGE_CHARS} characters.")

    user_turns = sum(1 for m in body.messages if m.role == "user")
    contact = {"phone": PHONE, "whatsapp": WHATSAPP, "contact_page": CONTACT_PAGE}

    if not GEMINI_API_KEY:
        return {"reply": FALLBACK, "show_contact": True, "contact": contact}

    contents = [
        {"role": "model" if m.role == "assistant" else "user", "parts": [{"text": m.content[:MAX_MESSAGE_CHARS * 2]}]}
        for m in body.messages[-MAX_HISTORY:]
    ]
    while contents and contents[0]["role"] != "user":  # Gemini wants the chat to start with the user
        contents.pop(0)

    payload = {
        "system_instruction": {"parts": [{"text": SYSTEM_PROMPT}]},
        "contents": contents,
        "generationConfig": {"temperature": 0.3, "maxOutputTokens": 400},
    }
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{GEMINI_MODEL}:generateContent"
    try:
        async with httpx.AsyncClient(timeout=25) as client:
            r = await client.post(url, json=payload, headers={"x-goog-api-key": GEMINI_API_KEY})
        r.raise_for_status()
        data = r.json()
        reply = "".join(p.get("text", "") for p in data["candidates"][0]["content"]["parts"]).strip()
    except Exception as e:  # free-tier limit reached, timeout, blocked answer, etc.
        print("Gemini error:", repr(e)[:300], flush=True)
        return {"reply": FALLBACK, "show_contact": True, "contact": contact}

    show_contact = "[CONTACT]" in reply or user_turns >= CONTACT_AFTER
    reply = reply.replace("[CONTACT]", "").strip() or FALLBACK
    return {"reply": reply, "show_contact": show_contact, "contact": contact}
