import { useState, useMemo, useRef, useEffect } from 'react';
import { Zuki } from '../lib';
import { ACCESSORIES, THEMES, ANIMATIONS } from './constants';

const NUM_SUGGESTIONS = 4;
const byKey = Object.fromEntries(ANIMATIONS.map(a => [a.key, a]));

function pickSuggestions(activeKey) {
  const rest = ANIMATIONS.filter(a => a.key !== activeKey);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [activeKey, ...rest.slice(0, NUM_SUGGESTIONS - 1).map(a => a.key)];
}

export default function Playground(props: any) {
  const { playState, updatePlayState } = props;
  const activeKey = ANIMATIONS.find(a => a.anim === playState.anim)?.key || ANIMATIONS[0].key;

  const [suggested, setSuggested] = useState(() => pickSuggestions(activeKey));
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [nonce, setNonce] = useState(0); // bump to replay (remounts the SVG)
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuOpen && menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ANIMATIONS;
    return ANIMATIONS.filter(a =>
      a.name.toLowerCase().includes(q) || a.desc.toLowerCase().includes(q)
    );
  }, [query]);

  const selectAnim = (a) => {
    updatePlayState({ pose: a.pose, anim: a.anim });
    // Selected animation is surfaced first among the suggested buttons.
    setSuggested(prev => [a.key, ...prev.filter(k => k !== a.key)]);
    setNonce(n => n + 1);
    setMenuOpen(false);
    setQuery('');
  };

  return (
    <section id="dress">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Reusable</div>
          <h2>Dress Zuki</h2>
          <p>The helmet is just an accessory layer. Zuki is a neutral base: swap hats, colors, or animations to repurpose him for another product.</p>
        </div>
        <div className="dress">
          <div className="preview">
            <button className="replay" onClick={() => setNonce(n => n + 1)} title="Replay animation" aria-label="Replay animation">↻</button>
            <Zuki
              key={`${playState.anim}-${nonce}`}
              pose={playState.pose}
              accessory={playState.accessory}
              accessoryColor={playState.accessoryColor}
              theme={playState.theme}
              className={playState.anim}
              size={260}
            />
          </div>
          <div className="controls">
            <div className="ctl">
              <label>Accessory</label>
              <div className="chips">
                {ACCESSORIES.map(a => (
                  <button
                    key={a.v}
                    className="chip-btn"
                    aria-pressed={playState.accessory === a.v}
                    onClick={() => updatePlayState('accessory', a.v)}
                  >
                    {a.t}
                  </button>
                ))}
              </div>
            </div>
            <div className="ctl" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <label style={{ marginBottom: 0 }}>Accessory Color</label>
              <div className="color-picker-wrapper">
                <input
                  type="color"
                  value={playState.accessoryColor || '#FFC53D'}
                  onChange={(e) => updatePlayState('accessoryColor', e.target.value)}
                  className="color-picker-input"
                  title="Choose a custom color"
                />
                <div className="color-picker-display" style={{ backgroundColor: playState.accessoryColor || '#FFC53D' }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ mixBlendMode: 'difference', color: '#fff' }}>
                    <path d="M12 2v20M2 12h20"/>
                  </svg>
                </div>
              </div>
              {playState.accessoryColor && (
                <button
                  className="chip-btn"
                  onClick={() => updatePlayState('accessoryColor', '')}
                  style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                >
                  Clear
                </button>
              )}
            </div>
            <div className="ctl">
              <label>Stroke Color</label>
              <div className="chips">
                {THEMES.map(t => (
                  <button
                    key={t.v}
                    className="chip-btn"
                    aria-pressed={playState.theme === t.v}
                    onClick={() => updatePlayState('theme', t.v)}
                  >
                    <span className="sw-dot" style={{ background: t.hex }}></span> {t.t}
                  </button>
                ))}
              </div>
            </div>
            <div className="ctl" style={{ position: 'relative' }} ref={menuRef}>
              <label>Animation</label>
              <div className="chips">
                {suggested.map(key => {
                  const a = byKey[key];
                  return (
                    <button
                      key={key}
                      className="chip-btn"
                      aria-pressed={playState.anim === a.anim}
                      onClick={() => selectAnim(a)}
                    >
                      {a.name}
                    </button>
                  );
                })}
                <button
                  className="chip-btn more-btn"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen(o => !o)}
                >
                  More {menuOpen ? '▴' : '▾'}
                </button>
              </div>
              {menuOpen && (
                <div className="anim-menu">
                  <input
                    className="anim-search"
                    type="text"
                    placeholder="Search animations…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                  />
                  <div className="anim-list">
                    {filtered.map(a => (
                      <button
                        key={a.key}
                        className="anim-list-item"
                        aria-pressed={playState.anim === a.anim}
                        onClick={() => selectAnim(a)}
                      >
                        <span className="ali-name">{a.name}</span>
                        <span className="ali-desc">{a.desc}</span>
                      </button>
                    ))}
                    {filtered.length === 0 && (
                      <div className="anim-empty">No animation found.</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
