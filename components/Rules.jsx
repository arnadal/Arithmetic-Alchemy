import { config as defaults } from '@/config';
import Panel from './Panel';

export default function Rules({ config = defaults }) {
  return (
    <Panel title="HOW TO PLAY">
      <ol className="rules">
        {config.rules.map((rule, i) => (
          <li key={i}><span className="num head">{i + 1}</span><span>{rule}</span></li>
        ))}
      </ol>
    </Panel>
  );
}
