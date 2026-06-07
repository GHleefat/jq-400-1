## 1. 架构设计

```mermaid
graph TD
    A["React 前端 (Vite)"] --> B["Zustand 状态管理"]
    B --> C["Mock 数据层 (localStorage 持久化)"]
    A --> D["UI 组件层"]
    D --> D1["CouponList 列表"]
    D --> D2["CouponCard 卡片"]
    D --> D3["CouponForm 新建表单"]
    D --> D4["ConfirmModal 删除确认"]
    D --> D5["ToggleSwitch 开关"]
    D --> D6["DiscountSlider 折扣滑块"]
```

## 2. 技术描述

- **前端**：React@18 + TypeScript + Vite@5
- **样式**：TailwindCSS@3
- **状态管理**：Zustand
- **图标**：lucide-react
- **数据持久化**：localStorage（前端 mock，无需后端）
- **初始化工具**：vite-init

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 优惠券管理主面板（单页应用，所有功能在此页） |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    COUPON {
        string id "优惠券唯一 ID"
        string name "优惠券名称"
        number discount "折扣值 1-10 (如 8 表示 8 折)"
        string startDate "生效开始日期 YYYY-MM-DD"
        string endDate "生效结束日期 YYYY-MM-DD"
        boolean enabled "是否启用"
        string createdAt "创建时间 ISO"
    }
```

### 4.2 TypeScript 类型定义

```typescript
interface Coupon {
  id: string;
  name: string;
  discount: number;
  startDate: string;
  endDate: string;
  enabled: boolean;
  createdAt: string;
}

interface CouponStore {
  coupons: Coupon[];
  addCoupon: (data: Omit<Coupon, 'id' | 'createdAt' | 'enabled'>) => void;
  toggleCoupon: (id: string) => void;
  deleteCoupon: (id: string) => void;
}
```

## 5. 组件结构

```
src/
├── components/
│   ├── CouponCard.tsx      # 单张优惠券卡片
│   ├── CouponList.tsx      # 优惠券列表容器
│   ├── CouponForm.tsx      # 新建优惠券表单（抽屉式）
│   ├── ConfirmModal.tsx    # 删除确认弹窗
│   ├── ToggleSwitch.tsx    # 启用/停用开关
│   ├── DiscountSlider.tsx  # 折扣滑块+数字输入
│   └── Header.tsx          # 顶部标题栏
├── store/
│   └── useCouponStore.ts   # Zustand 状态管理
├── types/
│   └── coupon.ts           # 类型定义
├── utils/
│   └── mockData.ts         # 初始 mock 数据
├── App.tsx
├── main.tsx
└── index.css
```
