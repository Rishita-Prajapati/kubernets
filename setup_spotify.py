import os

# Replace with your actual Spotify credentials
SPOTIFY_CLIENT_ID = "your_client_id_here"
SPOTIFY_CLIENT_SECRET = "your_client_secret_here"

# Set environment variables
os.environ["SPOTIFY_CLIENT_ID"] = SPOTIFY_CLIENT_ID
os.environ["SPOTIFY_CLIENT_SECRET"] = SPOTIFY_CLIENT_SECRET

print("Spotify credentials set!")
print(f"Client ID: {SPOTIFY_CLIENT_ID[:8]}...")