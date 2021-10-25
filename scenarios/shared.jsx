export const initialItems = () => [
  { id: 'a', label: 'alpha', text: 'alpha' },
  { id: 'b', label: 'beta', text: 'beta' },
  { id: 'c', label: 'gamma', text: 'gamma' },
  { id: 'd', label: 'delta', text: 'delta' },
];

export function ListToolbar({ items, setItems }) {
  const swapFirstTwo = () => {
    if (items.length < 2) return;
    const next = [...items];
    [next[0], next[1]] = [next[1], next[0]];
    setItems(next);
  };
  const removeFirst = () => setItems(items.slice(1));
  const reverse = () => setItems([...items].reverse());

  return (
    <div className="toolbar">
      <button type="button" onClick={swapFirstTwo}>
        swap 0↔1
      </button>
      <button type="button" onClick={removeFirst}>
        удалить первую
      </button>
      <button type="button" onClick={reverse}>
        reverse
      </button>
      <button type="button" onClick={() => setItems(initialItems())}>
        сброс
      </button>
    </div>
  );
}