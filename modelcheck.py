# import google.generativeai as genai

# genai.configure(api_key="AIzaSyDJUWkrLRTnf2xiigRWtwRhtPE2HF7Gi6M")

# models = genai.list_models()

# print("\n=== AVAILABLE MODELS FOR YOUR ACCOUNT ===\n")
# for m in models:
#     print(m.name)
import google.generativeai as genai

genai.configure(api_key="AIzaSyDJUWkrLRTnf2xiigRWtwRhtPE2HF7Gi6M")

model = genai.GenerativeModel("models/gemini-2.5-flash")
res = model.generate_content("Explain Mauryan Empire in 5 lines")

print(res.text)
