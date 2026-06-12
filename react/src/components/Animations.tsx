import { useState, useRef } from 'react';
import { Zuki } from '../lib';
import { ANIMATIONS } from './constants';

const MAIN_ANIM_ITERATIONS = [
  'zuki-sway',
  'zuki-process-breathe',
  'zuki-bite',
  'zuki-devis-point-anim',
  'zuki-bouncein',
  'zuki-wave-organic',
  'zuki-tilt-think',
  'zuki-champ-jump',
  'zuki-sleep-breath',
  'zuki-cop-breathe',
  'zuki-look-back-root',
  'zuki-look-back-3d',
  'zuki-nod-root',
  'zuki-nod-3d',
  'zuki-shake-root',
  'zuki-shake-3d',
  'zuki-lean-root',
  'zuki-lean-3d',
  'zuki-laugh3d',
  'zuki-dance-body',
  'zuki-wobble',
  'zuki-excited-hop',
  'zuki-stretch',
  'zuki-stomp-body',
  'zuki-talk-head',
  'zuki-present-left-head',
  'zuki-present-right-head',
  'zuki-present-center-head'
];

function AnimationCard({ anim }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const isHoveredRef = useRef(false);

  const handleMouseEnter = () => {
    isHoveredRef.current = true;
    setIsPlaying(true);
  };

  const handleMouseLeave = () => {
    isHoveredRef.current = false;
  };

  const handleIteration = (e) => {
    // Stop at the end of the current animation cycle if the user is no longer hovering
    if (MAIN_ANIM_ITERATIONS.includes(e.animationName) && !isHoveredRef.current) {
      setIsPlaying(false);
    }
  };

  const activeClass = anim.anim;
  const activePose = anim.pose;

  return (
    <div
      className="card demo"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onAnimationIteration={handleIteration}
      onAnimationEnd={() => {
        if (!isHoveredRef.current) setIsPlaying(false);
      }}
    >
      <div className="stage" style={{ pointerEvents: 'none' }}>
        <Zuki
          pose={activePose}
          className={activeClass}
          accessory="none"
          size="100%"
          style={{ maxWidth: '190px' }}
          isAnimating={isPlaying}
          animationProgress={isPlaying ? null : 0}
        />
        <span className="hint">{isPlaying ? 'playing...' : 'hover to play'}</span>
      </div>
      <div className="meta">
        <h3>{anim.name}</h3>
        <p>{anim.desc}</p>
      </div>
    </div>
  );
}

export default function Animations(props: any) {
  return (
    <section id="anims">
      <div className="wrap">
        <div className="sec-head">
          <div className="eyebrow">Movement</div>
          <h2>{ANIMATIONS.length} Animations</h2>
          <p>Hover a card to play. The animation cycle will finish cleanly even if you move your mouse away.</p>
        </div>
        <div className="grid anim-grid">
          {ANIMATIONS.map((anim, i) => (
            <AnimationCard key={i} anim={anim} />
          ))}
        </div>
      </div>
    </section>
  );
}
