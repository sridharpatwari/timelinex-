import os
import json
from gen_ai_module.text_generation.gemini_generator import GeminiGenerator
from gtts import gTTS

# =====================================================
# SETTINGS — Change these 3 indexes to generate
# =====================================================
SELECTED_THEME = 1
SELECTED_SUBTHEME = 3
SELECTED_EVENT = 0

# =====================================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "dataset.json")
OUTPUT_DIR = os.path.join(BASE_DIR, "..", "outputs")

# =====================================================
def load_dataset():
    with open(DATASET_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

# =====================================================
def display_dataset(dataset):
    print("\n=============== ALL THEMES ===============\n")

    themes = list(dataset["themes"].items())

    for i, (theme_name, theme_data) in enumerate(themes):
        print(f"{i}. THEME: {theme_name}")

        for j, sub in enumerate(theme_data["subthemes"]):
            print(f"    {i}.{j} SUBTHEME: {sub['name']}")

            for k, ev in enumerate(sub["events"]):
                print(f"        {i}.{j}.{k} EVENT: {ev}")

        print("\n")

# =====================================================
def save_output(theme, subtheme, event, text):
    folder = os.path.join(
        OUTPUT_DIR,
        theme.replace(" ", "_"),
        subtheme.replace(" ", "_"),
        event.replace(" ", "_")
    )

    os.makedirs(folder, exist_ok=True)

    # Save text
    text_path = os.path.join(folder, "description.txt")
    with open(text_path, "w", encoding="utf-8") as f:
        f.write(text)

    # Save audio
    audio_path = os.path.join(folder, "audio.mp3")
    tts = gTTS(text)
    tts.save(audio_path)

    print(f"\n📁 Saved description: {text_path}")
    print(f"🔉 Saved audio:      {audio_path}\n")

# =====================================================
def main():
    dataset = load_dataset()

    display_dataset(dataset)

    theme_name = list(dataset["themes"].keys())[SELECTED_THEME]
    theme_data = dataset["themes"][theme_name]

    subtheme = theme_data["subthemes"][SELECTED_SUBTHEME]

    # 🔥 NEW: Extract ALL EVENTS for the subtheme
    events = subtheme["events"]

    print("\n🎯 Generating for:")
    print("Theme:", theme_name)
    print("Subtheme:", subtheme["name"])
    print("Total Events in Subtheme:", len(events))

    # INIT GEMINI
    generator = GeminiGenerator()

    # 🔥 NEW: Loop through ALL events
    for event in events:
        print(f"\n🧠 Generating story for event: {event}")

        prompt = f"""
Write a clear, powerful, and well-structured story-style explanation of the historical event ‘{event}’. Focus only on the most important details—its background, key characters, major actions, turning points, and overall impact—while keeping the narration simple and engaging for students. Avoid unnecessary descriptions or long filler and instead highlight the core events that shaped the story. Maintain a smooth flow from beginning to end, showing how the situation started, how it developed, and how it finally concluded. End the explanation with a strong, meaningful closing that clearly tells why this event mattered in history and what lasting change it brought.
"""

        # Generate story (same as before)
        text = generator.generate(prompt, max_words=1000)

        print("\n===== GENERATED TEXT =====\n")
        print(text)
        print("\n==============================\n")

        # Save text + audio for this event
        save_output(theme_name, subtheme["name"], event, text)

    print("\n🎉 ALL EVENTS IN SUBTHEME GENERATED SUCCESSFULLY!\n")


# =====================================================
if __name__ == '__main__':
    main()
