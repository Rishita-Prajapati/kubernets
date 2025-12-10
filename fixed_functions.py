def get_song_data(song, spotify_data):
    """Fixed version with proper error handling"""
    try:
        # Filter the data
        matches = spotify_data[
            (spotify_data['name'] == song['name']) & 
            (spotify_data['year'] == song['year'])
        ]
        
        # Check if any matches found
        if len(matches) == 0:
            print(f"No match found for: {song['name']} ({song['year']})")
            return None
        
        # Return first match
        return matches.iloc[0]
        
    except Exception as e:
        print(f"Error processing song {song.get('name', 'Unknown')}: {e}")
        return None

def find_song(name, year):
    """Simplified version that doesn't use Spotify API"""
    # Since Spotify API is failing, return None or use existing data
    print(f"Skipping Spotify API for: {name} ({year})")
    return None

# Alternative: Use only your existing dataset
def recommend_songs_simple(song_list, spotify_data, n_songs=10):
    """Recommendation without Spotify API calls"""
    metadata_cols = ['name', 'year', 'artists']
    song_dict = {}
    
    for i, song in enumerate(song_list):
        try:
            # Try to find song in existing data
            song_data = get_song_data(song, spotify_data)
            if song_data is not None:
                song_dict[i] = song_data
        except Exception as e:
            print(f"Skipping song due to error: {e}")
            continue
    
    if not song_dict:
        print("No songs found in dataset")
        return pd.DataFrame()
    
    # Continue with your existing recommendation logic
    # ... rest of your recommendation function
    
    return pd.DataFrame()  # Placeholder