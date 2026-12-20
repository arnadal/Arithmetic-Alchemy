'use client';
import { useEffect, useRef, useState } from 'react';
import { anim } from '@/lib/animations';

// Custom pixel dropdown. options: [{ value, label, hint }]
export default function Dropdown({ id, value, options, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const index = options.findIndex((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, [open]);

  const step = (d) => onChange(options[(index + d + options.length) % options.length].value);
  const pick = (v) => { onChange(v); setOpen(false); };
  const onKey = (e) => {
    if (e.key === 'Escape') return setOpen(false);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); return step(e.key === 'ArrowDown' ? 1 : -1); }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!open); }
  };

  return (
    <div className="dd" ref={ref}>
      <button type="button" id={id} className="field-box dd-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} onKeyDown={onKey}>
        <span>{options[index]?.label}</span>
        <i className="dd-arrow" />
      </button>
      {open && (
        <ul role="listbox" className={`dd-list ${anim.popIn}`}>
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value} className={o.value === value ? 'on' : ''} onClick={() => pick(o.value)}>
              <span>{o.label}</span><small>{o.hint}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
