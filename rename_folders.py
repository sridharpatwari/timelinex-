import os
import re
import shutil

# ============================
# CONFIG
# ============================
OUTPUTS_PATH = r"D:\timelinex\backend\static\outputs"

def clean_name(name: str) -> str:
    """
    CLEAN folder names safely:
    - Replace spaces with underscores
    - Replace '&' with '_&_'
    - Remove (, ), ', ", commas
    - Replace multiple underscores with one
    """
    name = name.replace(" ", "_")
    name = name.replace("&", "_&_")
    name = re.sub(r"[()\',]", "", name)
    name = name.replace("__", "_")
    name = name.strip("_")
    return name


def ensure_subfolders(event_path):
    """Ensure images/ and videos/ exist for the event."""
    img_path = os.path.join(event_path, "images")
    vid_path = os.path.join(event_path, "videos")

    if not os.path.exists(img_path):
        os.makedirs(img_path)

    if not os.path.exists(vid_path):
        os.makedirs(vid_path)

    # Move misplaced media into correct folder
    for item in os.listdir(event_path):
        if item.lower().endswith(("png", "jpg", "jpeg", "webp")):
            shutil.move(os.path.join(event_path, item), img_path)
        if item.lower().endswith(("mp4", "mov", "webm")):
            shutil.move(os.path.join(event_path, item), vid_path)


def fix_output_structure():
    """MAIN FIX FUNCTION"""
    for theme in os.listdir(OUTPUTS_PATH):
        theme_path = os.path.join(OUTPUTS_PATH, theme)

        if not os.path.isdir(theme_path):
            continue

        # === Clean theme folder ===
        clean_theme = clean_name(theme)
        clean_theme_path = os.path.join(OUTPUTS_PATH, clean_theme)

        if clean_theme_path != theme_path:
            os.rename(theme_path, clean_theme_path)
            theme_path = clean_theme_path
            print(f"[THEME] {theme}  →  {clean_theme}")

        # === Subthemes ===
        for subtheme in os.listdir(theme_path):
            sub_path = os.path.join(theme_path, subtheme)

            if not os.path.isdir(sub_path):
                continue

            clean_sub = clean_name(subtheme)
            clean_sub_path = os.path.join(theme_path, clean_sub)

            if clean_sub_path != sub_path:
                os.rename(sub_path, clean_sub_path)
                sub_path = clean_sub_path
                print(f"  [SUBTHEME] {subtheme}  →  {clean_sub}")

            # === Events ===
            for event in os.listdir(sub_path):
                event_path = os.path.join(sub_path, event)

                if not os.path.isdir(event_path):
                    continue

                clean_event = clean_name(event)
                clean_event_path = os.path.join(sub_path, clean_event)

                if clean_event_path != event_path:
                    os.rename(event_path, clean_event_path)
                    event_path = clean_event_path
                    print(f"    [EVENT] {event}  →  {clean_event}")

                # === Ensure required folders exist ===
                ensure_subfolders(event_path)


if __name__ == "__main__":
    print("🔧 Fixing all theme/subtheme/event folders...")
    fix_output_structure()
    print("✅ All folders cleaned and standardized!")
