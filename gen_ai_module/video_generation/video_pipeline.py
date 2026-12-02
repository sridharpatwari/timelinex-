import os
import json
import imageio
from diffusers import CogVideoXPipeline
import torch

# CPU model
pipe = CogVideoXPipeline.from_pretrained(
    "THUDM/CogVideoX-2B",
    torch_dtype=torch.float32
).to("cpu")


# =====================================================
def load_dataset(dataset_path):
    with open(dataset_path, "r", encoding="utf-8") as f:
        return json.load(f)


# =====================================================
def generate_video(prompt, output_path):
    print("🎬 Generating video (CPU slow ~50–120 sec)...")

    frames = pipe(prompt).frames
    imageio.mimsave(output_path, frames, fps=8)

    print(" → Video saved:", output_path)
    return output_path


# =====================================================
def run_video_pipeline(theme_idx, subtheme_idx, dataset_path, output_base):
    dataset = load_dataset(dataset_path)

    theme_name = list(dataset["themes"].keys())[theme_idx]
    subtheme = dataset["themes"][theme_name]["subthemes"][subtheme_idx]
    events = subtheme["events"]

    print("\n🎬 VIDEO GENERATION PIPELINE")
    print("Theme:", theme_name)
    print("Subtheme:", subtheme["name"])
    print("Total events:", len(events))

    for event in events:
        print(f"\n🎞 Creating video for event: {event}")

        prompt = f"A dramatic cinematic shot of soldiers marching toward a fort during an ancient Indian war, dust clouds, sunset lighting, slow camera movement."


        save_folder = os.path.join(
            output_base,
            theme_name.replace(" ", "_"),
            subtheme["name"].replace(" ", "_"),
            event.replace(" ", "_"),
            "video"
        )
        os.makedirs(save_folder, exist_ok=True)

        output_file = os.path.join(save_folder, "video.mp4")
        generate_video(prompt, output_file)

    print("\n🎉 All event videos generated successfully!")
