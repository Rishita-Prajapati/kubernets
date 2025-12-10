import React, { useState, useEffect } from 'react';
import './App.css';

const services = [
  {
    id: 'user-input',
    name: 'User Input',
    color: '#ff6b6b',
    description: 'User song preference collection'
  },
  {
    id: 'api-gateway',
    name: 'API Gateway',
    color: '#4ecdc4',
    description: 'Request routing and validation'
  },
  {
    id: 'spotify-api',
    name: 'Spotify API',
    color: '#45b7d1',
    description: 'Music data fetching service'
  },
  {
    id: 'ml-processor',
    name: 'ML Processor',
    color: '#f9ca24',
    description: 'AI recommendation engine'
  },
  {
    id: 'cache-layer',
    name: 'Cache Layer',
    color: '#6c5ce7',
    description: 'High-speed data caching'
  },
  {
    id: 'response-api',
    name: 'Response API',
    color: '#a29bfe',
    description: 'Final response formatting'
  }
];

const sampleOutputs = [
  {
    input: 'Shape of You - Ed Sheeran',
    outputs: [
      'User Input: "Shape of You"',
      'Gateway: Routing to ML Engine',
      'Spotify: Fetched audio features',
      'ML Engine: Analyzing similarity patterns',
      'Cache: Storing results for 1h',
      'Response: 5 recommendations generated'
    ],
    recommendations: ['Perfect - Ed Sheeran', 'Thinking Out Loud - Ed Sheeran', 'Photograph - Ed Sheeran']
  },
  {
    input: 'Blinding Lights - The Weeknd',
    outputs: [
      'User Input: "Blinding Lights"',
      'Gateway: Processing request',
      'Spotify: Retrieved track data',
      'ML Engine: Computing recommendations',
      'Cache: Updated with new data',
      'Response: Recommendations ready'
    ],
    recommendations: ['Save Your Tears - The Weeknd', 'Can\'t Feel My Face - The Weeknd', 'Starboy - The Weeknd']
  }
];

function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [currentFlow, setCurrentFlow] = useState(0);
  const [activeStep, setActiveStep] = useState(-1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [metrics, setMetrics] = useState({});

  const generateMetrics = () => {
    const newMetrics = {};
    services.forEach(service => {
      newMetrics[service.id] = {
        cpu: Math.floor(Math.random() * 60) + 20,
        memory: Math.floor(Math.random() * 70) + 30,
        requests: Math.floor(Math.random() * 1000) + 100,
        pods: Math.floor(Math.random() * 3) + 2
      };
    });
    setMetrics(newMetrics);
  };

  const startProcessing = async () => {
    if (isProcessing) return;
    
    setIsProcessing(true);
    setActiveStep(-1);
    setCurrentFlow(Math.floor(Math.random() * sampleOutputs.length));
    
    // Wait a moment before starting
    await new Promise(resolve => setTimeout(resolve, 500));

    for (let i = 0; i < services.length; i++) {
      setActiveStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    setActiveStep(-1);
    setIsProcessing(false);
  };

  useEffect(() => {
    generateMetrics();
    const interval = setInterval(generateMetrics, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const currentOutput = sampleOutputs[currentFlow];

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Kubernetes Music Recommendation System</h1>
        <div className="system-info">
          <div className="info-item">
            <span>Status: </span>
            <span className="status-online">ONLINE</span>
          </div>
          <div className="info-item">
            <span>Active Pods: </span>
            <span>{Object.values(metrics).reduce((sum, m) => sum + (m.pods || 0), 0)}</span>
          </div>
        </div>
      </header>

      <div className="controls">
        <button 
          className="process-btn" 
          onClick={startProcessing}
          disabled={isProcessing}
        >
          {isProcessing ? 'Processing...' : 'Start Recommendation Flow'}
        </button>
      </div>

      <div className="network">
        <svg className="connections-svg" width="100%" height="200">
          {services.map((_, index) => {
            if (index >= services.length - 1) return null;
            const isActive = activeStep === index && isProcessing;
            return (
              <line
                key={index}
                x1={`${(index * 16) + 8}%`}
                y1="100"
                x2={`${((index + 1) * 16) + 8}%`}
                y2="100"
                className={`connection-line ${isActive ? 'active' : ''}`}
              />
            );
          })}
        </svg>

        <div className="services-grid">
          {services.map((service, index) => {
            const serviceMetrics = metrics[service.id] || {};
            const isActive = activeStep === index && isProcessing;

            return (
              <div
                key={service.id}
                className={`service-card ${isActive ? 'active' : ''}`}
                onClick={() => setSelectedService(service)}
              >
                <div className="card-header">
                  <div 
                    className="service-icon"
                    style={{ backgroundColor: service.color }}
                  >
                    <span className="service-symbol">⚡</span>
                  </div>
                  <h3 className="service-title">{service.name}</h3>
                </div>

                <div className="card-body">
                  <div className="metrics">
                    <div className="metric">
                      <span className="metric-label">CPU</span>
                      <span className="metric-value">{serviceMetrics.cpu}%</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Memory</span>
                      <span className="metric-value">{serviceMetrics.memory}%</span>
                    </div>
                  </div>
                  
                  <div className="status-indicator">
                    <div className="status-dot active"></div>
                    <span>Online</span>
                  </div>
                </div>

                {isActive && (
                  <div className="processing-overlay">
                    <div className="pulse-animation"></div>
                    <span>Processing...</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="output-panel">
        <h3>Current Process Output:</h3>
        <div className="output-content">
          <div className="input-display">
            <strong>Input:</strong> {currentOutput.input}
          </div>
          <div className="steps-display">
            {currentOutput.outputs.map((output, index) => (
              <div 
                key={index}
                className={`step-output ${(activeStep > index || (activeStep === index && isProcessing)) ? 'completed' : ''}`}
              >
                <span className="step-number">{index + 1}</span>
                <span className="step-text">{output}</span>
              </div>
            ))}
          </div>
          <div className="recommendations-display">
            <strong>Recommendations:</strong>
            <ul>
              {currentOutput.recommendations.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {selectedService && (
        <div className="modal" onClick={() => setSelectedService(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedService.name}</h2>
              <button className="close-btn" onClick={() => setSelectedService(null)}>×</button>
            </div>

            <div className="modal-body">
              <p className="service-description">{selectedService.description}</p>

              <div className="metrics-section">
                <h3>Real-time Metrics</h3>
                <div className="metrics-grid">
                  {Object.entries(metrics[selectedService.id] || {}).map(([key, value]) => (
                    <div key={key} className="metric-item">
                      <div className="metric-label">{key.toUpperCase()}</div>
                      <div className="metric-value">{value}{key.includes('cpu') || key.includes('memory') ? '%' : ''}</div>
                      <div className="metric-bar">
                        <div 
                          className="metric-fill"
                          style={{ width: `${Math.min(value, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="k8s-section">
                <h3>Kubernetes Features</h3>
                <div className="features-list">
                  <div className="feature">Auto-scaling based on load</div>
                  <div className="feature">Self-healing pod recovery</div>
                  <div className="feature">Load balancing</div>
                  <div className="feature">Zero-downtime updates</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;