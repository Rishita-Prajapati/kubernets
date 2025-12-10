from flask import Flask, jsonify
from flask_cors import CORS
import random
import time

app = Flask(__name__)
CORS(app)

@app.route('/api/services')
def get_services():
    services = [
        {
            'id': 'music-api',
            'name': 'Music API',
            'status': 'running',
            'cpu': random.randint(50, 90),
            'memory': random.randint(60, 95),
            'requests': random.randint(1000, 2000)
        },
        {
            'id': 'spotify-connector', 
            'name': 'Spotify Connector',
            'status': 'running',
            'cpu': random.randint(30, 70),
            'memory': random.randint(40, 80),
            'requests': random.randint(500, 1500)
        }
    ]
    return jsonify(services)

@app.route('/api/recommend')
def recommend():
    time.sleep(2)  # Simulate processing
    return jsonify({
        'recommendations': [
            {'name': 'Song 1', 'artist': 'Artist 1'},
            {'name': 'Song 2', 'artist': 'Artist 2'}
        ]
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)