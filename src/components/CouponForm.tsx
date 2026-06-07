import { useState, useEffect } from 'react';
import { X, Sparkles, Save } from 'lucide-react';
import type { CouponFormData } from '@/types/coupon';
import DiscountSlider from './DiscountSlider';

interface CouponFormProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CouponFormData) => void;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function getDefaultEnd(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().split('T')[0];
}

export default function CouponForm({ open, onClose, onSubmit }: CouponFormProps) {
  const [name, setName] = useState('');
  const [discount, setDiscount] = useState(8);
  const [startDate, setStartDate] = useState(getToday());
  const [endDate, setEndDate] = useState(getDefaultEnd());
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setName('');
      setDiscount(8);
      setStartDate(getToday());
      setEndDate(getDefaultEnd());
      setError('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('请输入优惠券名称');
      return;
    }
    if (new Date(startDate) > new Date(endDate)) {
      setError('开始日期不能晚于结束日期');
      return;
    }
    onSubmit({
      name: name.trim(),
      discount,
      startDate,
      endDate,
    });
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-brand-950/40 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
        <div className="px-6 py-5 bg-gradient-to-r from-brand-950 to-brand-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-serif font-bold text-xl">新建优惠券</h2>
              <p className="text-xs text-brand-200">快速创建一张促销优惠券</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
            aria-label="关闭"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-brand-900">优惠券名称</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="例如：双11狂欢节专享"
              maxLength={30}
              className="w-full px-4 py-3 border border-brand-200 rounded-xl text-brand-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
            />
            <p className="text-xs text-slate-400 text-right">{name.length}/30</p>
          </div>

          <div className="p-4 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl border border-gold-400/30">
            <DiscountSlider value={discount} onChange={setDiscount} />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-900">开始日期</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  if (error) setError('');
                }}
                className="w-full px-4 py-3 border border-brand-200 rounded-xl text-brand-950 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-brand-900">结束日期</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  if (error) setError('');
                }}
                className="w-full px-4 py-3 border border-brand-200 rounded-xl text-brand-950 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600 animate-fade-in">
              ⚠ {error}
            </div>
          )}

          <div className="p-4 rounded-xl bg-brand-50 border border-brand-100 space-y-2">
            <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider">预览</p>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-serif font-bold bg-gradient-to-br from-gold-500 to-gold-600 bg-clip-text text-transparent">
                {discount}
              </span>
              <span className="text-lg font-bold text-gold-600">折</span>
              <span className="ml-2 text-sm text-slate-600">
                · {name || '优惠券名称'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              {startDate.replace(/-/g, '/')} — {endDate.replace(/-/g, '/')}
            </p>
          </div>
        </form>

        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 font-medium hover:bg-white hover:border-slate-300 transition-all"
          >
            取消
          </button>
          <button
            type="submit"
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            保存优惠券
          </button>
        </div>
      </div>
    </div>
  );
}
