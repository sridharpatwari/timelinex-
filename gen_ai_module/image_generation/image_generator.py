import os
import uuid
import torch
from diffusers import StableDiffusionPipeline
from PIL import Image

class CPUImageGenerator:
    def __init__(self):
        print("📥 Loading Stable Diffusion v1.5 on CPU... This may take ~30 seconds.")

        model_id = "runwayml/stable-diffusion-v1-5"

        self.pipe = StableDiffusionPipeline.from_pretrained(
            model_id,
            torch_dtype=torch.float32
        ).to("cpu")

        # Reduce RAM usage on CPU
        self.pipe.enable_attention_slicing()

        print("✅ Stable Diffusion Loaded (CPU Mode)")

    def generate_images(self, prompt, output_folder, count=5):
        """
        Generate multiple images and store inside output_folder.
        """
        os.makedirs(output_folder, exist_ok=True)

        print(f"\n🎨 Generating {count} images for prompt:")
        print(prompt)

        saved_paths = []

        for i in range(count):
            print(f"🖼️ Creating image {i+1}/{count}...")

            image = self.pipe(
                prompt,
                num_inference_steps=25,
                guidance_scale=7.5,
                height=512,
                width=512
            ).images[0]

            file_path = os.path.join(output_folder, f"{uuid.uuid4()}.png")
            image.save(file_path)
            saved_paths.append(file_path)

            print(f"✔ Saved: {file_path}")

        return saved_paths
