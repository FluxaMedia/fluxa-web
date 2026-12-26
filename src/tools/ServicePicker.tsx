import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export const LOGOS: Record<string, string> = {
  trakt: 'trakt-mark.svg',
  simkl: 'simkl-mark.svg',
  mdblist: 'mdblist-mark.svg',
  nuvio: 'nuvio-mark.png',
};

export function Logo({ id }: { id: string }) {
  const base = document.documentElement.dataset.base ?? '';
  return <img className="logo" src={`${base}/logos/${LOGOS[id]}`.replace(/\/{2,}/g, '/')} alt="" />;
}

type Option<T> = { id: T; name: string; disabled: boolean };

export function ServicePicker<T extends string>({ label, value, options, locked, onPick }: {
  label: string;
  value: T;
  options: Option<T>[];
  locked: boolean;
  onPick: (id: T) => void;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(value);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const id = `side-${label.toLowerCase()}`;
  const usable = options.filter(option => !option.disabled);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);

  const show = () => {
    setActive(value);
    setOpen(true);
  };
  const pick = (next: T) => {
    setOpen(false);
    button.current?.focus();
    if (next !== value) onPick(next);
  };
  const onKeyDown = (event: React.KeyboardEvent) => {
    const at = usable.findIndex(option => option.id === active);
    const moves: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: usable.length - 1 };
    if (event.key in moves) {
      event.preventDefault();
      if (!open) show();
      else setActive(usable[Math.max(0, Math.min(usable.length - 1, moves[event.key]))].id);
    } else if (open && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      pick(active);
    } else if (open && (event.key === 'Escape' || event.key === 'Tab')) {
      setOpen(false);
    }
  };

  return (
    <div className="picker" ref={box}>
      <span id={`${id}-label`} className="picker-label">{label}</span>
      <button
        ref={button}
        type="button"
        role="combobox"
        className="picker-button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        disabled={locked}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
      >
        <Logo id={value} />
        <span id={`${id}-value`}>{options.find(option => option.id === value)?.name}</span>
        <ChevronDown size={18} />
      </button>
      <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} hidden={!open}>
        {options.map(option => (
          <li
            key={option.id}
            id={`${id}-${option.id}`}
            role="option"
            aria-selected={option.id === value}
            aria-disabled={option.disabled}
            className={option.id === active ? 'active' : undefined}
            onPointerMove={() => !option.disabled && setActive(option.id)}
            onClick={() => !option.disabled && pick(option.id)}
          >
            <Logo id={option.id} />
            <span>{option.name}</span>
            {option.id === value && <Check size={18} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
