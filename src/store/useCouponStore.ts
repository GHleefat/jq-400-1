import { create } from 'zustand';
import type { Coupon, CouponFormData } from '@/types/coupon';
import { initialCoupons } from '@/utils/mockData';

const STORAGE_KEY = 'coupon-admin-data';

function loadFromStorage(): Coupon[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  return initialCoupons;
}

function saveToStorage(coupons: Coupon[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(coupons));
  } catch {
    /* ignore */
  }
}

interface CouponState {
  coupons: Coupon[];
  addCoupon: (data: CouponFormData) => void;
  toggleCoupon: (id: string) => void;
  deleteCoupon: (id: string) => void;
}

export const useCouponStore = create<CouponState>((set) => ({
  coupons: loadFromStorage(),
  addCoupon: (data) =>
    set((state) => {
      const newCoupon: Coupon = {
        id: `c${Date.now()}`,
        ...data,
        enabled: true,
        createdAt: new Date().toISOString(),
      };
      const next = [newCoupon, ...state.coupons];
      saveToStorage(next);
      return { coupons: next };
    }),
  toggleCoupon: (id) =>
    set((state) => {
      const next = state.coupons.map((c) =>
        c.id === id ? { ...c, enabled: !c.enabled } : c
      );
      saveToStorage(next);
      return { coupons: next };
    }),
  deleteCoupon: (id) =>
    set((state) => {
      const next = state.coupons.filter((c) => c.id !== id);
      saveToStorage(next);
      return { coupons: next };
    }),
}));
