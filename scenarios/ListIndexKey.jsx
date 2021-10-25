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

export default function ListIndexKey() {
  const [items, setItems] = useState(initialItems);

  return (
    <div className="panel">
      <h2>key = index</h2>
      <p className="hint">После reorder чаек и текст остаются на индексе, а не у id.</p>
      <ListToolbar items={items} setItems={setItems} />
      <ul className="list">
        {items.map((item, index) => (
          <Row key={index} item={item} />
        ))}
      </ul>
    </div>
  );
}