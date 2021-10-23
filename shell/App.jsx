import { useState } from 'react';
import ListNoKey from '../scenarios/ListNoKey.jsx';
import ListIndexKey from '../scenarios/ListIndexKey.jsx';
import ListStableKey from '../scenarios/ListStableKey.jsx';
import SwapElementType from '../scenarios/SwapElementType.jsx';
import './app.css';

const SCENARIOS = [
  { id: 'no-key', label: 'без key', View: ListNoKey },
  { id: 'index', label: 'key=index', View: ListIndexKey },
  { id: 'id', label: 'key=id', View: ListStableKey },
  { id: 'type', label: 'тип узла', View: SwapElementType },
];

export default function App() {
  const [active, setActive] = useState('no-key');
  const current = SCENARIOS.find((s) => s.id === active) ?? SCENARIOS[0];
  const { View } = current;

  return (
    <div className="app">
      <nav aria-label="Сценарии">
        {SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={s.id === active ? 'is-active' : ''}
            onClick={() => setActive(s.id)}
          >
            {s.label}
          </button>
        ))}
      </nav>
      <View />
    </div>
  );
}