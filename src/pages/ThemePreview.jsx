import { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { THEMES } from '../config/themes';

export default function ThemePreview({ onNavigate, onCopy }) {
  const { themeId } = useParams();
  
  const [layouts, setLayouts] = useState([]);
  const [isLayoutsLoading, setIsLayoutsLoading] = useState(false);
  const [layoutsError, setLayoutsError] = useState(null);
  const [layoutsSearchQuery, setLayoutsSearchQuery] = useState('');
  const [copiedLayoutId, setCopiedLayoutId] = useState(null);

  const themeSearchInputRef = useRef(null);

  const activeThemeObj = THEMES.find(t => t.id === themeId);

  // Focus search box with Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (themeSearchInputRef.current) {
          themeSearchInputRef.current.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Fetch layouts dynamic configurations
  useEffect(() => {
    if (!themeId) return;

    setIsLayoutsLoading(true);
    setLayoutsError(null);

    fetch(`/layouts/${themeId}/preview.html`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to retrieve layout configurations.');
        return res.text();
      })
      .then((htmlText) => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(htmlText, 'text/html');
        const cards = doc.querySelectorAll('.card');
        
        const loadedLayouts = Array.from(cards).map((card, idx) => {
          const id = card.querySelector('.card-id, .cid')?.textContent?.trim() || `L${String(idx + 1).padStart(2, '0')}`;
          const name = card.querySelector('.card-name, .cname')?.textContent?.trim() || `Layout ${idx + 1}`;
          const sigWrap = card.querySelector('.sig-wrap');
          
          let html = sigWrap ? sigWrap.innerHTML : '';
          if (!html) {
            const table = card.querySelector('table');
            html = table ? table.outerHTML : '';
          }
          
          // Clean up relative path directories to make public assets resolve at site root
          html = html
            .replaceAll('../../public/', '/')
            .replaceAll('/public/', '/');
          
          return { id, name, html };
        });

        setLayouts(loadedLayouts);
        setIsLayoutsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLayoutsError(err.message);
        setIsLayoutsLoading(false);
      });
  }, [themeId]);

  const handleCopyLayoutHtml = (layout) => {
    navigator.clipboard.writeText(layout.html.trim())
      .then(() => {
        setCopiedLayoutId(layout.id);
        onCopy(`Layout ${layout.id} template copied successfully!`);
        
        setTimeout(() => {
          setCopiedLayoutId(null);
        }, 2000);
      })
      .catch((err) => {
        console.error('Failed to copy to clipboard', err);
      });
  };

  const filteredLayouts = layouts.filter((l) => {
    const query = layoutsSearchQuery.toLowerCase().trim();
    if (!query) return true;
    return (
      l.id.toLowerCase().includes(query) ||
      l.name.toLowerCase().includes(query)
    );
  });

  if (!activeThemeObj) {
    return (
      <div style={{ padding: '80px 0', textAlign: 'center' }}>
        <h2 style={{ color: '#ef4444' }}>Theme not found</h2>
        <button onClick={(e) => onNavigate(e, '/')} className="back-btn" style={{ marginTop: '16px' }}>
          ← Back to Themes
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Back Navigation Button */}
      <div className="back-btn-wrapper">
        <button onClick={(e) => onNavigate(e, '/')} className="back-btn">
          ← Back to Themes
        </button>
      </div>

      {/* Theme Page Header */}
      <section className="theme-page-header">
        <h1 className="theme-page-title">{activeThemeObj.name} Layouts</h1>
        <p className="theme-page-desc">{activeThemeObj.desc}</p>
        <div className="theme-page-meta">
          <span className="theme-page-pill">
            {layouts.length} layouts
          </span>
          <span className="theme-page-folder">
            layouts / {activeThemeObj.id}
          </span>
        </div>
      </section>

      {/* Layouts search bar */}
      <div className="dashboard-search-container">
        <div className="dashboard-search-wrapper">
          <input 
            type="text" 
            placeholder="Search layouts by name or ID..." 
            className="dashboard-search-input"
            value={layoutsSearchQuery}
            onChange={(e) => setLayoutsSearchQuery(e.target.value)}
            ref={themeSearchInputRef}
            id="theme-search-input"
          />
          <kbd className="dashboard-search-kbd">⌘K</kbd>
        </div>
      </div>

      {/* Layout Previews Status Indicator */}
      {isLayoutsLoading ? (
        <div style={{ padding: '64px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
          Loading signature layouts...
        </div>
      ) : layoutsError ? (
        <div style={{ padding: '64px 0', textAlign: 'center', color: '#ef4444' }}>
          Error loading signatures: {layoutsError}
        </div>
      ) : (
        <main className="layouts-grid">
          {filteredLayouts.map((layout) => (
            <div key={layout.id} className="layout-card">
              <div className="layout-card-meta">
                <span className="layout-card-id">{layout.id}</span>
                <span className="layout-card-name">{layout.name}</span>
              </div>
              
              <div className="layout-card-body">
                <div 
                  dangerouslySetInnerHTML={{ __html: layout.html }}
                  style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
                />
              </div>

              <div className="layout-card-footer">
                <button 
                  onClick={() => handleCopyLayoutHtml(layout)}
                  className={`layout-copy-btn ${copiedLayoutId === layout.id ? 'copied' : ''}`}
                >
                  {copiedLayoutId === layout.id ? (
                    <>
                      <svg viewBox="0 0 24 24">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" style={{ fill: 'none', stroke: 'currentColor' }}>
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span>Copy HTML</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </main>
      )}
    </>
  );
}
