import requests

API_KEY = "AIzaSyD6NZkA2w0l3j3X8IpljK-Egws2A_HxbS4"  # ← put your new key here

url = f"https://generativelanguage.googleapis.com/v1/models?key={API_KEY}"

response = requests.get(url)

print("STATUS:", response.status_code)
print("RESPONSE:\n", response.text)
