import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import './App.css';

const Container = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
  padding: 20px;
  font-family: 'Arial', sans-serif;
`;

const Title = styled(motion.h1)`
  text-align: center;
  color: white;
  font-size: 3rem;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
`;

const Dashboard = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const ServiceNode = styled(motion.div)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 2rem;
  cursor: pointer;
  border: 2px solid rgba(255, 255, 255, 0.2);
  position: relative;
  overflow: hidden;
`;

const NodeIcon = styled(motion.div)`
  width: 80px;
  height: 80px;
  background: ${props => props.color};
  border-radius: 50%;
  margin: 0 auto 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
`;

const NodeTitle = styled.h3`
  color: white;
  text-align: center;
  margin-bottom: 1rem;
`;

const NodeStatus = styled(motion.div)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  color: #4ade80;
  font-weight: bold;
`;

const StatusDot = styled(motion.div)`
  width: 12px;
  height: 12px;
  background: #4ade80;
  border-radius: 50%;
`;

const Modal = styled(motion.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;

const ModalContent = styled(motion.div)`
  background: white;
  border-radius: 20px;
  padding: 2rem;
  max-width: 600px;
  width: 90%;
  max-height: 80vh;
  overflow-y: auto;
`;

const MetricBar = styled(motion.div)`
  background: #e5e7eb;
  height: 20px;
  border-radius: 10px;
  overflow: hidden;
  margin: 0.5rem 0;
`;

const MetricFill = styled(motion.div)`
  height: 100%;
  background: linear-gradient(90deg, #4ade80, #22c55e);
  border-radius: 10px;
`;

const services = [
  {
    id: 'music-api',
    name: 'Music API',
    icon: '🎵',
    color: '#3b82f6',
    description: 'Main API service for song recommendations',
    metrics: { cpu: 65, memory: 78, requests: 1250, uptime: 99.9 }
  },
  {
    id: 'spotify-connector',
    name: 'Spotify Connector',
    icon: '🎧',
    color: '#10b981',
    description: 'Handles Spotify API calls and data fetching',
    metrics: { cpu: 45, memory: 56, requests: 890, uptime: 99.7 }
  },
  {
    id: 'ml-engine',
    name: 'ML Engine',
    icon: '🧠',
    color: '#8b5cf6',
    description: 'Processes ML algorithms for recommendations',
    metrics: { cpu: 82, memory: 91, requests: 456, uptime: 99.8 }
  },
  {
    id: 'data-cache',
    name: 'Redis Cache',
    icon: '💾',
    color: '#f59e0b',
    description: 'Caches song data and recommendations',
    metrics: { cpu: 23, memory: 34, requests: 2100, uptime: 100 }
  }
];

function App() {
  const [selectedService, setSelectedService] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleServiceClick = (service) => {
    setIsLoading(true);
    setTimeout(() => {
      setSelectedService(service);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Container>
      <Title
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, type: "spring" }}
      >
        🚀 Kubernetes Music Dashboard
      </Title>

      <Dashboard>
        {services.map((service, index) => (
          <ServiceNode
            key={service.id}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: index * 0.2, type: "spring", stiffness: 100 }}
            whileHover={{ scale: 1.05, y: -10 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleServiceClick(service)}
          >
            <NodeIcon
              color={service.color}
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              {service.icon}
            </NodeIcon>

            <NodeTitle>{service.name}</NodeTitle>

            <NodeStatus>
              <StatusDot
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              Running
            </NodeStatus>
          </ServiceNode>
        ))}
      </Dashboard>

      <AnimatePresence>
        {selectedService && (
          <Modal
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedService(null)}
          >
            <ModalContent
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", stiffness: 100 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 style={{ color: selectedService.color, textAlign: 'center' }}>
                {selectedService.icon} {selectedService.name}
              </h2>

              <p style={{ textAlign: 'center', color: '#666', marginBottom: '2rem' }}>
                {selectedService.description}
              </p>

              <div style={{ marginBottom: '1rem' }}>
                <h4>CPU Usage: {selectedService.metrics.cpu}%</h4>
                <MetricBar>
                  <MetricFill
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedService.metrics.cpu}%` }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </MetricBar>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <h4>Memory Usage: {selectedService.metrics.memory}%</h4>
                <MetricBar>
                  <MetricFill
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedService.metrics.memory}%` }}
                    transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                  />
                </MetricBar>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f3f4f6', borderRadius: '10px' }}>
                  <h4 style={{ color: selectedService.color }}>Requests/min</h4>
                  <motion.p
                    style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring" }}
                  >
                    {selectedService.metrics.requests}
                  </motion.p>
                </div>

                <div style={{ textAlign: 'center', padding: '1rem', background: '#f3f4f6', borderRadius: '10px' }}>
                  <h4 style={{ color: selectedService.color }}>Uptime</h4>
                  <motion.p
                    style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7, type: "spring" }}
                  >
                    {selectedService.metrics.uptime}%
                  </motion.p>
                </div>
              </div>

              <div style={{ marginTop: '2rem', padding: '1rem', background: '#ecfdf5', borderRadius: '10px' }}>
                <h4 style={{ color: '#059669' }}>🎯 Kubernetes Benefits:</h4>
                <ul style={{ color: '#065f46' }}>
                  <li>Auto-scaling based on CPU/Memory usage</li>
                  <li>Self-healing: Restarts failed pods automatically</li>
                  <li>Load balancing across multiple replicas</li>
                  <li>Rolling updates with zero downtime</li>
                </ul>
              </div>
            </ModalContent>
          </Modal>
        )}
      </AnimatePresence>
    </Container>
  );
}

export default App;