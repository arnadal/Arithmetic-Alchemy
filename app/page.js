'use client';
import { config as defaults } from '@/config';
import { anim } from '@/lib/animations';
import { useConfig, useMusic } from '@/lib/player';
import PlayPanel from '@/components/PlayPanel';
import Leaderboard from '@/components/Leaderboard';
import Rules from '@/components/Rules';
import { LobbyBackground } from '@/components/Panel';
import { Bottle } from '@/components/svg/Items';

export default function Home() {
  const live = useConfig();
  const config = live ?? defaults;
  useMusic('/ambient.mp3', live?.lobbyMusic);
  const [first, ...rest] = config.title.toUpperCase().split(' ');
  return (
    <>
      <LobbyBackground />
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
