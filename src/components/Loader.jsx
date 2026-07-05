import { useState, useEffect } from 'react';

const LOADER_STEPS = [
  { progress: 0, text: 'Initializing design system...' },
  { progress: 25, text: 'Loading 15 template modules...' },
  { progress: 55, text: 'Optimizing inline table renderers...' },
  { progress: 85, text: 'Validating email client compatibility...' },
  { progress: 100, text: 'Ready.' }
];

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Initializing components...');

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        const step = LOADER_STEPS.find(s => s.progress === 100);
        if (step) setStatus(step.text);
        setProgress(100);
        
        setTimeout(() => {
          onComplete();
        }, 400);
      } else {
        const step = [...LOADER_STEPS]
          .reverse()
          .find(s => currentProgress >= s.progress);
        if (step) {
          setStatus(step.text);
        }
        setProgress(currentProgress);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []); // Run exactly once on mount

  return (
    <div className="loader-overlay">
      <div className="loader-content">
        <div className="loader-logo-wrapper">
          <svg className="loader-envelope" viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <path d="M22 6l-10 7L2 6" />
          </svg>
        </div>
        <h1 className="loader-title">zerion.esig<span>.</span></h1>
        <p className="loader-subtitle">Email Signature Library</p>
        <div className="loader-bar-container">
          <div 
            className="loader-bar-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="loader-status-text">{status}</div>
      </div>
    </div>
  );
}

