import spotipy
from spotipy.oauth2 import SpotifyClientCredentials
import pandas as pd
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

def setup_spotify_working():
    """Setup Spotify with proper error handling"""
    try:
        # Set your credentials here
        client_id = "your_client_id_here"
        client_secret = "your_client_secret_here"
        
        sp = spotipy.Spotify(auth_manager=SpotifyClientCredentials(
            client_id=client_id,
            client_secret=client_secret
        ))
        return sp
    except Exception as e:
        print(f"Spotify setup failed: {e}")
        return None

def get_new_recommendations(input_songs, data, n_recommendations=10):
    """Get new song recommendations using Spotify API"""
    
    # Step 1: Find similar songs in your dataset
    feature_cols = ['acousticness', 'danceability', 'energy', 'instrumentalness', 
                   'liveness', 'loudness', 'speechiness', 'tempo', 'valence']
    
    # Get features of input songs from dataset
    input_features = []
    for song in input_songs:
        matches = data[
            (data['name'].str.lower() == song['name'].lower()) & 
            (data['year'] == song['year'])
        ]
        if len(matches) > 0:
            input_features.append(matches[feature_cols].iloc[0].values)
    
    if not input_features:
        print("No input songs found in dataset")
        return []
    
    # Calculate average features of input songs
    avg_features = np.mean(input_features, axis=0)
    
    # Find similar songs in dataset
    dataset_features = data[feature_cols].values
    similarities = cosine_similarity([avg_features], dataset_features)[0]
    
    # Get top similar songs
    similar_indices = similarities.argsort()[-50:][::-1]  # Top 50 similar
    similar_songs = data.iloc[similar_indices]
    
    # Step 2: Use Spotify API to find new songs
    sp = setup_spotify_working()
    if sp is None:
        print("Using dataset recommendations only")
        return similar_songs[['name', 'artists', 'year']].head(n_recommendations)
    
    new_recommendations = []
    
    # Search for recommendations based on similar artists and genres
    for _, song in similar_songs.head(20).iterrows():
        try:
            # Search for recommendations using artist
            results = sp.recommendations(
                seed_artists=[],
                seed_tracks=[],
                seed_genres=['pop'],  # You can customize this
                limit=5,
                target_acousticness=avg_features[0],
                target_danceability=avg_features[1],
                target_energy=avg_features[2],
                target_valence=avg_features[8]
            )
            
            for track in results['tracks']:
                new_recommendations.append({
                    'name': track['name'],
                    'artists': ', '.join([artist['name'] for artist in track['artists']]),
                    'year': int(track['album']['release_date'][:4]),
                    'popularity': track['popularity'],
                    'preview_url': track['preview_url']
                })
                
        except Exception as e:
            print(f"Error getting recommendations: {e}")
            continue
            
        if len(new_recommendations) >= n_recommendations:
            break
    
    # Remove duplicates and return
    df_recommendations = pd.DataFrame(new_recommendations)
    if len(df_recommendations) > 0:
        df_recommendations = df_recommendations.drop_duplicates(subset=['name', 'artists'])
        return df_recommendations.head(n_recommendations)
    else:
        print("No new recommendations found, using dataset")
        return similar_songs[['name', 'artists', 'year']].head(n_recommendations)

# Example usage:
# input_songs = [{'name': 'Shape of You', 'year': 2017}]
# recommendations = get_new_recommendations(input_songs, data)
# print(recommendations)