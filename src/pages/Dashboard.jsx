import { useState, useEffect, useRef } from 'react';
import { THEMES } from '../config/themes';

export default function Dashboard({ theme, onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef(null);

  // Focus search box with Cmd+K / Ctrl+K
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

  const getAccentColor = (item) => {
    if (theme === 'dark') {
      if (item.id === 'minimalistic') return '#ffffff';
      if (item.id === 'founder') return '#f8fafc';
    }
    return item.accent;
  };

  const filteredThemes = THEMES.filter((t) => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      t.name.toLowerCase().includes(query) ||
      t.desc.toLowerCase().includes(query) ||
      t.id.toLowerCase().includes(query)
    );
  });

  return (
    <>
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

      {/* Dashboard Search Bar */}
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
            onClick={(e) => { 
              e.preventDefault(); 
              onNavigate(e, item.link); 
            }}
          >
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
    </>
  );
}
