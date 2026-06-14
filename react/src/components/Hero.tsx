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
      setAnimIndex(Math.floor(Math.random() * heroAnimations.length));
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
          <p className="lede">The artisan crab of ZukQuote. A nod to Ferris (Rust) and the construction trade — tool-claws and a hard hat. Professional yet warm, recognizable even when tiny, and works in black and white.</p>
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

