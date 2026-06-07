interface DiscountSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export default function DiscountSlider({ value, onChange }: DiscountSliderProps) {
  const handleNumberChange = (v: string) => {
    let n = parseFloat(v);
    if (isNaN(n)) n = 1;
    n = Math.max(1, Math.min(10, n));
    n = Math.round(n * 10) / 10;
    onChange(n);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <label className="text-sm font-semibold text-brand-900">折扣力度</label>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold font-serif bg-gradient-to-br from-gold-500 to-gold-600 bg-clip-text text-transparent">
            {value}
          </span>
          <span className="text-lg font-semibold text-gold-600">折</span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-slate-500 w-6">1折</span>
        <input
          type="range"
          min={1}
          max={10}
          step={0.5}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="flex-1"
        />
        <span className="text-xs text-slate-500 w-6">10折</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-slate-600">精确输入：</span>
        <input
          type="number"
          min={1}
          max={10}
          step={0.1}
          value={value}
          onChange={(e) => handleNumberChange(e.target.value)}
          className="w-24 px-3 py-1.5 border border-brand-200 rounded-lg text-center font-semibold text-brand-900 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent"
        />
        <span className="text-sm text-slate-500">折</span>
      </div>
    </div>
  );
}
