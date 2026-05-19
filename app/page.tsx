'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { LiquidButton, LiquidGlass } from '@/components/LiquidGlass';

function LiquidSvgFilters() {
  return (
    <svg className="svgFilters" aria-hidden="true">
      <filter id="liquid-displace" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.011 0.017" numOctaves="2" seed="17" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="0.55" result="softNoise" />
        <feDisplacementMap in="SourceGraphic" in2="softNoise" scale="24" xChannelSelector="R" yChannelSelector="G" result="displaced" />
        <feColorMatrix in="displaced" type="saturate" values="1.28" />
      </filter>
      <filter id="micro-liquid" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.038 0.048" numOctaves="1" seed="5" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="B" />
      </filter>
    </svg>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 95, damping: 22, mass: 0.35 });
  const springY = useSpring(my, { stiffness: 95, damping: 22, mass: 0.35 });
  const [active, setActive] = useState('Clear');

  useEffect(() => {
    const setAppHeight = () => {
      document.documentElement.style.setProperty('--app-height', `${window.innerHeight}px`);
    };
    setAppHeight();
    window.addEventListener('resize', setAppHeight);
    window.visualViewport?.addEventListener('resize', setAppHeight);
    return () => {
      window.removeEventListener('resize', setAppHeight);
      window.visualViewport?.removeEventListener('resize', setAppHeight);
    };
  }, []);

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    mx.set((x - 0.5) * 26);
    my.set((y - 0.5) * 26);
    rootRef.current?.style.setProperty('--pointer-x', `${x * 100}%`);
    rootRef.current?.style.setProperty('--pointer-y', `${y * 100}%`);
  }

  return (
    <main className="app" ref={rootRef} onPointerMove={onPointerMove}>
      <LiquidSvgFilters />
      <div className="bg" />
      <div className="bgDepth" />
      <motion.div className="orb one" style={{ x: springX, y: springY }} />
      <motion.div className="orb two" style={{ x: springY, y: springX }} />

      <section className="shell">
        <header className="topbar">
          <LiquidGlass compact className="navGlass">
            <span className="dot" />
            <span>Liquid Glass Lab</span>
          </LiquidGlass>
          <LiquidGlass compact className="pillGlass">
            iOS clear material test
          </LiquidGlass>
        </header>

        <div className="heroGrid">
          <LiquidGlass className="heroGlass" glow="strong">
            <p className="eyebrow">Clear variant</p>
            <h1>Transparent glass with real background lensing.</h1>
            <p className="lead">
              This build duplicates the scene behind each control, distorts that layer with SVG displacement,
              then adds clear tint, adaptive shine, rim light, and touch-reactive specular motion.
            </p>
            <div className="buttonRow">
              {['Clear', 'Dense', 'Floating'].map((label) => (
                <button key={label} onClick={() => setActive(label)} className="buttonReset">
                  <LiquidButton active={active === label}>{label}</LiquidButton>
                </button>
              ))}
            </div>
          </LiquidGlass>

          <div className="stack">
            <LiquidGlass className="miniCard">
              <span className="smallLabel">Refraction</span>
              <strong>24px</strong>
              <p>Displaced duplicate background, not only blur.</p>
            </LiquidGlass>
            <LiquidGlass className="miniCard">
              <span className="smallLabel">Milkiness</span>
              <strong>Low</strong>
              <p>White tint is kept minimal so the image stays visible.</p>
            </LiquidGlass>
          </div>
        </div>

        <LiquidGlass className="dockGlass" compact glow="strong">
          {['􀎲', '􀅼', '􀊫', '􀌟'].map((icon, index) => (
            <button className="dockIcon" key={index}>{icon}</button>
          ))}
        </LiquidGlass>
      </section>
    </main>
  );
}
