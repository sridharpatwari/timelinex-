from gtts import gTTS
import os
import uuid

class AudioGenerator:
    def generate_audio(self, text, save_dir="outputs_audio"):
        os.makedirs(save_dir, exist_ok=True)
        path = os.path.join(save_dir, f"{uuid.uuid4()}.mp3")

        tts = gTTS(text=text, lang="en")
        tts.save(path)
        return path
