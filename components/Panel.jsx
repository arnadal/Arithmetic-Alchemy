import { anim } from '@/lib/animations';
import { WorkshopMap } from './svg/Scenery';
import { Customer, LOOKS } from './svg/Characters';

// The floating workshop behind the lobby and admin pages.
export const LobbyBackground = () => (
  <div className="bg-map" aria-hidden="true"><WorkshopMap className={anim.float}>
    {LOOKS.map((look, i) => <Customer key={i} look={look} x={224 + i * 54} y={216} scale={2} />)}
  </WorkshopMap></div>
);

export default function Panel({ title, className = '', children }) {
  return (
    <section className={`panel ${className}`}>
      {title && <h2 className="panel-title">{title}</h2>}
      {children}
    </section>
  );
}
