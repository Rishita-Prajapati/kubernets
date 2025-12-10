# Kubernetes Music Recommendation System

A futuristic Kubernetes dashboard for music recommendation system with real-time monitoring and cyberpunk design.

## Features

- **Futuristic UI**: Cyberpunk-themed dashboard with neon colors and glowing effects
- **Real-time Monitoring**: Live metrics for CPU, memory, and pod status
- **Interactive Flow**: Visual representation of microservices processing pipeline
- **Responsive Design**: Works on desktop and mobile devices
- **Music Recommendation**: Simulates ML-powered music recommendation workflow

## Architecture

The system consists of 6 microservices:
1. **User Input** - Song preference collection
2. **API Gateway** - Request routing and validation  
3. **Spotify API** - Music data fetching service
4. **ML Processor** - AI recommendation engine
5. **Cache Layer** - High-speed data caching
6. **Response API** - Final response formatting

## Tech Stack

- **Frontend**: React.js with custom CSS animations
- **Backend**: Simulated microservices architecture
- **Data**: Spotify dataset with 170k+ songs
- **ML**: Python with scikit-learn, pandas, numpy
- **Visualization**: Real-time metrics and animated connections

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- Python 3.11
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Rishita-Prajapati/kubernets.git
cd kubernets
```

2. Install React dependencies:
```bash
cd k8s-dashboard
npm install
```

3. Set up Python environment:
```bash
python -m venv venv311
venv311\Scripts\activate  # Windows
pip install pandas numpy scikit-learn matplotlib seaborn plotly yellowbrick
```

### Running the Application

1. Start the React dashboard:
```bash
cd k8s-dashboard
npm start
```

2. Open browser and navigate to `http://localhost:3000`

3. Click "Start Recommendation Flow" to see the processing animation

## Dataset

The project uses Spotify dataset containing:
- 170,653 songs with 19 audio features
- Genre-based analysis data
- Year-wise music trends
- Audio features: danceability, energy, valence, tempo, etc.

## Project Structure

```
kubernets/
├── k8s-dashboard/          # React frontend application
│   ├── src/
│   │   ├── App.js         # Main dashboard component
│   │   ├── App.css        # Cyberpunk styling
│   │   └── index.js       # Entry point
│   ├── public/            # Static assets
│   └── package.json       # Dependencies
├── spotify-dataset/       # Music data
│   └── data/
│       ├── data.csv       # Main dataset
│       ├── data_by_genres.csv
│       └── data_by_year.csv
├── kubernets.ipynb       # Jupyter notebook for data analysis
├── venv311/              # Python virtual environment
└── README.md             # This file
```

## Features Demo

- **Interactive Cards**: Click on service cards to view detailed metrics
- **Processing Animation**: Watch data flow through the microservices pipeline
- **Real-time Updates**: Metrics update every 5 seconds
- **Responsive Grid**: Services displayed in adaptive grid layout
- **Glowing Effects**: Neon borders and animations for futuristic feel

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

Rishita Prajapati - prajapatirishita220505@gmail.com

Project Link: [https://github.com/Rishita-Prajapati/kubernets](https://github.com/Rishita-Prajapati/kubernets)