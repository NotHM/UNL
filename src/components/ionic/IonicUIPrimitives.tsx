import React from 'react';

export interface IonToolbarProps {
  children: React.ReactNode;
  className?: string;
}

export const IonHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = ''
}) => (
  <header className={`ion-header sticky top-0 z-20 backdrop-blur-xl ${className}`}>
    {children}
  </header>
);

export const IonToolbar: React.FC<IonToolbarProps> = ({ children, className = '' }) => (
  <div
    className={`ion-toolbar flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-sm ${className}`}
  >
    {children}
  </div>
);

export const IonSegment: React.FC<{
  children: React.ReactNode;
  className?: string;
  'data-testid'?: string;
}> = ({ children, className = '', 'data-testid': testId }) => (
  <div
    role="tablist"
    data-testid={testId}
    className={`ion-segment inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-slate-950/90 border border-slate-800 ${className}`}
  >
    {children}
  </div>
);

export const IonSegmentButton: React.FC<{
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  title?: string;
  'data-testid'?: string;
}> = ({ active = false, onClick, children, className = '', title, 'data-testid': testId }) => (
  <button
    type="button"
    role="tab"
    aria-selected={active}
    data-testid={testId}
    title={title}
    onClick={onClick}
    className={`ion-segment-button min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap flex items-center justify-center gap-1.5 ${
      active
        ? 'bg-sky-500 text-slate-950 font-extrabold shadow-sm'
        : 'text-slate-400 hover:text-white hover:bg-slate-900/70'
    } ${className}`}
  >
    {children}
  </button>
);

export const IonSearchbar: React.FC<{
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  'data-testid'?: string;
}> = ({
  value,
  onChange,
  placeholder = 'Search...',
  ariaLabel = 'Search',
  className = '',
  'data-testid': testId
}) => (
  <div className={`ion-searchbar relative flex items-center ${className}`}>
    <i className="fa-solid fa-magnifying-glass text-xs text-slate-400 absolute left-3.5 pointer-events-none"></i>
    <input
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      data-testid={testId}
      className="w-full min-h-[42px] pl-9 pr-8 py-2 rounded-2xl bg-slate-950/95 border border-slate-700/90 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"
    />
    {value && (
      <button
        type="button"
        onClick={() => onChange('')}
        aria-label="Clear search"
        className="absolute right-2.5 w-5 h-5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-[10px]"
      >
        ✕
      </button>
    )}
  </div>
);

export const IonCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  'data-testid'?: string;
}> = ({ children, className = '', 'data-testid': testId }) => (
  <div
    data-testid={testId}
    className={`ion-card glass-panel rounded-3xl p-5 border border-slate-800/90 shadow-lg transition ${className}`}
  >
    {children}
  </div>
);

export const IonChip: React.FC<{
  active?: boolean;
  accent?: 'sky' | 'amber' | 'emerald' | 'indigo';
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  title?: string;
  'data-testid'?: string;
}> = ({
  active = false,
  accent = 'sky',
  onClick,
  children,
  className = '',
  title,
  'data-testid': testId
}) => {
  const activeMap = {
    sky: 'bg-sky-500 text-slate-950 font-extrabold border-sky-400',
    amber: 'bg-amber-400 text-slate-950 font-extrabold border-amber-300',
    emerald: 'bg-emerald-400 text-slate-950 font-extrabold border-emerald-300',
    indigo: 'bg-indigo-500 text-white font-extrabold border-indigo-400'
  };

  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      data-testid={testId}
      className={`ion-chip min-h-[36px] px-3 py-1.5 rounded-xl border text-xs font-bold transition whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
        active
          ? activeMap[accent]
          : 'bg-slate-900/90 text-slate-300 hover:text-white border-slate-800 hover:border-slate-700'
      } ${className}`}
    >
      {children}
    </button>
  );
};

export const IonProgressBar: React.FC<{
  value: number; // 0 to 100
  color?: 'sky' | 'emerald' | 'amber';
  className?: string;
}> = ({ value, color = 'sky', className = '' }) => {
  const clamped = Math.max(0, Math.min(100, value));
  const barColor =
    color === 'emerald'
      ? 'bg-emerald-400'
      : color === 'amber'
        ? 'bg-amber-400'
        : 'bg-sky-400';

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`ion-progress-bar w-full h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800 ${className}`}
    >
      <div
        className={`h-full transition-all duration-300 ${barColor}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
};
