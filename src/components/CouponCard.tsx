import { CalendarDays, Trash2, Tag } from 'lucide-react';
import type { Coupon } from '@/types/coupon';
import ToggleSwitch from './ToggleSwitch';

interface CouponCardProps {
  coupon: Coupon;
  onToggle: (id: string) => void;
  onDelete: (coupon: Coupon) => void;
  index: number;
}

export default function CouponCard({ coupon, onToggle, onDelete, index }: CouponCardProps) {
  const formatDate = (d: string) => d.replace(/-/g, '/');

  const isDisabled = !coupon.enabled;

  return (
    <div
      className={`relative group bg-white rounded-2xl shadow-sm border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden animate-fade-in-up ${
        isDisabled ? 'border-slate-200 opacity-80' : 'border-brand-100'
      }`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div
        className={`h-2 ${
          isDisabled
            ? 'bg-slate-300'
            : 'bg-gradient-to-r from-gold-400 via-gold-500 to-gold-600'
        }`}
      />

      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-2">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                isDisabled ? 'bg-slate-100' : 'bg-gradient-to-br from-brand-500 to-brand-700'
              }`}
            >
              <Tag
                className={`w-4 h-4 ${isDisabled ? 'text-slate-400' : 'text-white'}`}
              />
            </div>
            <div>
              <h3
                className={`font-serif font-bold text-lg leading-tight ${
                  isDisabled ? 'text-slate-500' : 'text-brand-950'
                }`}
              >
                {coupon.name}
              </h3>
              <span
                className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full font-medium ${
                  coupon.enabled
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                }`}
              >
                {coupon.enabled ? '✓ 已启用' : '已停用'}
              </span>
            </div>
          </div>
        </div>

        <div className="mb-5 py-4 px-4 rounded-xl bg-gradient-to-br from-slate-50 to-brand-50 border border-brand-100">
          <div className="flex items-baseline gap-1">
            <span
              className={`text-5xl font-bold font-serif ${
                isDisabled
                  ? 'text-slate-400'
                  : 'bg-gradient-to-br from-gold-500 to-gold-600 bg-clip-text text-transparent'
              }`}
            >
              {coupon.discount}
            </span>
            <span
              className={`text-xl font-bold ${
                isDisabled ? 'text-slate-400' : 'text-gold-600'
              }`}
            >
              折
            </span>
            <span className="ml-2 text-xs text-slate-500">
              {(coupon.discount / 10 * 100).toFixed(0)}% 优惠
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-500 mb-5">
          <CalendarDays className="w-4 h-4 text-brand-400" />
          <span>
            {formatDate(coupon.startDate)} — {formatDate(coupon.endDate)}
          </span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <ToggleSwitch
            checked={coupon.enabled}
            onChange={() => onToggle(coupon.id)}
          />
          <button
            onClick={() => onDelete(coupon)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all group/btn"
            aria-label="删除优惠券"
          >
            <Trash2 className="w-4 h-4 group-hover/btn:text-red-500" />
            <span className="font-medium">删除</span>
          </button>
        </div>
      </div>
    </div>
  );
}
