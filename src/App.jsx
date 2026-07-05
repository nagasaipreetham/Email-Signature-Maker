import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import './App.css';

const THEMES = [
  {
    id: 'bold',
    name: 'Bold',
    desc: 'High-impact design featuring strong, structured typography and solid fills. Perfect for creating a modern, powerful impression.',
    accent: '#e11d48',
    count: 20,
    link: './layouts/bold/preview.html'
  },
  {
    id: 'elegant',
    name: 'Elegant',
    desc: 'Refined and sophisticated serif-driven luxury. Hand-crafted for personal branding, consultants, and premium services.',
    accent: '#92400e',
    count: 20,
    link: './layouts/elegant/preview.html'
  },
  {
    id: 'corporate',
    name: 'Corporate',
    desc: 'Professional, trusted, and strictly structured alignment. Ideal for large enterprises, law firms, and traditional agencies.',
    accent: '#1d4ed8',
    count: 20,
    link: './layouts/corporate/preview.html'
  },
  {
    id: 'luxury',
    name: 'Luxury',
    desc: 'Premium gold and black prestige layouts. Imbues an exclusive, top-tier aesthetic for high-end brands and executives.',
    accent: '#b45309',
    count: 20,
    link: './layouts/luxury/preview.html'
  },
  {
    id: 'dark',
    name: 'Dark Mode',
    desc: 'Tailored dark-mode signatures featuring neon accents. Specifically optimized to look clean on modern dark-rendering email clients.',
    accent: '#bb86fc',
    count: 20,
    link: './layouts/dark/preview.html'
  },
  {
    id: 'retro',
    name: 'Retro',
    desc: 'Vintage typewriter styling with warm cream tones. Provides a nostalgic, classic vibe for authors, artists, and creators.',
    accent: '#cb4b16',
    count: 20,
    link: './layouts/retro/preview.html'
  },
  {
    id: 'glass',
    name: 'Glassmorphism',
    desc: 'Frosted, translucent, and airy layout styles. Uses clean grid division and soft backdrop visual simulation.',
    accent: '#3498db',
    count: 20,
    link: './layouts/glass/preview.html'
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    desc: 'Neon gradients, dystopian grid frames, sharp electric layout structures. Designed for tech enthusiasts and gamers.',
    accent: '#ff007f',
    count: 20,
    link: './layouts/cyberpunk/preview.html'
  },
  {
    id: 'developer',
    name: 'Developer',
    desc: 'IDE-inspired coding syntax color schemes. Includes code braces and clean mono alignments, perfect for developers.',
    accent: '#61afef',
    count: 20,
    link: './layouts/developer/preview.html'
  },
  {
    id: 'brutalist',
    name: 'Brutalist',
    desc: 'Raw heavy borders, extreme contrasting typefaces, stark grid divisions. Built for bold creators breaking design norms.',
    accent: '#ff0000',
    count: 20,
    link: './layouts/brutalist/preview.html'
  },
  {
    id: 'creative',
    name: 'Creative',
    desc: 'Playful, vibrant, and highly expressive color shapes. Crafted for designers, copywriters, and illustrative artists.',
    accent: '#ff6b81',
    count: 20,
    link: './layouts/creative/preview.html'
  },
  {
    id: 'startup',
    name: 'Startup',
    desc: 'Clean, confident tech layouts with modern indigo hues. Optimized for modern software teams and fast-paced builders.',
    accent: '#6366f1',
    count: 20,
    link: './layouts/startup/preview.html'
  },
  {
    id: 'founder',
    name: 'Founder',
    desc: 'Reflected executive authority and minimal luxury leadership layouts. Clean-cut alignment for founders and CEOs.',
    accent: '#0f172a',
    count: 20,
    link: './layouts/founder/preview.html'
  },
  {
    id: 'futuristic',
    name: 'Futuristic',
    desc: 'Sci-fi layout elements, dark cyber grids, and subtle cyan status lights. Represents cutting-edge forward design.',
    accent: '#66fcf1',
    count: 20,
    link: './layouts/futuristic/preview.html'
  },
  {
    id: 'minimalistic',
    name: 'Minimalistic',
    desc: 'Ultra-clean spacing, precise typography, absolute grid restraint. Maximum whitespace focus for elegant simplicity.',
    accent: '#111111',
    count: 20,
    link: './layouts/minimalistic/preview.html'
  }
];

