import { useState } from 'react';

export default function SwapElementType() {
  const [asInput, setAsInput] = useState(true);
  const [text, setText] = useState('черновик');

  return (
    <div className="panel">
      <h2>Тип узла меняется</h2>
      <p className="hint">
        Один state на поле: при переключении input ↔ span значение в React остаётся, фокус и DOM-узел — другие.
      </p>
      <div className="toolbar">
        <button type="button" onClick={() => setAsInput((v) => !v)}>
          {asInput ? 'показать span' : 'показать input'}
        </button>
      </div>
      <div className="row">
        {asInput ? (
          <input type="text" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
        ) : (
          <span>{text}</span>
        )}
      </div>
    </div>
  );
}