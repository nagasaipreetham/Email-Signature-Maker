import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Loader from './components/Loader';
import Dashboard from './pages/Dashboard';
import ThemePreview from './pages/ThemePreview';
import './App.css';

function AppContent() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState('light');
  const [toastMessage, setToastMessage] = useState('');

  // 1. Circular reveal loader transition
  const handleLoaderComplete = () => {
    if (!document.startViewTransition) {
      setIsLoading(false);
      return;
    }

    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;
    const endRadius = Math.hypot(x, y);

    const transition = document.startViewTransition(() => {
      setIsLoading(false);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` }
        ],
        {
          duration: 750,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  };

  // 2. Circular theme toggler reveal
  const toggleTheme = (e) => {
    const isDark = document.documentElement.classList.contains('dark');
    const nextDark = !isDark;

    if (!document.startViewTransition) {
      document.documentElement.classList.toggle('dark', nextDark);
      setTheme(nextDark ? 'dark' : 'light');
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    
    if (e && e.clientX && e.clientY) {
      x = e.clientX;
      y = e.clientY;
    } else {
      const btn = document.querySelector('.theme-toggle-btn');
      if (btn) {
        const rect = btn.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      document.documentElement.classList.toggle('dark', nextDark);
      setTheme(nextDark ? 'dark' : 'light');
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` }
        ],
        {
          duration: 600,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  };

  // 3. Circular transition for router page navigation
  const handleTransitionNavigate = (e, path) => {
    if (!document.startViewTransition) {
      navigate(path);
      window.scrollTo({ top: 0 });
      return;
    }

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    if (e && e.clientX && e.clientY) {
      x = e.clientX;
      y = e.clientY;
    }

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      navigate(path);
      setTimeout(() => window.scrollTo({ top: 0 }), 0);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        [
          { clipPath: `circle(0px at ${x}px ${y}px)` },
          { clipPath: `circle(${endRadius}px at ${x}px ${y}px)` }
        ],
        {
          duration: 650,
          easing: 'ease-in-out',
          pseudoElement: '::view-transition-new(root)'
        }
      );
    });
  };

  const handleCopyToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  if (isLoading) {
    return (
      <Loader onComplete={handleLoaderComplete} />
    );
  }

  return (
    <>
      {/* Background grid lines */}
      <div className="app-grid-bg"></div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="toast-container">
          <svg viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="app-container">
        {/* Navigation Header */}
        <header className="app-header">
          <div className="nav-container">
            <div className="nav-left">
              <a 
                href="/" 
                className="nav-brand" 
                onClick={(e) => { 
                  e.preventDefault(); 
                  handleTransitionNavigate(e, '/'); 
                }}
              >
                zerion.esig<span>.</span>
              </a>
            </div>

            <div className="nav-actions">
              <button 
                onClick={toggleTheme} 
                className="theme-toggle-btn"
                title="Toggle visual theme"
                aria-label="Toggle visual theme"
              >
                {theme === 'light' ? (
                  <svg viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Router Page Views */}
        <Routes>
          <Route 
            path="/" 
            element={
              <Dashboard 
                theme={theme} 
                onNavigate={handleTransitionNavigate} 
              />
            } 
          />
          <Route 
            path="/theme/:themeId" 
            element={
              <ThemePreview 
                onNavigate={handleTransitionNavigate} 
                onCopy={handleCopyToast} 
              />
            } 
          />
        </Routes>

        {/* Footer */}
        <footer className="app-footer">
          <div className="footer-left">
            zerion.esig © {new Date().getFullYear()} — email signature maker
          </div>
          <div className="footer-right">
            <span>Inline CSS</span>
            <span>·</span>
            <span>Table-based layouts</span>
          </div>
        </footer>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<AppContent />} />
      </Routes>
    </Router>
  );
}
