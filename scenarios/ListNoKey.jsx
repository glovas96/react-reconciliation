import { useState } from 'react';
import { initialItems, ListToolbar } from './shared.jsx';

function Row({ item }) {
  const [text, setText] = useState(item.text);
  const [done, setDone] = useState(false);

  return (
    <li className="row">
      <input type="checkbox" checked={done} onChange={(e) => setDone(e.target.checked)} />
      <span>{item.label}</span>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
    </li>
  );
}

export default function ListNoKey() {
  const [items, setItems] = useState(initialItems);

  return (
    <div className="panel">
      <h2>Без key</h2>
      <p className="hint">Поменяй текст в строках, потом swap / delete — local state может «поехать».</p>
      <ListToolbar items={items} setItems={setItems} />
      <ul className="list">
        {items.map((item) => (
          <Row item={item} />
        ))}
      </ul>
    </div>
  );
}