const LOADER_STEPS = [
  { progress: 0, text: 'Initializing design system...' },
  { progress: 25, text: 'Loading 15 template modules...' },
  { progress: 55, text: 'Optimizing inline table renderers...' },
  { progress: 85, text: 'Validating email client compatibility...' },
  { progress: 100, text: 'Ready.' }
];

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingStatus, setLoadingStatus] = useState('Initializing components...');
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState('light');
  
  const searchInputRef = useRef(null);

  // Lenis smooth scroll initialization
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // 1. Loader simulation
  useEffect(() => {
    if (!isLoading) return;
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.floor(Math.random() * 8) + 4;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Find matching status text
        const step = LOADER_STEPS.find(s => s.progress === 100);
        if (step) setLoadingStatus(step.text);
        setLoadingProgress(100);
        
        // Brief pause at 100% then transition out using circular sweep
        setTimeout(() => {
          enterDashboard();
        }, 400);
      } else {
        // Find closest step text
        const step = [...LOADER_STEPS]
          .reverse()
          .find(s => currentProgress >= s.progress);
        if (step) {
          setLoadingStatus(step.text);
        }
        setLoadingProgress(currentProgress);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isLoading]);

  // 2. Keyboard shortcut for search focus (Ctrl+K or Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 3. Circular theme reveal from Loading screen to Dashboard
  const enterDashboard = () => {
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

  // 4. Circular theme reveal transition for Light/Dark toggler
  const toggleTheme = (e) => {
    const isDark = document.documentElement.classList.contains('dark');
    const nextDark = !isDark;

    if (!document.startViewTransition) {
      document.documentElement.classList.toggle('dark', nextDark);
      setTheme(nextDark ? 'dark' : 'light');
      return;
    }

    // Get click position or fallback to center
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

  // Helper to adjust accent color visibility in Dark Mode
  const getAccentColor = (item) => {
    if (theme === 'dark') {
      if (item.id === 'minimalistic') return '#ffffff';
      if (item.id === 'founder') return '#f8fafc';
    }
    return item.accent;
  };

  // Filter themes based on search input
  const filteredThemes = THEMES.filter((t) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      t.name.toLowerCase().includes(query) ||
      t.desc.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query)
    );
  });

  // Render Loader overlay
  if (isLoading) {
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
              style={{ width: `${loadingProgress}%` }}
            ></div>
          </div>
          <div className="loader-status-text">{loadingStatus}</div>
        </div>
      </div>
    );
  }

  // Render main website dashboard
  return (
    <>
      {/* Background grid lines element */}
      <div className="app-grid-bg"></div>

      <div className="app-container">
        {/* Navigation Header */}
        <header className="app-header">
          <div className="nav-container">
            <div className="nav-left">
              <a href="#" className="nav-brand">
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
                  /* Moon icon */
                  <svg viewBox="0 0 24 24">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  /* Sun icon */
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

        {/* Hero Section */}
        <section className="hero-section">
          <p className="hero-eyebrow">curated design engine</p>
          <h1 className="hero-title">
            Signature <span>Themes.</span>
          </h1>
          <p className="hero-desc">
            A minimalist library of 15 handcrafted email signature themes. Built using table structures and optimized inline styling to guarantee 100% rendering layout compatibility across Outlook, Gmail, and Apple Mail.
          </p>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-num">15</span>
              <span className="stat-label">Themes</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">300</span>
              <span className="stat-label">Layouts</span>
            </div>
            <div className="stat-item">
              <span className="stat-num">100%</span>
              <span className="stat-label">Email Safe</span>
            </div>
          </div>
        </section>

        {/* Dashboard Search Container */}
        <div className="dashboard-search-container">
          <div className="dashboard-search-wrapper">
            <input 
              type="text" 
              placeholder="Search themes..." 
              className="dashboard-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              ref={searchInputRef}
              id="search-input"
            />
            <kbd className="dashboard-search-kbd">⌘K</kbd>
          </div>
        </div>

        {/* Search Results Count Bar */}
        <div className="filter-info-bar">
          <span className="result-count">
            Showing <strong>{filteredThemes.length}</strong> of <strong>{THEMES.length}</strong> themes
          </span>
        </div>

        {/* Theme Grid */}
        <main className="theme-grid">
          {filteredThemes.map((item) => (
            <a 
              key={item.id} 
              href={item.link} 
              className="theme-card"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* Color accent vertical line on the left */}
              <div 
                className="theme-card-accent" 
                style={{ backgroundColor: getAccentColor(item) }}
              ></div>

              <div className="theme-card-body">
                <div className="theme-card-header">
                  <h3 className="theme-card-name">{item.name}</h3>
                  <span className="theme-card-count">{item.count} layouts</span>
                </div>
                <p className="theme-card-desc">{item.desc}</p>
                <div className="theme-card-footer">
                  <span>Explore preview layouts</span>
                  <span className="theme-card-action">→</span>
                </div>
              </div>
            </a>
          ))}
        </main>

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

export default App;
