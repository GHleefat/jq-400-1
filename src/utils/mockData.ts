import type { Coupon } from '@/types/coupon';

function getDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export const initialCoupons: Coupon[] = [
  {
    id: 'c1',
    name: '618年中大促',
    discount: 8,
    startDate: getDate(-5),
    endDate: getDate(30),
    enabled: true,
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
  {
    id: 'c2',
    name: '新用户专享',
    discount: 9,
    startDate: getDate(0),
    endDate: getDate(60),
    enabled: true,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
  {
    id: 'c3',
    name: '会员日特惠',
    discount: 7.5,
    startDate: getDate(10),
    endDate: getDate(15),
    enabled: false,
    createdAt: new Date(Date.now() - 1 * 86400000).toISOString(),
  },
  {
    id: 'c4',
    name: '双十二预热',
    discount: 6.5,
    startDate: getDate(180),
    endDate: getDate(200),
    enabled: false,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
];
