import { useState } from 'react';
import Header from '@/components/Header';
import CouponList from '@/components/CouponList';
import CouponForm from '@/components/CouponForm';
import ConfirmModal from '@/components/ConfirmModal';
import { useCouponStore } from '@/store/useCouponStore';
import type { Coupon, CouponFormData } from '@/types/coupon';

export default function Home() {
  const { coupons, addCoupon, toggleCoupon, deleteCoupon } = useCouponStore();
  const [formOpen, setFormOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Coupon | null>(null);

  const enabledCount = coupons.filter((c) => c.enabled).length;

  const handleAddCoupon = (data: CouponFormData) => {
    addCoupon(data);
  };

  const handleDelete = (coupon: Coupon) => {
    setDeleteTarget(coupon);
  };

  const confirmDelete = () => {
    if (deleteTarget) {
      deleteCoupon(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        totalCount={coupons.length}
        enabledCount={enabledCount}
        onNewCoupon={() => setFormOpen(true)}
      />

      <main className="container py-8 flex-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-serif font-bold text-xl text-brand-950">全部优惠券</h2>
            <p className="text-sm text-slate-500 mt-1">
              管理促销活动中的所有优惠券，支持快速启用、停用和删除
            </p>
          </div>
        </div>

        <CouponList
          coupons={coupons}
          onToggle={toggleCoupon}
          onDelete={handleDelete}
        />
      </main>

      <footer className="py-6 text-center text-xs text-slate-400">
        优惠券配置中心 · 内部运营平台 · © 2026
      </footer>

      <CouponForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleAddCoupon}
      />

      <ConfirmModal
        open={!!deleteTarget}
        title="确认删除优惠券"
        description={
          deleteTarget
            ? `你确定要删除优惠券「${deleteTarget.name}」吗？此操作无法撤销，删除后该优惠券将无法恢复。`
            : ''
        }
        confirmText="确认删除"
        cancelText="取消"
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
