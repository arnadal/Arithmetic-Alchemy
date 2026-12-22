'use client';
import { config as defaults } from '@/config';
import { anim } from '@/lib/animations';
import { useConfig } from '@/lib/player';
import PlayPanel from '@/components/PlayPanel';
import Leaderboard from '@/components/Leaderboard';
import Rules from '@/components/Rules';
import { WorkshopMap } from '@/components/svg/Scenery';
import { Bottle } from '@/components/svg/Items';
import { Customer, LOOKS } from '@/components/svg/Characters';

export default function Home() {
  const config = useConfig() ?? defaults;
  const [first, ...rest] = config.title.toUpperCase().split(' ');
  return (
    <>
      <div className="bg-map" aria-hidden="true"><WorkshopMap className={anim.float}>
        {LOOKS.map((look, i) => <Customer key={i} look={look} x={224 + i * 54} y={216} scale={2} />)}
      </WorkshopMap></div>
      <main className="landing">
        <header className="title">
          <h1>
            <Bottle hue={130} scale={2} className={anim.bob} />
            <span>{first} <em>{rest.join(' ')}</em></span>
            <Bottle hue={330} scale={2} className={anim.bob} />
          </h1>
        </header>
        <div className="dash">
          <PlayPanel config={config} />
          <Rules config={config} />
          <Leaderboard config={config} />
        </div>
      </main>
    </>
  );
}
