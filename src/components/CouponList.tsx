import { Inbox } from 'lucide-react';
import type { Coupon } from '@/types/coupon';
import CouponCard from './CouponCard';

interface CouponListProps {
  coupons: Coupon[];
  onToggle: (id: string) => void;
  onDelete: (coupon: Coupon) => void;
}

export default function CouponList({ coupons, onToggle, onDelete }: CouponListProps) {
  if (coupons.length === 0) {
    return (
      <div className="py-20 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 rounded-full bg-white shadow-sm border border-brand-100 flex items-center justify-center mb-5">
          <Inbox className="w-9 h-9 text-brand-300" />
        </div>
        <h3 className="font-serif font-bold text-xl text-brand-950 mb-2">
          暂无优惠券
        </h3>
        <p className="text-sm text-slate-500 max-w-xs">
          点击右上角的「新建优惠券」按钮，创建你的第一张促销优惠券吧。
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
      {coupons.map((coupon, idx) => (
        <CouponCard
          key={coupon.id}
          coupon={coupon}
          onToggle={onToggle}
          onDelete={onDelete}
          index={idx}
        />
      ))}
    </div>
  );
}
