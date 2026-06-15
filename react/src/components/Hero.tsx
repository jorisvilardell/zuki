import { useState, useEffect } from 'react';
import { Zuki } from '../lib';
import { ANIMATIONS } from './constants';

export default function Hero() {
  const HERO_ANIM_KEYS = ['idle', 'hello', 'present-center', 'curious'];
  const heroAnimations = ANIMATIONS.filter(anim => HERO_ANIM_KEYS.includes(anim.key));
  const [animIndex, setAnimIndex] = useState(0);

  useEffect(() => {
    // Randomly change animation every 5 seconds among the selected subset
    const interval = setInterval(() => {
      setAnimIndex(prev => {
        let next = Math.floor(Math.random() * heroAnimations.length);
        if (next === prev) next = (next + 1) % heroAnimations.length;
        return next;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [heroAnimations.length]);

  const currentAnim = heroAnimations[animIndex] || ANIMATIONS[0];

  return (
    <header className="wrap">
      <div className="hero">
        <div>
          <div className="eyebrow">Mascot · ZukQuote</div>
          <h1>Meet&nbsp;Zuki.</h1>
          <p className="lede">Zuki is the crab of all trades, here to accompany you on your projects. A proud nod to Ferris (Rust), he brings a professional yet warm presence to any environment. Recognizable even when tiny, and works beautifully in black and white.</p>
          <div className="tagrow">
            <span className="tag">Flat · Solid colors</span>
            <span className="tag">5 colors max</span>
            <span className="tag">No outlines</span>
            <span className="tag">Customizable base</span>
          </div>
        </div>
        <div className="hero-art">
          <Zuki 
            pose={currentAnim.pose} 
            accessory="none" 
            className={currentAnim.anim} 
            style={{ width: 'min(380px, 72vw)', height: 'auto', filter: 'none' }} 
            isAnimating={true}
          />
        </div>
      </div>
    </header>
  );
}

