export interface Coupon {
  id: string;
  name: string;
  discount: number;
  startDate: string;
  endDate: string;
  enabled: boolean;
  createdAt: string;
}

export interface CouponFormData {
  name: string;
  discount: number;
  startDate: string;
  endDate: string;
}
