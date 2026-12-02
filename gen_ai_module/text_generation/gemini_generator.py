import requests
import json

class GeminiGenerator:
    def __init__(self):
        print("🔗 Initializing Gemini model...")

        self.api_key = "AIzaSyD6NZkA2w0l3j3X8IpljK-Egws2A_HxbS4"

        # Use the 2.0 Flash model (stable, returns text properly)
        self.model = "models/gemini-2.0-flash"

        self.url = (
            f"https://generativelanguage.googleapis.com/v1/"
            f"{self.model}:generateContent?key={self.api_key}"
        )

    def generate(self, prompt, max_words=1500):

        payload = {
            "contents": [
                {
                    "role": "user",
                    "parts": [
                        {"text": prompt}
                    ]
                }
            ],
            "generationConfig": {
                "maxOutputTokens": max_words,
                "temperature": 0.7
            }
        }

        response = requests.post(self.url, json=payload)

        print("\n===== RAW API RESPONSE =====\n")
        print(response.text)
        print("\n===========================\n")

        if response.status_code != 200:
            raise Exception(f"Gemini API Error: {response.text}")

        data = response.json()

        try:
            return data["candidates"][0]["content"]["parts"][0]["text"]
        except:
            return None
