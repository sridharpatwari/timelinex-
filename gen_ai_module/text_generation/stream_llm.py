import os
import uuid
import asyncio
import traceback
import time

import google.generativeai as genai
import edge_tts
from gtts import gTTS
from google.api_core.exceptions import ResourceExhausted

# =========================================================
# CONFIGURATION (API KEY SET DIRECTLY)
# =========================================================

GEMINI_API_KEY = "AIzaSyDJUWkrLRTnf2xiigRWtwRhtPE2HF7Gi6M"
genai.configure(api_key=GEMINI_API_KEY)

# ✅ Supported & stable model
MODEL_NAME = "models/gemini-flash-latest"

OUTPUT_DIR = "outputs_audio"
os.makedirs(OUTPUT_DIR, exist_ok=True)

# =========================================================
# CACHE + COOLDOWN (VERY IMPORTANT)
# =========================================================

CACHE = {}              # event -> generated text
LAST_CALL_TIME = 0
COOLDOWN_SECONDS = 60   # Gemini free-tier safety

# =========================================================
# FALLBACK STORY
# =========================================================
def fallback_story(event: str) -> str:
    return (
        f"{event} is an important event in history.\n\n"
        "The AI service is currently busy or has reached its free usage limit.\n\n"
        "Please wait for a short time and try again."
    )

# =========================================================
# TEXT GENERATION USING GEMINI (SAFE)
# =========================================================
def generate_full_text(event: str) -> str:
    global LAST_CALL_TIME

    # 1️⃣ Return cached result (no Gemini call)
    if event in CACHE:
        print("✅ Using cached content")
        return CACHE[event]

    # 2️⃣ Cooldown check
    now = time.time()
    if now - LAST_CALL_TIME < COOLDOWN_SECONDS:
        wait = int(COOLDOWN_SECONDS - (now - LAST_CALL_TIME))
        return (
            "Please wait for a moment before generating another story.\n\n"
            f"Try again in {wait} seconds."
        )

    prompt = f"""
Write a clear, simple, student-friendly explanation of the following
historical event.

Style:
- Storytelling tone
- Simple Indian English
- Smooth flow
- No headings
- No bullet points
- Short paragraphs with blank lines
- Around 300–400 words

Event: {event}
"""

    try:
        LAST_CALL_TIME = time.time()

        model = genai.GenerativeModel(MODEL_NAME)
        response = model.generate_content(prompt)

        text = getattr(response, "text", "").strip()
        if not text:
            return fallback_story(event)

        # Normalize formatting
        text = text.replace("\r\n", "\n").replace("\r", "\n")
        while "\n\n\n" in text:
            text = text.replace("\n\n\n", "\n\n")

        # 3️⃣ Save to cache
        CACHE[event] = text

        return text

    except ResourceExhausted:
        return (
            "AI free limit reached.\n\n"
            "Please wait for one minute and try again."
        )

    except Exception:
        print("❌ Gemini text generation failed:")
        traceback.print_exc()
        return fallback_story(event)

# =========================================================
# AUDIO GENERATION (EDGE-TTS → gTTS)
# =========================================================
async def generate_audio_async(text: str) -> str | None:
    filename = f"{uuid.uuid4()}.mp3"
    filepath = os.path.join(OUTPUT_DIR, filename)

    try:
        tts = edge_tts.Communicate(
            text=text,
            voice="en-IN-NeerjaNeural"
        )
        await tts.save(filepath)
        print("✅ Edge-TTS audio generated")
        return filename

    except Exception as e:
        print("⚠️ Edge-TTS failed, using gTTS:", e)

    try:
        gtts = gTTS(text=text, lang="en")
        gtts.save(filepath)
        print("✅ gTTS audio generated")
        return filename

    except Exception as e:
        print("❌ gTTS failed:", e)
        return None


def generate_audio(text: str) -> str | None:
    return asyncio.run(generate_audio_async(text))

# =========================================================
# STREAM TEXT + AUDIO (FOR FLASK)
# =========================================================
def stream_text_and_audio(event: str):
    """
    TEXT::<paragraph>
    AUDIO::/audio/<filename>.mp3
    """

    full_text = generate_full_text(event)

    for line in full_text.split("\n"):
        line = line.strip()
        if line:
            yield f"TEXT::{line}\n"

    audio_file = generate_audio(full_text)
    if audio_file:
        yield f"AUDIO::/audio/{audio_file}\n"
    else:
        yield "TEXT::(Audio could not be generated.)\n"
