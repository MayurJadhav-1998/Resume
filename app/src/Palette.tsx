import { Fragment, useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { CornerDownLeft, Search } from 'lucide-react';

export interface Command {
  id: string;
  label: string;
  group: string;
  icon: ReactNode;
  run: () => void;
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="kbd">{children}</kbd>;
}

export function Palette({ onClose, commands }: { onClose: () => void; commands: Command[] }) {
  const [q, setQ] = useState('');
  const [i, setI] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? commands.filter((c) => `${c.group} ${c.label}`.toLowerCase().includes(s)) : commands;
  }, [q, commands]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [i]);

  // keep the page from scrolling behind the sheet (it mounts only while open)
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // close first so focus returns to the opener, then run the action
  const pick = (c: Command) => {
    onClose();
    window.setTimeout(c.run, 0);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown' && items.length) {
      e.preventDefault();
      setI((n) => (n + 1) % items.length);
    } else if (e.key === 'ArrowUp' && items.length) {
      e.preventDefault();
      setI((n) => (n - 1 + items.length) % items.length);
    } else if (e.key === 'Enter' && items[i]) {
      e.preventDefault();
      pick(items[i]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
    }
  };

  return (
    <div className="overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div role="dialog" aria-modal="true" aria-label="Jump to" className="palette pop" onKeyDown={onKey}>
        <div className="flex h-14 items-center gap-3 border-b border-[var(--line)] px-4">
          <Search size={18} strokeWidth={1.5} className="t3 shrink-0" aria-hidden />
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={items[i] ? `cmd-${items[i].id}` : undefined}
            aria-label="Search sections and actions"
            value={q}
            onChange={(e) => { setQ(e.target.value); setI(0); }}
            placeholder="Jump to a section or run an action"
            autoComplete="off"
            spellCheck={false}
            className="h-full min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[var(--t3)]"
          />
          <Kbd>Esc</Kbd>
        </div>
        <ul id="palette-list" role="listbox" ref={listRef} className="palette-list p-2">
          {items.length === 0 && (
            <li role="presentation" className="t3 px-3 py-8 text-center text-sm">Nothing matches “{q}”</li>
          )}
          {items.map((c, idx) => (
            <Fragment key={c.id}>
              {(idx === 0 || items[idx - 1].group !== c.group) && (
                <li role="presentation" className="glabel">{c.group}</li>
              )}
              <li
                id={`cmd-${c.id}`}
                role="option"
                aria-selected={idx === i}
                onMouseMove={() => setI(idx)}
                onClick={() => pick(c)}
                className="opt"
              >
                <span className="flex w-4 shrink-0 justify-center" aria-hidden>{c.icon}</span>
                <span className="flex-1">{c.label}</span>
                {idx === i && <CornerDownLeft size={16} strokeWidth={1.5} className="t3" aria-hidden />}
              </li>
            </Fragment>
          ))}
        </ul>
        <div className="t3 hidden items-center gap-4 border-t border-[var(--line)] px-4 py-3 text-xs sm:flex">
          <span className="flex items-center gap-2"><Kbd>↑</Kbd><Kbd>↓</Kbd> move</span>
          <span className="flex items-center gap-2"><Kbd>↵</Kbd> select</span>
        </div>
      </div>
    </div>
  );
}
