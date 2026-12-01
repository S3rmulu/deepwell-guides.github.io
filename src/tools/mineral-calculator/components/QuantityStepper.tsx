import { Minus, Plus } from 'lucide-react';

interface QuantityStepperProps {
  value: number;
  step: number;
  label: string;
  onChange: (nextValue: number) => void;
  /** Compact mode for dense tables (hides quick-add chips) */
  compact?: boolean;
  quickSteps?: number[];
}

function formatCompactStep(amount: number): string {
  if (amount >= 1000) return `+${amount / 1000}k`;
  return `+${amount}`;
}

export function QuantityStepper({
  value,
  step,
  label,
  onChange,
  compact = false,
  quickSteps,
}: QuantityStepperProps) {
  const safeValue = Number.isFinite(value) && value > 0 ? Math.round(value) : 0;

  const handleTextChange = (raw: string) => {
    const digitsOnly = raw.replace(/[^\d]/g, '');
    if (!digitsOnly) {
      onChange(0);
      return;
    }
    const parsed = Number.parseInt(digitsOnly, 10);
    if (Number.isFinite(parsed) && parsed >= 0) {
      onChange(parsed);
    }
  };

  const decrement = () => onChange(Math.max(0, safeValue - step));
  const increment = () => onChange(safeValue + step);

  return (
    <div className="inline-flex flex-col items-end gap-1.5">
      <div
        className={`inline-flex items-center rounded-lg border transition-colors bg-zinc-900/95 ${
          safeValue > 0
            ? 'border-amber-500/50 shadow-[0_0_0_1px_rgba(245,158,11,0.12)]'
            : 'border-zinc-800 hover:border-zinc-700'
        } focus-within:border-amber-400 focus-within:ring-2 focus-within:ring-amber-500/20`}
      >
        <button
          type="button"
          onClick={decrement}
          disabled={safeValue <= 0}
          aria-label={`Restar ${step} a ${label}`}
          className={`${
            compact ? 'compact-control w-7 h-7' : 'w-8 h-8'
          } inline-flex items-center justify-center rounded-l-lg text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/80 disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors`}
        >
          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>

        <input
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          autoComplete="off"
          spellCheck={false}
          value={safeValue === 0 ? '' : safeValue.toLocaleString('es-ES')}
          placeholder="0"
          aria-label={label}
          onFocus={(e) => e.currentTarget.select()}
          onChange={(e) => handleTextChange(e.target.value)}
          className={`${
            compact ? 'compact-control z-[1] w-16 sm:w-20 h-7 text-xs' : 'w-20 sm:w-24 h-8 text-xs sm:text-sm'
          } bg-transparent text-center font-mono tabular-nums text-zinc-100 placeholder-zinc-600 focus:outline-none px-1`}
        />

        <button
          type="button"
          onClick={increment}
          aria-label={`Sumar ${step} a ${label}`}
          className={`${
            compact ? 'compact-control w-7 h-7' : 'w-8 h-8'
          } inline-flex items-center justify-center rounded-r-lg text-amber-400 hover:text-amber-300 hover:bg-amber-500/15 transition-colors`}
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>

      {!compact && quickSteps && quickSteps.length > 0 && (
        <div className="inline-flex items-center gap-2">
          {quickSteps.map((qs) => (
            <button
              key={qs}
              type="button"
              onClick={() => onChange(safeValue + qs)}
              className="compact-control px-1.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 hover:text-amber-300 text-[10px] font-mono tabular-nums text-zinc-400 transition-colors"
            >
              {formatCompactStep(qs)}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
