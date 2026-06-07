import { Plus, Ticket, BarChart3 } from 'lucide-react';

interface HeaderProps {
  totalCount: number;
  enabledCount: number;
  onNewCoupon: () => void;
}

export default function Header({ totalCount, enabledCount, onNewCoupon }: HeaderProps) {
  return (
    <header className="bg-gradient-to-br from-brand-950 via-brand-900 to-brand-800 text-white shadow-xl">
      <div className="container py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-2xl shadow-gold-500/30">
              <Ticket className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div>
              <h1 className="font-serif font-bold text-2xl md:text-3xl tracking-tight">
                优惠券配置中心
              </h1>
              <p className="text-sm text-brand-200 mt-1">
                促销活动优惠券快速创建与管理 · 内部运营平台
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-5 bg-white/10 backdrop-blur-sm px-5 py-3 rounded-xl border border-white/10">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-gold-400" />
                <span className="text-xs text-brand-200">总券数</span>
                <span className="font-serif font-bold text-lg">{totalCount}</span>
              </div>
              <div className="w-px h-6 bg-white/15" />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-brand-200">启用中</span>
                <span className="font-serif font-bold text-lg text-emerald-300">
                  {enabledCount}
                </span>
              </div>
            </div>
            <button
              onClick={onNewCoupon}
              className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-600 text-brand-950 font-semibold shadow-lg shadow-gold-500/30 hover:shadow-xl hover:shadow-gold-500/40 hover:-translate-y-0.5 transition-all"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>新建优惠券</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
