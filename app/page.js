import { config } from '@/config';
import { anim } from '@/lib/animations';
import PlayPanel from '@/components/PlayPanel';
import Leaderboard from '@/components/Leaderboard';
import Rules from '@/components/Rules';
import Petals from '@/components/Petals';
import { WorkshopMap } from '@/components/svg/Scenery';
import { Bottle } from '@/components/svg/Items';

export default function Home() {
  const [first, second] = config.title.toUpperCase().split(' ');
  return (
    <>
      <div className="bg-map" aria-hidden="true"><WorkshopMap className={anim.float} /></div>
      <Petals count={12} />
      <main className="landing">
        <header className="title">
          <h1>
            <Bottle hue={130} scale={2} className={anim.bob} />
            <span>{first} <em>{second}</em></span>
            <Bottle hue={330} scale={2} className={anim.bob} />
          </h1>
          <p className="sub"><span className="seal">錬</span>算術錬金術</p>
        </header>
        <div className="dash">
          <Rules />
          <PlayPanel />
          <Leaderboard />
        </div>
      </main>
    </>
  );
}
