'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getMode, hueFor, numbersFor, pickTarget } from '@/lib/game';
import { anim, delay } from '@/lib/animations';
import { WorkshopMap } from './svg/Scenery';
import { Bottle, Coin, Heart } from './svg/Items';
import { Customer, LOOKS } from './svg/Characters';
import Petals from './Petals';

const toggleFullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.());

// Speech bubble drawn in scene units so it stays attached to the customer at any screen size.
const OrderBubble = ({ value }) => (
  <g className={anim.popIn} transform="translate(89 78)">
    <rect x="2" y="0" width="60" height="28" fill="#2a1a12" /><rect x="0" y="2" width="64" height="24" fill="#2a1a12" />
    <rect x="2" y="2" width="60" height="24" fill="#fff7e0" /><rect x="26" y="28" width="10" height="4" fill="#2a1a12" /><rect x="28" y="26" width="6" height="4" fill="#fff7e0" />
    <text x="32" y="10" textAnchor="middle" fontSize="4" fill="#7b6a55" fontFamily="'Press Start 2P', monospace">ORDER</text>
    <text x="32" y="23" textAnchor="middle" fontSize="12" fill="#d9382c" fontFamily="'Press Start 2P', monospace">{value ?? '?'}</text>
  </g>
);

// Immersive shell. The core game loop (orders, cauldron, scoring) plugs in here next.
export default function GameStage({ name, mode }) {
  const router = useRouter();
  const m = getMode(mode);
  const [order, setOrder] = useState(null);
  useEffect(() => setOrder(pickTarget(mode)), [mode]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') router.push('/');
      if (e.key.toLowerCase() === 'f') toggleFullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [router]);

  return (
    <div className="game">
      <WorkshopMap slice>
        <g className={anim.idle}><Customer look={LOOKS[0]} x={108} y={110} scale={1} /></g>
        <OrderBubble value={order} />
      </WorkshopMap>
      <Petals count={8} />

      <div className="hud">
        <button className="chip btn-chip" onClick={() => router.push('/')}>MENU</button>
        <span className="chip">{name}<b className="badge" data-mode={mode}>{m.label}</b></span>
        <span className="chip eq"><i className="slot" />x<i className="slot" />=<b>{order ?? '?'}</b></span>
        <span className="chip right"><Coin scale={2} /><b>0</b></span>
        <span className="chip">{Array.from({ length: m.lives }, (_, i) => <Heart key={i} scale={2} />)}</span>
        <button className="chip btn-chip" onClick={toggleFullscreen} aria-label="Toggle fullscreen">FULL</button>
      </div>

      <div className="tray">
        {numbersFor(mode).map((n, i) => (
          <button key={n} className={`bottle ${anim.popIn}`} style={delay(i, 0.04)} aria-label={`Bottle ${n}`}>
            <Bottle hue={hueFor(n)} /><span>{n}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
